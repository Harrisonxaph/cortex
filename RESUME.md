# Recovery

Current branch cortex/m20-qualification. Latest integrated implementation 60e0a9afc23f5e3cda83343179f432222ad198b1. Local checkpoints cover M0–M20. Final release acceptance and publication of all PRs are outstanding. main is a local empty baseline, aece684. Nothing has been merged into main.

GitHub account Harrisonxaph had no visible Cortex repository. No Git remote was configured. Creating a private Harrisonxaph/project-cortex returned GraphQL “Resource not accessible by integration (createRepository)”. Zero actual PRs exist. No changes were made to unrelated repositories.

Next establish an authorised empty private remote for this project and verify its identity and refs. If it contains unrelated history, stop and reconcile without force pushing. For an empty repository publish the baseline main first and confirm it is the default. Publish the 20 branches from STACK.md in order. Use PR_DRAFTS.md as local notes, fill actual parent references after creation, verify each API head/base pair and record actual URLs. Continue with the physical device, accessibility and learner checks in FINAL_REPORT.md. Do not merge automatically.

For local testing see TESTING.md. Core suites passed with Python, NumPy, PyTorch CPU, Chromium and Linux WebKit. No continued background execution is scheduled.

The follow-up GitHub creation retry returned the same createRepository integration denial. No remote was added. The next human verification protocol is ACCEPTANCE.md. See TESTING.md for the pinned axe-core scan and optional offline Python checks. When verifying a restored bundle, ensure the 20 local milestone refs are present. A normal clone may show them as remote-tracking refs.
