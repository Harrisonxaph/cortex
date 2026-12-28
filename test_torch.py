from test_engine import grads, W, np
import torch

torch.set_default_dtype(torch.float64)
w=torch.tensor(W,requires_grad=True)
x=torch.tensor([2.,1.])
y=torch.tensor([1.,-.5]) @ (w@x).tanh()
loss=(y-1)**2/2
loss.backward()
np.testing.assert_allclose(w.grad.numpy(),[g['weights'] for g in grads[0]],rtol=1e-7,atol=1e-9)
print('PyTorch',torch.__version__,'manual backpropagation passed')
from test_engine import lesson_result
arena=open('arena.js').read()
for name,method,options in [('GD','SGD',{}),('Momentum','SGD',{'momentum':0.9}),('RMSProp','RMSprop',{}),('Adam','Adam',{}),('AdamW','AdamW',{})]:
    actual=lesson_result('(()=>{'+arena+f"\nreturn race('{name}',1,.1,10,42,1).history"+'})()')
    w=torch.tensor(1.,requires_grad=True)
    opt=getattr(torch.optim,method)([w],lr=.1,**options)
    for expected in actual[1:]:
        opt.zero_grad()
        (2.5*(w-2)**2).backward()
        opt.step()
        assert abs(expected-w.item())<1e-8
print('50 optimiser comparisons passed')
