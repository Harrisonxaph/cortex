# Acceptance gates
Apply AGENTS.md and TESTING.md to every row. Each row requires live exercises, explained code and independent checks.

0. Establish offline shell, reusable trace, dataset contracts, versioned progress round trip and accessible design.
1. Build 5×2+1, trace nine events, inspect neuron, vary sign and intercept, predict, repair, code independently, transfer and resume.
2. Index paired lists, animate loop accumulator, reject length mismatch and verify [2,3] dot [4,-1] = 5.
3. Trace conditions and function returns. Plot linear, ReLU, sigmoid and tanh. Check zero and negative inputs.
4. Build editable nested layers, disable units and edges, inspect forward pass and prove affine composition.
5. Compare absolute, squared, mean and classification losses. Errors 1 and −3 give MSE 5.
6. For x=2,target=10,w=1,fixed zero bias show loss 64 and gradient −32. Step operations through batches, compare slow, stable, oscillating and divergent rates and restore checkpoints.
7. Move secant and tangent on x². Compare numerical, exact and partial derivatives.
8. Reverse d=ab+a at (2,3), accumulate (4,2), check multilayer manual gradients.
9. Teach scalar objects and graph traversal. Test shared ancestors and gradient reset.
10. Vectorise a NumPy network, compare broadcasting and matrix products with loops.
11. Inspect tensor rank, dtype, reshape, indexing, broadcasting, matmul and CPU/GPU placement.
12. Compare manual and Torch backward, repeated accumulation, clearing, detach and no_grad.
13. Implement Module constructor, super, Linear, Sequential and forward. Verify parameter registration.
14. Trace Dataset and DataLoader batches through epochs, train/eval, validation and checkpoint replay.
15. Compare manual, GD, SGD, momentum, RMSProp, Adam and AdamW on identical seeds with state, losses, timing and labelled 1D/2D slices.
16. Separate splits and vary capacity, data, dropout, decay and stopping to diagnose underfit and overfit.
17. Diagnose weights, bias, arithmetic, shape, activation, rates, fitting, dead ReLU, vanishing/exploding gradients, reset, mode, loss and leakage. Each needs symptoms, expected evidence, Python, hints, repair, retest and principle.
18. Compare depth, width, residuals and normalisation with parameter and compute counts.
19. Extend scalar engine with overloaded operations, topological reverse accumulation, neurons, layers, MLP, losses, parameters and optimiser. Compare against Torch.
20. Independently choose data, features, targets, architecture, activation, loss, optimiser and settings. Count parameters, train, evaluate, diagnose injected fault, repair, compare three implementations, justify and export reproducible report. Audit all gates.

## Independent review checks

Each row requires an explanation, a worked calculation, a controlled change, an attempt without the answer, and a different transfer context. Record results independently from release sign-off.

- **M0–M1** — Variables and assignment. Reproduce the example by hand (5 × 2 + 1 = 11). Observe activation-free inference. Require 27 scalar snapshots and chromium backup round trip and a new learner-authored case.
- **M2** — Lists and iteration. Reproduce the example by hand (2 × 4 − 3 = 5). Pair positions before summing. Require 27 weighted comparisons and length repair and a new learner-authored case.
- **M3** — Functions and conditions. Reproduce the example by hand (ReLU(−2) = 0). Compare four response rules. Require 20 displayed activation comparisons and a new learner-authored case.
- **M4** — Nested lists. Reproduce the example by hand (Two units to one output). Disable a unit and restore it. Require numpy multilayer fixture and touch selection and a new learner-authored case.
- **M5** — Subtraction and exponentiation. Reproduce the example by hand (Average 1 and 9 to get 5). Compare losses on two predictions. Require three python examples and changed forecast and a new learner-authored case.
- **M6** — Loops and repeated assignment. Reproduce the example by hand (−32 gradient gives 4.2 new weight). Distinguish overshoot from convergence. Require five rates and checkpoint restore and a new learner-authored case.
- **M7** — Floats and division. Reproduce the example by hand (Slope tends to 4 at x = 2). Relate changes in loss to updates. Require 15 numerical slope checks and a new learner-authored case.
- **M8** — Accumulation. Reproduce the example by hand (d = ab + a gives gradients 4 and 2). Reverse shared paths. Require tanh finite differences and torch and a new learner-authored case.
- **M9** — Class methods and object identity. Reproduce the example by hand (Two connections to one scalar). Build a reusable graph. Require repeated backward and shared ancestor tests and a new learner-authored case.
- **M10** — NumPy indexing and @. Reproduce the example by hand (Two hidden responses give 3.5). Compare vectorisation with loops. Require recorded array and scalar agreement and a new learner-authored case.
- **M11** — Tensor construction. Reproduce the example by hand (Four values reshape to 2 × 2). Inspect storage and dimensions. Require pytorch shape check and replay and a new learner-authored case.
- **M12** — Context managers and None. Reproduce the example by hand (Gradients 6 then 12). Reset accumulated contributions. Require three autograd cases and a new learner-authored case.
- **M13** — Inheritance and super. Reproduce the example by hand (Count two parameters). Inspect registered layers. Require three model outputs and parameter counts and a new learner-authored case.
- **M14** — Nested loops and unpacking. Reproduce the example by hand (Batch loss 2.5). Isolate validation and restore weights. Require three loader and checkpoint cases and a new learner-authored case.
- **M15** — State objects and loops. Reproduce the example by hand (Compare update trajectories). Control starts and batches. Require 50 torch comparisons and a new learner-authored case.
- **M16** — Conditionals and copying. Reproduce the example by hand (Select the smallest validation loss). Vary capacity and regularisation. Require five checkpoint selection cases and a new learner-authored case.
- **M17** — Debugging expressions. Reproduce the example by hand (Check expected against observed values). Explain first bad operation. Require 16 failing and repaired cases and a new learner-authored case.
- **M18** — List expansion and composition. Reproduce the example by hand (17 parameters and 12 dense products). Separate architecture from training. Require five architecture counts and a new learner-authored case.
- **M19** — Overloaded operators and comprehensions. Reproduce the example by hand (Compare every gradient). Build a small scalar MLP. Require 65 gradients against pytorch and a new learner-authored case.
- **M20** — Local report replay. Reproduce the example by hand (Cross-check predictions and split losses). Choose, train, repair, evaluate and explain. Require nine seeded datasets and two browser engines and a new learner-authored case.
