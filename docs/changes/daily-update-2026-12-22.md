---
bump: patch
---
**Dependencies**
- Daily package update (22 and 23 December): Vite 8.4.4 → 8.4.5, @vitejs/plugin-react 6.3.1 → 6.4.0, oxlint 1.98.0 → 1.99.0 (build and lint tools, development only), axios 1.22.0 → 1.23.0 (through wait-on, development only). tar 8.2.0 is held back by pnpm's release-age policy.
- `pnpm audit` on 22 December reported one high advisory, GHSA-rwwr-mcmf-whxp, in `plist` 3.1.0, which electron-builder uses at build time. An override to plist 5 was added for it. By 23 December the registry audit (pnpm and npm) no longer reported the advisory for plist 3.1.0, so the override was removed again and plist stays 3.1.0. `pnpm audit`: no known vulnerabilities.
- Overrides no longer needed and removed: `cross-spawn@7`, `minimatch@11`, `semver@5`, `semver@6` (the audit stays clean without them). `minimatch@9`, `minimatch@10`, `tar@7` and `semver@7` are still needed.
- Majors not taken: Electron 45, TypeScript 7, @types/node 26. Playwright stays at 1.56.1.
- `actions/upload-pages-artifact` 5.0.0 → 5.0.1 (CI only).
