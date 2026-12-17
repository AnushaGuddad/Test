---
bump: patch
---
**Fixed**
- **CI: the End-to-end jobs no longer stop before the tests** — the runner's Microsoft package repository answered 403, so installing Chromium failed on every pull request; both End-to-end jobs now drop that apt source first (KB-342, CI-12).
