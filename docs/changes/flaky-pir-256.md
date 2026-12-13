---
bump: patch
---
**Fixed**
- **A unit test no longer fails at random on a busy machine** — the template-scan speed test checks that the time grows linearly instead of a fixed 5-second limit (PIR-111, KB-293; test only).

TC-PIR-256.
