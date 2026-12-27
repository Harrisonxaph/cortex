# Technology register

| Technology | Input, operation and result | Small equivalent and selection limits |
|---|---|---|
| Python | Names, numbers and loops express scalar calculations and graph traversal | Start with hand arithmetic. Loops are readable but costly at scale. |
| math | A number enters exp, log or tanh and returns a scalar | Work exp(0) = 1 by hand. Use NumPy for arrays. |
| NumPy | Arrays enter compiled elementwise operations or matrix products and return arrays | Pair entries with zip and sum. Conversion overhead matters for tiny inputs. No built-in reverse graph here. |
| PyTorch | Tensors enter tracked operations and backward produces gradients | Compare the scalar graph. Tensors cost memory and require compatible devices and types. |
| torch.nn | Feature batches enter registered layers and return predictions | Manually combine weighted sums. Input widths must agree. |
| torch.optim | Parameters and gradients enter an update and change model state | Subtract rate times gradient. Adaptive methods retain additional state. |
| torch.utils.data | Dataset returns indexed examples. DataLoader groups batches | Slice a list into chunks. Loading overhead can dominate tiny sets. |
| Browser JavaScript and SVG | Slider values enter bounded numeric routines and generate inspectable text and diagrams | A hand table covers one input. The browser does not run PyTorch. |
| Playwright | Browser actions produce assertions and screenshots | Repeat manually on devices. Emulation cannot test all touch and screen-reader behaviours. |

Optional study tools below are outside the application runtime.

| Technology | Task and arithmetic | Small substitute and limits |
|---|---|---|
| SciPy | A function and starting guess can yield a numerical minimum | Scan a few candidate values. Local solutions need not be global. |
| Pandas | Labelled rows become grouped counts or averages | Sum a list and divide by its length. Inspect missing values before aggregation. |
| Scikit-learn | Features and labels fit a baseline model and yield predictions | Try a mean predictor first. Fit only on training rows. |
| Matplotlib | Coordinate arrays become static axes and plots | Plot dots by hand. Use SVG for touch interaction here. |
| Plotly | Traces become interactive charts with hover and zoom | Draw a small polyline directly. Browser bundle cost matters offline. |
| Pytest | Test functions and assertions become a failure report | Current scripts use ordinary assertions. Fixtures help when suites grow. |

Pyodide 0.27.7 supplies CPython in WebAssembly for the optional browser workshop. It accepts restricted numerical source and returns real Python line, scope, return and output events. AST inspection limits supported syntax. The main lesson calculator remains available without loading a second runtime. See runtime/README.md for distribution details. The axe-core 4.10.3 development dependency runs automated accessibility rules against rendered DOM and cannot simulate a human screen-reader user.
