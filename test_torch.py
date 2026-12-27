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
from miniature import Network, mse
model=Network([2,3,1])
for step in range(5):
    params=model.parameters()
    t=torch.tensor([p.data for p in params],requires_grad=True)
    hidden=(t[:9].reshape(3,3)@torch.tensor([2.,-1.,1.])).tanh()
    output=hidden@t[9:12]+t[12]
    objective=(output-1)**2
    objective.backward()
    loss=mse(model.forward([2,-1]),[1])
    loss.backward()
    assert abs(loss.data-objective.item())<1e-9
    np.testing.assert_allclose([p.grad for p in params],t.grad.numpy(),rtol=1e-7,atol=1e-9)
    model.step(.05)
    assert all(p.grad==0 for p in params)
print('65 miniature gradients passed')
