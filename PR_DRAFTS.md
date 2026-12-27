# Local PR descriptions

These are preparation notes only. Actual PR IDs and URLs are unavailable. Each child depends on the immediately previous logical position. All are drafts until the release checks in FINAL_REPORT.md are complete.

## 01/20 · M0–M1 · Foundation

Base `main` · Head `cortex/m01-foundation` · Parent main

Check scalar programs against varied inputs and verify trace snapshots against Python. Observe activation-free inference. Teach variables and assignment with the worked target “5 × 2 + 1 = 11”. Tools include Browser JavaScript, SVG, Python and Playwright.

Local evidence passed — 27 scalar snapshots and Chromium backup round trip. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m02-multiple-inputs.


## 02/20 · M2 · Multiple Inputs

Base `cortex/m01-foundation` · Head `cortex/m02-multiple-inputs` · Parent logical PR 01

M2 Trace list indexing and paired products in a reusable player. Pair positions before summing. Teach lists and iteration with the worked target “2 × 4 − 3 = 5”. Tools include Browser JavaScript, SVG, Python and Playwright.

Local evidence passed — 27 weighted comparisons and length repair. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m03-activations.


## 03/20 · M3 · Activations

Base `cortex/m02-multiple-inputs` · Head `cortex/m03-activations` · Parent logical PR 02

M3 Trace activation calls and compare four response curves. Compare four response rules. Teach functions and conditions with the worked target “ReLU(−2) = 0”. Tools include Browser JavaScript, SVG, Python and Playwright.

Local evidence passed — 20 displayed activation comparisons. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m04-brain-builder.


## 04/20 · M4 · Brain Builder

Base `cortex/m03-activations` · Head `cortex/m04-brain-builder` · Parent logical PR 03

Build editable dense layers and release playback controls when switching laboratories. Disable a unit and restore it. Teach nested lists with the worked target “Two units to one output”. Tools include Browser JavaScript, SVG, Python and Playwright.

Local evidence passed — NumPy multilayer fixture and touch selection. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m05-loss-functions.


## 05/20 · M5 · Loss Functions

Base `cortex/m04-brain-builder` · Head `cortex/m05-loss-functions` · Parent logical PR 04

Add interactive absolute and squared error comparisons. Compare losses on two predictions. Teach subtraction and exponentiation with the worked target “Average 1 and 9 to get 5”. Tools include Browser JavaScript, SVG, Python and Playwright.

Local evidence passed — Three Python examples and changed forecast. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m06-gradient-descent.


## 06/20 · M6 · Gradient Descent

Base `cortex/m05-loss-functions` · Head `cortex/m06-gradient-descent` · Parent logical PR 05

Add single-weight training controls, checkpoints and loss curves. Distinguish overshoot from convergence. Teach loops and repeated assignment with the worked target “−32 gradient gives 4.2 new weight”. Tools include Browser JavaScript, SVG, Python and Playwright.

Local evidence passed — Five rates and checkpoint restore. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m07-calculus.


## 07/20 · M7 · Calculus

Base `cortex/m06-gradient-descent` · Head `cortex/m07-calculus` · Parent logical PR 06

M7 Compare secant and tangent slopes and verify shrinking steps. Relate changes in loss to updates. Teach floats and division with the worked target “Slope tends to 4 at x = 2”. Tools include Browser JavaScript, SVG, Python and Playwright.

Local evidence passed — 15 numerical slope checks. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m08-backpropagation.


## 08/20 · M8 · Backpropagation

Base `cortex/m07-calculus` · Head `cortex/m08-backpropagation` · Parent logical PR 07

M8 Trace shared paths and check dense backpropagation with finite differences and PyTorch. Reverse shared paths. Teach accumulation with the worked target “d = ab + a gives gradients 4 and 2”. Tools include Browser JavaScript, SVG, Python and Playwright.

Local evidence passed — Tanh finite differences and Torch. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m09-autodiff.


## 09/20 · M9 · Autodiff

Base `cortex/m08-backpropagation` · Head `cortex/m09-autodiff` · Parent logical PR 08

M9 Implement scalar graphs and recorded Python workshops. Build a reusable graph. Teach class methods and object identity with the worked target “Two connections to one scalar”. Tools include Browser JavaScript, Python and Playwright with offline examples.

Local evidence passed — Repeated backward and shared ancestor tests. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m10-numpy.


## 10/20 · M10 · Numpy

Base `cortex/m09-autodiff` · Head `cortex/m10-numpy` · Parent logical PR 09

M10 Compare vectorised NumPy layers with ordinary scalar arithmetic. Compare vectorisation with loops. Teach numpy indexing and @ with the worked target “Two hidden responses give 3.5”. Tools include Browser JavaScript, Python and Playwright with offline examples.

Local evidence passed — Recorded array and scalar agreement. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m11-tensors.


## 11/20 · M11 · Tensors

Base `cortex/m10-numpy` · Head `cortex/m11-tensors` · Parent logical PR 10

M11 Inspect recorded CPU tensors and compare shapes and indexing. Inspect storage and dimensions. Teach tensor construction with the worked target “Four values reshape to 2 × 2”. Tools include Browser JavaScript, Python and Playwright with offline examples, plus PyTorch reference or study material in the stack.

Local evidence passed — PyTorch shape check and replay. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m12-autograd.


## 12/20 · M12 · Autograd

Base `cortex/m11-tensors` · Head `cortex/m12-autograd` · Parent logical PR 11

M12 Replay genuine autograd accumulation reset and detached inference. Reset accumulated contributions. Teach context managers and none with the worked target “Gradients 6 then 12”. Tools include Browser JavaScript, Python and Playwright with offline examples, plus PyTorch reference or study material in the stack.

Local evidence passed — Three autograd cases. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m13-pytorch-models.


## 13/20 · M13 · Pytorch Models

Base `cortex/m12-autograd` · Head `cortex/m13-pytorch-models` · Parent logical PR 12

M13 Teach module setup and verify registered trainable tensors. Inspect registered layers. Teach inheritance and super with the worked target “Count two parameters”. Tools include Browser JavaScript, Python and Playwright with offline examples, plus PyTorch reference or study material in the stack.

Local evidence passed — Three model outputs and parameter counts. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m14-training.


## 14/20 · M14 · Training

Base `cortex/m13-pytorch-models` · Head `cortex/m14-training` · Parent logical PR 13

M14 Train a CPU model with DataLoader and verify held-out evaluation and restoration. Isolate validation and restore weights. Teach nested loops and unpacking with the worked target “Batch loss 2.5”. Tools include Browser JavaScript, Python and Playwright with offline examples, plus PyTorch reference or study material in the stack.

Local evidence passed — Three loader and checkpoint cases. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m15-optimisers.


## 15/20 · M15 · Optimisers

Base `cortex/m14-training` · Head `cortex/m15-optimisers` · Parent logical PR 14

M15 Compare optimisation trajectories and verify fifty parameter steps with Torch. Control starts and batches. Teach state objects and loops with the worked target “Compare update trajectories”. Tools include Browser JavaScript, Python and Playwright with offline examples, plus PyTorch reference or study material in the stack.

Local evidence passed — 50 Torch comparisons. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m16-generalisation.


## 16/20 · M16 · Generalisation

Base `cortex/m15-optimisers` · Head `cortex/m16-generalisation` · Parent logical PR 15

M16 Compare five generalisation experiments with restored validation checkpoints. Vary capacity and regularisation. Teach conditionals and copying with the worked target “Select the smallest validation loss”. Tools include Browser JavaScript, Python and Playwright with offline examples, plus PyTorch reference or study material in the stack.

Local evidence passed — Five checkpoint selection cases. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m17-diagnostics.


## 17/20 · M17 · Diagnostics

Base `cortex/m16-generalisation` · Head `cortex/m17-diagnostics` · Parent logical PR 16

M17 Test sixteen fault and repair pairs with local diagnosis notes. Explain first bad operation. Teach debugging expressions with the worked target “Check expected against observed values”. Tools include Browser JavaScript, Python and Playwright with offline examples, plus PyTorch reference or study material in the stack.

Local evidence passed — 16 failing and repaired cases. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m18-architecture.


## 18/20 · M18 · Architecture

Base `cortex/m17-diagnostics` · Head `cortex/m18-architecture` · Parent logical PR 17

M18 Count parameters and compare five controlled architecture variants. Separate architecture from training. Teach list expansion and composition with the worked target “17 parameters and 12 dense products”. Tools include Browser JavaScript, Python and Playwright with offline examples, plus PyTorch reference or study material in the stack.

Local evidence passed — Five architecture counts. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m19-framework.


## 19/20 · M19 · Framework

Base `cortex/m18-architecture` · Head `cortex/m19-framework` · Parent logical PR 18

M19 Extend scalar differentiation into a trainable educational network. Build a small scalar MLP. Teach overloaded operators and comprehensions with the worked target “Compare every gradient”. Tools include Browser JavaScript, Python and Playwright with offline examples, plus PyTorch reference or study material in the stack.

Local evidence passed — 65 gradients against PyTorch. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is cortex/m20-qualification.


## 20/20 · M20 · Qualification

Base `cortex/m19-framework` · Head `cortex/m20-qualification` · Parent logical PR 19

Integrate offline qualification, deterministic training, replay and cross-browser verification. Choose, train, repair, evaluate and explain. Teach local report replay with the worked target “Cross-check predictions and split losses”. Tools include Browser JavaScript, Python and Playwright with offline examples, plus PyTorch reference or study material in the stack.

Local evidence passed — Nine seeded datasets and two browser engines. The educational review uses this example before the independent task. Validate transfer with a learner before claiming mastery. See the integrated evidence directory for selected screenshots. Remaining risks include mobile assistive technology and incomplete independent assessment. Next dependency is final user acceptance.

Integrated follow-up for position 20 includes optional local WebAssembly Python, restricted function exercises, a line-level PyTorch recording inspector, reversible model updates, accessible traversal, reviewer notes and expanded browser checks. Read FINAL_REPORT.md for latest results and human acceptance gaps.
