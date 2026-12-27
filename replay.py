"""Verify an exported qualification report locally, without executing learner text."""
import json
import math
import sys
import numpy as np
import torch


def verify(report):
    rows=report['rows']
    assert report['version']==1 and [r['id'] for r in rows]==list(range(96))
    plain=[r['x'] for r in rows]
    array=np.array(plain)
    tensor=torch.tensor(plain,dtype=torch.float64)
    for layer in report['layers']:
        weights=np.array([unit['weights'] for unit in layer])
        bias=np.array([unit['bias'] for unit in layer])
        rule=layer[0]['rule']
        activation=[lambda x:x,lambda x:max(0,x),lambda x:1/(1+math.exp(-x)),math.tanh][rule]
        plain=[[activation(sum(a*b for a,b in zip(x,w))+n['bias'])
                for w,n in zip([unit['weights'] for unit in layer],layer)] for x in plain]
        z=array @ weights.T+bias
        array=[lambda x:x,lambda x:np.maximum(0,x),lambda x:1/(1+np.exp(-x)),np.tanh][rule](z)
        z=tensor @ torch.from_numpy(weights.T)+torch.from_numpy(bias)
        tensor=[lambda x:x,torch.relu,torch.sigmoid,torch.tanh][rule](z)
        np.testing.assert_allclose(array,plain,rtol=1e-7,atol=1e-9)
        np.testing.assert_allclose(tensor.numpy(),plain,rtol=1e-7,atol=1e-9)
    errors=array[:,0]-np.array([row['y'] for row in rows])
    losses=errors**2 if report['config']['loss']=='MSE' else abs(errors)
    expected=report['history'][-1]+[report['test']]
    np.testing.assert_allclose([s.mean() for s in np.split(losses,[64,80])],expected,rtol=1e-7,atol=1e-9)
    print('Python, NumPy and PyTorch agree on 96 rows and three split losses',expected)


if __name__=='__main__':
    with open(sys.argv[1]) as source:
        verify(json.load(source))
