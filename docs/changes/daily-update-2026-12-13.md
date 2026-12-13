---
bump: patch
---
**Dependencies**
- postcss 8.5.34 → 8.5.35 (patch update within range).
- Not fixed: glob 7.2.3 (moderate, GHSA-c6wh-w8c3-cv3g), used only at build time by @electron/asar through electron-builder. The patched glob (14.0.6+) drops the callback API that @electron/asar 3.4.1 calls, so an override would break desktop packaging. It goes away when electron-builder moves to @electron/asar 4.
