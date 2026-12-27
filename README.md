# Cortex — Neural Network Engineering Laboratory

AI Engineering Academy · Phase 1 · Build 10 · Catalogue 11

Start on **cortex/m20-qualification** for all 20 lessons. This is a local review candidate. See [the integrated review](FINAL_REPORT.md) and [local stack](STACK.md).

## Start learning

Run `python -m http.server 8061 --bind 127.0.0.1` from this directory. Visit http://127.0.0.1:8061/ in a browser. Wait for **Offline cache ready** before disconnecting. A secure origin is necessary for service workers outside localhost. Revisit the same address and browser profile. A static HTTPS host can serve these files without a build. No account, package install, GPU or live Python service is needed to study.

1. Start with the rover in lesson 001. Change one value at a time. Press Next eight times or use Play.
2. Write a prediction on paper. Compare the calculation, printed result and stored variables. Attempt the battery program before using a hint.
3. Build a network in 004. Train one weight in 006. Inspect slopes in 007 and reverse paths in 008.
4. Explore actual Python and library recordings. Type your own solutions locally. Workshop notes require a human review.
5. Train your own predictor in 020. Export the experiment separately from learning progress.

The browser stores progress on the current origin. Export a JSON backup before clearing browser data or restoring another file. Restoring replaces the current state. Keep exports private if you put personal information in notes. Browser storage can be evicted.

## Engineering

[Testing](TESTING.md) covers reference generation, numerical checks and browser tests. [Architecture](ARCHITECTURE.md) describes the small static application. [Roadmap](ROADMAP.md) records learning and acceptance criteria. No public deployment has been performed.

## Run ordinary Python on the device

Open **Python workshop · Run your own code** beneath the lesson picker. On the first run, stay connected until Python finishes. The same-origin Pyodide 0.27.7 runtime is approximately 14 MB and loads only on demand. The service worker caches it after use. Start with the default example, then choose a practice function. Each case checks a returned value, so printing alone cannot solve the task. The editor supports a bounded numerical Python subset. No learner code is sent to a server.

The Python workshop, recorded library examples and JavaScript experiments are separate. For PyTorch use the recorded runs or your local CPU installation. See [human acceptance sessions](ACCEPTANCE.md) for guided device checks and reviewer tasks.
