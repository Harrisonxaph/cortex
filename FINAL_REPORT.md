# Project Cortex · Integrated review candidate

**Review branch** — `cortex/m20-qualification`
**Verified implementation** — `60e0a9afc23f5e3cda83343179f432222ad198b1`
**Publication** — 20 GitHub draft pull requests. No merges or deployment.

## Scope

The integrated local branch contains implementations for all roadmap stages. The complete acceptance standard remains open. Use [STACK.md](STACK.md) for exact local head names, implementation hashes, base names, order and individual verification evidence. [PR_DRAFTS.md](PR_DRAFTS.md) holds review notes, for the published drafts.

| Stage | Learner experience |
|---|---|
| M0–M1 | Offline foundation, progress backup, editable scalar neuron, integer program checks, graph and nine execution events |
| M2–M4 | Paired lists, four activations, nested lists and a selectable dense network with connection controls |
| M5–M8 | Error scoring, one-weight optimisation, secant and tangent, reverse paths and manual dense gradients |
| M9–M10 | Scalar object graph, backward traversal, vectorised NumPy inference and scalar reference |
| M11–M14 | CPU tensor examples, autograd, Module construction, training, batches, validation and checkpoint recovery |
| M15–M18 | Optimiser comparison, generalisation recordings, 16 fault investigations, width, depth, residual and normalisation comparisons |
| M19–M20 | Educational scalar framework, individual engineering challenge, seeded training, diagnosis, explanation, JSON report and three-way inference verification |

The client uses ordinary JavaScript, HTML, SVG, a service worker, localStorage and a worker. Local engineering scripts use Python, Node, NumPy, PyTorch CPU and Playwright. This is an independent educational implementation with no production-equivalence claim.

## Verification evidence

- Python checked 27 scalar traces including name state and printing, 27 weighted sums, 20 activation results, three loss cases and 15 slope cases. The first program checker accepts equivalent expressions in a limited grammar and rejects a hard-coded answer.
- A NumPy reference checked the multilayer network. Central differences and PyTorch agreed with the manual hidden gradients. PyTorch 2.16.0+cpu checked 50 optimiser steps and 65 miniature-network gradients over five updates. The case set includes shared ancestors and repeated gradient resets.
- PyTorch recordings cover accumulation, detached results, parameter registration, batching, training and evaluation flags, restored model weights and architecture counts. Two local recording runs were byte-identical. See [TESTING.md](TESTING.md) for commands and tolerances.
- Chromium and WebKit on Linux each passed 140 horizontal-overflow checks across all 20 lessons at 375, 390, 430, 768, 820, 1024 and 1440 pixels and five additional 844 × 390 checks. The automated journey covers touch taps, slider keyboard input, playback, JSON restore, layer changes, checkpoint recovery, all sixteen repairs, a PyTorch prediction and a larger reading setting. These are emulated viewports. WebKit used temporary Debian runtime libraries. Its simulated offline toggle failed, so both final runs closed the actual test server after caching. Both reloaded the application, ran qualification in the worker and exported a report offline.
- The qualification worker generated nine seeded datasets. In the checked configurations, revealing test metrics left training and validation histories unchanged. Three independent implementations agreed on final predictions and split losses for each dataset and for the browser export. The [sample export](evidence/example-report.json) is a test fixture. With seed 42, four tanh units, Adam at 0.03 and 100 epochs, multiplication MSE was approximately 0.004352 training, 0.008531 validation and 0.006519 test. This single result does not establish general superiority.
- Local ancestry and whitespace checks cover every adjacent branch. The published baseline is GitHub main at f9950a6. No previous Academy code is required.

### Rendered samples

[Chromium 375](evidence/chromium-375.png) · [WebKit 375](evidence/webkit-375.png) · [Builder](evidence/chromium-builder.png) · [Chromium qualification](evidence/chromium-qualification.png) · [WebKit qualification](evidence/webkit-qualification.png)

## Integrated follow-up

- Real CPython 3.12 via locally hosted Pyodide runs on request. The core avoids the roughly 14 MB runtime transfer until selected. Both Chromium and WebKit executed a function, displayed its argument and return, reloaded without the server, ran a loop, rejected an unsupported import, cancelled a job and differentiated a constant answer from a working function. [Live trace](evidence/live-python.png)
- Seven function challenges check three inputs each, covering fuel, weighted sums, clipping, error averaging, an update, shared gradient paths and parameter counts. Passing and deliberately broken implementations were tested. A witness rubric records independent assessment separately. No automatic level 6 or 7 credit is awarded.
- Recorded multiline examples expose top-level line events with before/after changes. In the two-batch training case the first weight progressed from 1 through 1.25 to 2.1875. [Recorded training inspection](evidence/torch-block.png)
- Builder controls traverse units forward or backward, inspect weights by touch or equivalent form controls and restore a prior step. A 60-event sample gave a p95 input-handler and forced-layout duration of 7 ms in Chromium and 5 ms in WebKit on this Linux host. This is not a hardware guarantee.
- The Chromium axe-core 4.10.3 scan reported no violations for the selected automated WCAG tags in the 20 expanded lessons. Keyboard skip navigation, unit selection and 320-pixel reflow with larger text were checked. These results do not establish full WCAG conformance.

## Release limits

- **Teaching and assessment.** The first checker interprets a restricted integer grammar. Later exercises include pattern checks, self-review and notebook drafts. Recorded line views cover top-level events. They do not step into PyTorch library internals. A submitted explanation is stored without semantic grading. Independent implementation and transfer require a human reviewer. The competency dashboard covers a subset of evidence and never certifies independent mastery.
- **Runtime.** Python and Torch examples run locally during recording or replay verification. The browser workshop supports a restricted numerical Python subset. NumPy and PyTorch remain recorded or local desktop examples. The builder, scalar chamber and final worker are separate experiments. The builder allows up to three two-unit hidden layers. The final worker uses one hidden layer, a single linear output, bounded full-batch training and MSE or MAE. It does not train arbitrary builder topologies. The arena uses a scalar objective and a separately labelled two-parameter example. The shared-path diagram offers a reverse trace. Playback traverses actual precomputed values and gradients in unit order. Native pinch zoom complements explicit zoom and reset buttons.
- **Mobile and durability.** No physical iPhone or iPad testing, formal screen-reader audit, full WCAG certification, long-run storage test or physical frame-rate benchmark was performed. Browser zoom is available. The chamber checkpoint is session-only. The latest exported experiment is stored locally. Backups are user-editable. Fixed seeds and browser resets make this unsuitable for secure examinations.
- **Readiness.** Suitable for supervised local review. Keep production release pending device and learner acceptance. No paid service or public host was used.

See [human acceptance sessions](ACCEPTANCE.md) for outstanding device and learner checks.

## Review and merge procedure

1. Check the published branch pairs below and inspect the integration evidence.

2. Review the integrated branch locally first. Ask a beginner to predict the rover output, write the battery program unaided, repair a list-length mismatch, explain an accumulated gradient and reproduce the held-out report. Repeat after closing the browser offline and after restoring a backup. Test VoiceOver focus order, landscape controls, pinch zoom, readable code wrapping and cancellation on target devices.
3. Review in numeric order 01 through 20. Prefer merge commits. After merging 01 into main, retain its branch. Confirm the previous head is an ancestor of main with `git merge-base --is-ancestor <previous-head> origin/main` after fetching. Retarget only the next PR to main using GitHub Edit base, or `gh pr edit <actual-number> --base main`. Verify the changed-file list and rerun relevant tests. Leave later children on their immediate parents until their turn. Repeat through 20. Avoid squash, rebase, force-push and automatic branch deletion.

## Published pull requests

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
