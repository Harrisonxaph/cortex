# Reproducing verification

Use Python 3.12, Node, NumPy, CPU PyTorch and Playwright. These dependencies are for authoring and testing only. Install a matching Playwright WebKit build with its Linux libraries. Chromium tests use /usr/bin/chromium. Run from the integrated branch with all local stack refs available.

    python test_engine.py
    python test_torch.py
    python verify.py
    python verify.py --webkit
    python verify_stack.py
    python replay.py evidence/example-report.json

The browser harness creates a temporary loopback HTTP server, waits for cache readiness, then shuts down the server before reloading. It exercises touch, playback controls, keyboard weight changes, local restore, JSON round trip, checkpoints, branch selection in the network, repairs and offline worker training. It checks document overflow at 375, 390, 430, 768, 820, 1024 and 1440 pixels in all 20 lessons and at 844 × 390 in five lessons. Files under /tmp are transient. Selected screenshots are in evidence. The tests use reduced-motion emulation. They do not simulate all assistive technologies.

Run python record.py to regenerate trusted examples locally. Inspect the resulting diff for library-version changes. The recording environment used Python 3.12 and PyTorch 2.16.0+cpu. Do not execute code supplied by students in the recorder.

Exact integer checks include the scalar trace and weighted sums. Use absolute tolerance 1e-9 and relative 1e-7 for float64 cross-runtime comparisons. Rounded five-place activation displays allow 0.000005 absolute difference. Optimiser paths use 1e-8 absolute difference. For smooth hidden tanh gradients use central differences at h=1e-5 with absolute tolerance 1e-5. Avoid finite differences at ReLU and absolute-error kinks. The browser uses zero as the selected derivative at zero.

verify_stack.py checks Git ancestry and whitespace, compares validation histories with and without final evaluation, then checks 96 predictions per scenario using ordinary Python, NumPy and PyTorch. This independently verifies inference and loss. It does not independently retrain every configuration.

## Integrated workshop checks

    python test_practice.py
    python browser_python.py
    python browser_python.py --webkit
    AXE_PATH=/path/to/axe-core/axe.min.js python accessibility.py

Use axe-core 4.10.3 as a local testing dependency. The accessibility harness checks the WCAG 2 A/AA, 2.1 A/AA and 2.2 AA tags supported by that version, with disclosure panels expanded. It also tests keyboard skip navigation and unit selection, and checks all 20 lessons for document overflow at width 320 with larger text enabled. Automated rules are incomplete and do not measure comprehension.

The live Python browser tests check actual function return frames, offline loops after the server stops, import restriction, cancellation, a failing hard-coded solution and a passing general function. The authoring tests run seven accepted and seven rejected solutions. The full integration harness also exercises the builder camera, reverse order, a numerical update, restore, detailed training events and reviewer note boundaries. It samples 60 sensor changes using performance.now around assignment, input handling and a forced layout read. The p95 sample excludes GPU presentation and does not measure physical device frame rate.
