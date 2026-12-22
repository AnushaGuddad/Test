---
bump: patch
---
**Dependencies**
- Daily package update: no in-range package updates were due (oxlint 1.99.0, Vite 8.4.5 and minimatch 11.0.21 are less than a day old and held back by pnpm's release-age policy).
- **Security:** `plist` 3.1.0 → 5.2.2 (build time only, through electron-builder's macOS signing and packaging) with its parser `@xmldom/xmldom` 0.8.15 → 0.9.12 (`base64-js` is no longer needed), fixes the high advisory GHSA-rwwr-mcmf-whxp (uncontrolled recursion in the binary property-list parser), through a new `plist@3` override in `pnpm-workspace.yaml`. `pnpm audit`: 1 high before, no known vulnerabilities after.
- Overrides no longer needed and removed: `cross-spawn@7`, `minimatch@11`, `semver@5`, `semver@6` (the audit stays clean without them); `minimatch@9`, `minimatch@10`, `tar@7` and `semver@7` are still needed.
- Majors not taken: Electron 45, TypeScript 7, @types/node 26; Playwright stays at 1.56.1.
