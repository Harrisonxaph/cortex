# Local review stack

No GitHub numbers or URLs have been assigned. The GitHub integration refused createRepository. All branches exist locally. Rows are ordered oldest to newest. Commits identify implementation checkpoints. Documentation commits may follow. All rows are review candidates. Test scope is limited to the named evidence. Physical devices, assistive technology and beginner acceptance remain open throughout.

|Order|Scope|Head|Base|Implementation|Checks passed|GitHub PR / URL|
|---|---|---|---|---|---|---|
|01|M0–M1|cortex/m01-foundation|main|e3d021b690e3e3e8c5d087e635339e7da39474e1|27 scalar snapshots and Chromium backup round trip|Pending|
|02|M2|cortex/m02-multiple-inputs|cortex/m01-foundation|3f5d541a5b45458ae15e0981fe121bc48910b3b1|27 weighted comparisons and length repair|Pending|
|03|M3|cortex/m03-activations|cortex/m02-multiple-inputs|0ec46987b466ebf65a9bccb02815cacaa96e20d7|20 displayed activation comparisons|Pending|
|04|M4|cortex/m04-brain-builder|cortex/m03-activations|807d1af14aa7bc08d286e710bd449f7ccf697d36|NumPy multilayer fixture and touch selection|Pending|
|05|M5|cortex/m05-loss-functions|cortex/m04-brain-builder|1c3031271c7cdfde901f812dc2d48edd88c3c391|Three Python examples and changed forecast|Pending|
|06|M6|cortex/m06-gradient-descent|cortex/m05-loss-functions|5fe7c3b5f497e53e0f605d7347300fc5d84dddbf|Five rates and checkpoint restore|Pending|
|07|M7|cortex/m07-calculus|cortex/m06-gradient-descent|e47b14580fb98e488134e20fd97b331d798d280e|15 numerical slope checks|Pending|
|08|M8|cortex/m08-backpropagation|cortex/m07-calculus|7c7ed4d4573108d861a209f73e31e21f7f5ec170|Tanh finite differences and Torch|Pending|
|09|M9|cortex/m09-autodiff|cortex/m08-backpropagation|06a61df108e93b4c5ccf43ee5ad0185c3be07f27|Repeated backward and shared ancestor tests|Pending|
|10|M10|cortex/m10-numpy|cortex/m09-autodiff|1fe767606c81c303866af76acd95da27bb9a3394|Recorded array and scalar agreement|Pending|
|11|M11|cortex/m11-tensors|cortex/m10-numpy|429d98fe403708dd2dea9cd5210d047a81e6e745|PyTorch shape check and replay|Pending|
|12|M12|cortex/m12-autograd|cortex/m11-tensors|22ccf8caa0bf19be48cc6ecd7b4840a50b015a5d|Three autograd cases|Pending|
|13|M13|cortex/m13-pytorch-models|cortex/m12-autograd|7e8123103ae6a2ed505f403e37879b363d35ffeb|Three model outputs and parameter counts|Pending|
|14|M14|cortex/m14-training|cortex/m13-pytorch-models|bd326d55d44ca5f92cb1921a3dd3231a1af0fd75|Three loader and checkpoint cases|Pending|
|15|M15|cortex/m15-optimisers|cortex/m14-training|ea114fb03e13bebb6d897c7ffbc00eca684d39b7|50 Torch comparisons|Pending|
|16|M16|cortex/m16-generalisation|cortex/m15-optimisers|fb9a58d956268c6704d28c6f99c7c73120c41858|Five checkpoint selection cases|Pending|
|17|M17|cortex/m17-diagnostics|cortex/m16-generalisation|b0d912ff211eaf797d6f049137b10ce34ea7aeb5|16 failing and repaired cases|Pending|
|18|M18|cortex/m18-architecture|cortex/m17-diagnostics|5caa8a2c23eb62292c20209cc523a798a4dba13d|Five architecture counts|Pending|
|19|M19|cortex/m19-framework|cortex/m18-architecture|925ff63f1bb61e26680071a407e6fd51d8f23b62|65 gradients against PyTorch|Pending|
|20|M20|cortex/m20-qualification|cortex/m19-framework|60e0a9afc23f5e3cda83343179f432222ad198b1|Nine seeded datasets and two browser engines|Pending|
