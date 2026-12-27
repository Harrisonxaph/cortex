# GitHub review stack

All 20 draft pull requests are open against their immediate predecessors. Review from 01 through 20. The published stack uses one snapshot commit per milestone on the existing GitHub baseline. Implementation files match the local checkpoints, with the repository MIT license preserved. The final documentation update follows the listed implementation commit.

|Order|Scope|Head|Base|Published implementation|Checks passed|GitHub PR|
|---|---|---|---|---|---|---|
|01|M0–M1|cortex/m01-foundation|main|452e24449210e7568213b8b4e400f5d455703751|27 scalar snapshots and Chromium backup round trip|[#1](https://github.com/Harrisonxaph/cortex/pull/1)|
|02|M2|cortex/m02-multiple-inputs|cortex/m01-foundation|c7c8b996069b74bfbc6fa31978e83eafe3b125bc|27 weighted comparisons and length repair|[#2](https://github.com/Harrisonxaph/cortex/pull/2)|
|03|M3|cortex/m03-activations|cortex/m02-multiple-inputs|b941f91d7b769df885592eaf3d186f206b17f9f7|20 displayed activation comparisons|[#3](https://github.com/Harrisonxaph/cortex/pull/3)|
|04|M4|cortex/m04-brain-builder|cortex/m03-activations|47a89ab58c1e814ffa43fc1022cb5d564be3271f|NumPy multilayer fixture and touch selection|[#4](https://github.com/Harrisonxaph/cortex/pull/4)|
|05|M5|cortex/m05-loss-functions|cortex/m04-brain-builder|849ac5c9168667c32f7d00eab3c337cf49665a0d|Three Python examples and changed forecast|[#5](https://github.com/Harrisonxaph/cortex/pull/5)|
|06|M6|cortex/m06-gradient-descent|cortex/m05-loss-functions|869462276515364e097965a1f87924a75bfe577e|Five rates and checkpoint restore|[#6](https://github.com/Harrisonxaph/cortex/pull/6)|
|07|M7|cortex/m07-calculus|cortex/m06-gradient-descent|7bbff523b20f526d61efda30f3601d09dfac71e4|15 numerical slope checks|[#7](https://github.com/Harrisonxaph/cortex/pull/7)|
|08|M8|cortex/m08-backpropagation|cortex/m07-calculus|85a75a3038361960c5bb4e5cf77d13ff654b4071|Tanh finite differences and Torch|[#8](https://github.com/Harrisonxaph/cortex/pull/8)|
|09|M9|cortex/m09-autodiff|cortex/m08-backpropagation|4a0a5ee8a274f332186d7629c97a2641ea579f8b|Repeated backward and shared ancestor tests|[#9](https://github.com/Harrisonxaph/cortex/pull/9)|
|10|M10|cortex/m10-numpy|cortex/m09-autodiff|582ca53feb7ae239850e7c03af2124cf988a7e8e|Recorded array and scalar agreement|[#10](https://github.com/Harrisonxaph/cortex/pull/10)|
|11|M11|cortex/m11-tensors|cortex/m10-numpy|0fa329ea1984701af782886ef89a44793b14c97d|PyTorch shape check and replay|[#11](https://github.com/Harrisonxaph/cortex/pull/11)|
|12|M12|cortex/m12-autograd|cortex/m11-tensors|188abb6a29d49914f2ea7fec89ebf2cdcda52c08|Three autograd cases|[#12](https://github.com/Harrisonxaph/cortex/pull/12)|
|13|M13|cortex/m13-pytorch-models|cortex/m12-autograd|d29b66ae24b3f01041b54f6d99d54d19a305c529|Three model outputs and parameter counts|[#13](https://github.com/Harrisonxaph/cortex/pull/13)|
|14|M14|cortex/m14-training|cortex/m13-pytorch-models|61e3d4e1a4b457893f5ad001051c6e48d7540bef|Three loader and checkpoint cases|[#14](https://github.com/Harrisonxaph/cortex/pull/14)|
|15|M15|cortex/m15-optimisers|cortex/m14-training|d42f73422c6c2795c587938ec274d7a132ac118a|50 Torch comparisons|[#15](https://github.com/Harrisonxaph/cortex/pull/15)|
|16|M16|cortex/m16-generalisation|cortex/m15-optimisers|6f2fc6895dc04fd81ef09a7c031727af79ae8d65|Five checkpoint selection cases|[#16](https://github.com/Harrisonxaph/cortex/pull/16)|
|17|M17|cortex/m17-diagnostics|cortex/m16-generalisation|97e40b0a8bd4b3f2a0fdba1b5ccc0e9b40e7d840|16 failing and repaired cases|[#17](https://github.com/Harrisonxaph/cortex/pull/17)|
|18|M18|cortex/m18-architecture|cortex/m17-diagnostics|0cdd7fe997352d3a5b896e7812e0313f76a608f7|Five architecture counts|[#18](https://github.com/Harrisonxaph/cortex/pull/18)|
|19|M19|cortex/m19-framework|cortex/m18-architecture|5935237f5a68a54fe027f27e58948caac8dee0ea|65 gradients against PyTorch|[#19](https://github.com/Harrisonxaph/cortex/pull/19)|
|20|M20|cortex/m20-qualification|cortex/m19-framework|ddd5ac9d9c08241f423aaaf8b943d3b51db555ad|Nine seeded datasets and two browser engines|[#20](https://github.com/Harrisonxaph/cortex/pull/20)|
