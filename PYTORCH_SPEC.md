# PyTorch boundaries

record.py records real CPU examples of tensors, shape operations, autograd, Module, Sequential, Dataset and DataLoader, SGD, AdamW, dropout, checkpoint selection and LayerNorm. workshop.js replays these snapshots. A line group can include a complete loop. A replay is deterministic because the results are already stored. The local scripts identify actual library versions. The qualification replay checks final parameters without running learner code.

test_torch.py uses float64 to verify manual hidden gradients, five optimiser paths and the educational scalar network. The recorded introductory tensors generally use float32. Real workloads should choose precision and hardware according to requirements. The Python scalar framework is limited to small acyclic graphs, dense layers, tanh, basic arithmetic and gradient descent. It has no accelerator, sparse tensor, automatic batching or stale-graph protections.
