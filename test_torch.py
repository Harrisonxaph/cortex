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
