---
bump: patch
---
**Dependencies**
- Updated within the existing ranges: electron 44.13.0 → 44.13.2, sax 1.6.2 → 1.8.1.
- Still not fixed upstream: glob 7.2.3 (GHSA-c6wh-w8c3-cv3g, moderate), used only by the desktop installer tooling (electron-builder 26.18.0 → @electron/asar 3.4.1, rimraf 2.6.3); electron-builder's latest release still pins @electron/asar 3. Build-time only; not in the web app or the installed desktop app.
