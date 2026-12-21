---
bump: patch
---
**Dependencies**
- electron 44.13.2 → 44.13.3 (desktop app runtime, patch release within the 44 line).
- @hapi/hoek 11.0.7 → 11.0.8 (transitive, build tooling).
- `pnpm audit`: unchanged — one moderate advisory, GHSA-c6wh-w8c3-cv3g (glob 7.2.3, build-time only, through electron-builder → @electron/asar), still without a fix the asar package accepts (KB-16).
- Not updated (new majors): electron 45, TypeScript 7, @types/node 26; playwright stays at 1.56.1 to match the preinstalled browser.
