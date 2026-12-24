---
bump: patch
---
**Changed**
- **Browser tests per change** — a pull request runs the browser tests of the areas it changes, or all of them for shared code; every release still runs all of them first, on three machines side by side (CI-24, CI-06).
- **Slow-computer tests at night** — once a night instead of twice per change (CI-12).

**Fixed**
- **The web app waits for the tests** — the web app and the installers are published only after every browser test passed (CI-04, KB-404).

DF-1764; SM-884; TC-CI-08, TC-CI-18.
