---
bump: patch
---

**Dependencies**

- Updated within the current ranges: `vite` 8.4.2 → 8.4.3, `oxlint` 1.97.0 → 1.98.0, `@types/react` 19.3.3 → 19.3.4.
- Security: added `pnpm` overrides for `semver` 5, 6 and 7 (build-time packages of `electron-builder`) to the patched versions 5.7.3, 6.3.2 and 7.8.6 (GHSA-rfgr-cjwv-66j6, moderate, regular-expression denial of service).
- Still open and not fixable by an override: `glob` 7 through `@electron/asar` (moderate, build time only).
