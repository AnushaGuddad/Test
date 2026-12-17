---
bump: patch
---
**Dependencies**
- Updated within the existing ranges: electron 44.12.2 → 44.13.0, vite 8.4.3 → 8.4.4 (rolldown 1.4.0 → 1.5.1), sax 1.6.1 → 1.6.2, yargs-parser 22.0.0 → 22.0.1.
- Not fixed upstream: glob 7.2.3 (GHSA-c6wh-w8c3-cv3g, moderate — an absolute `ignore` pattern is bypassed when the root path contains braces) is used only by the desktop installer tooling (electron-builder 26.18.0 → @electron/asar 3.4.1, rimraf 2.6.3); no patched 7.x exists and electron-builder's latest release still pins @electron/asar 3, so it stays until electron-builder moves to @electron/asar 4. Build-time only; not in the web app or the installed desktop app.
