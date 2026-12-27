# Required merge order

No actual PR numbers or URLs. Rows through 19 exist locally. M0–M1 local implementation tested at e3d021b690e3e3e8c5d087e635339e7da39474e1. Device and accessibility review outstanding. See RESUME for gaps. Other rows unstarted and unverified.

1. M0–M1 cortex/m01-foundation → main
2. M2 cortex/m02-multiple-inputs → cortex/m01-foundation
3. M3 cortex/m03-activations → cortex/m02-multiple-inputs
4. M4 cortex/m04-brain-builder → cortex/m03-activations
5. M5 cortex/m05-loss-functions → cortex/m04-brain-builder
6. M6 cortex/m06-gradient-descent → cortex/m05-loss-functions
7. M7 cortex/m07-calculus → cortex/m06-gradient-descent
8. M8 cortex/m08-backpropagation → cortex/m07-calculus
9. M9 cortex/m09-autodiff → cortex/m08-backpropagation
10. M10 cortex/m10-numpy → cortex/m09-autodiff
11. M11 cortex/m11-tensors → cortex/m10-numpy
12. M12 cortex/m12-autograd → cortex/m11-tensors
13. M13 cortex/m13-pytorch-models → cortex/m12-autograd
14. M14 cortex/m14-training → cortex/m13-pytorch-models
15. M15 cortex/m15-optimisers → cortex/m14-training
16. M16 cortex/m16-generalisation → cortex/m15-optimisers
17. M17 cortex/m17-diagnostics → cortex/m16-generalisation
18. M18 cortex/m18-architecture → cortex/m17-diagnostics
19. M19 cortex/m19-framework → cortex/m18-architecture
20. M20 cortex/m20-qualification → cortex/m19-framework
M2 local implementation 3f5d541a5b45458ae15e0981fe121bc48910b3b1 · Trace list indexing and paired products in a reusable player. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M3 local implementation 0ec46987b466ebf65a9bccb02815cacaa96e20d7 · Trace activation calls and compare four response curves. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M4 local implementation 55419760d2caad4f108aaed8b78cec127f6f4bcb · Build and inspect small dense networks verified against NumPy. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M5 local implementation 848d2583aefa007581a136917d3aae293b74a78e · Compare absolute and squared errors and preserve lesson order. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M6 local implementation 869b0300f2d69898c85f1613afe30549943b0bfc · Step through squared-error updates and compare five learning rates. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M7 local implementation e47b14580fb98e488134e20fd97b331d798d280e · Compare secant and tangent slopes and verify shrinking steps. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M8 local implementation 7c7ed4d4573108d861a209f73e31e21f7f5ec170 · Trace shared paths and check dense backpropagation with finite differences and PyTorch. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M9 local implementation 06a61df108e93b4c5ccf43ee5ad0185c3be07f27 · Implement scalar graphs and recorded Python workshops. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M10 local implementation 1fe767606c81c303866af76acd95da27bb9a3394 · Compare vectorised NumPy layers with ordinary scalar arithmetic. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M11 local implementation 429d98fe403708dd2dea9cd5210d047a81e6e745 · Inspect recorded CPU tensors and compare shapes and indexing. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M12 local implementation 22ccf8caa0bf19be48cc6ecd7b4840a50b015a5d · Replay genuine autograd accumulation reset and detached inference. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M13 local implementation 7e8123103ae6a2ed505f403e37879b363d35ffeb · Teach module setup and verify registered trainable tensors. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M14 local implementation bd326d55d44ca5f92cb1921a3dd3231a1af0fd75 · Train a CPU model with DataLoader and verify held-out evaluation and restoration. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M15 local implementation ea114fb03e13bebb6d897c7ffbc00eca684d39b7 · Compare optimisation trajectories and verify fifty parameter steps with Torch. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M16 local implementation fb9a58d956268c6704d28c6f99c7c73120c41858 · Compare five generalisation experiments with restored validation checkpoints. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M17 local implementation b0d912ff211eaf797d6f049137b10ce34ea7aeb5 · Test sixteen fault and repair pairs with local diagnosis notes. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M18 local implementation 5caa8a2c23eb62292c20209cc523a798a4dba13d · Count parameters and compare five controlled architecture variants. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
M19 local implementation 925ff63f1bb61e26680071a407e6fd51d8f23b62 · Extend scalar differentiation into a trainable educational network. Python and Chromium checks passed. Visual review via emulation. Physical and assistive technology review outstanding. No GitHub PR.
