---
bump: patch
---
**Smaller first script: the release code loads with its pages** (NFR-08)
- The release register and matching (`releaseSource.ts`) and the DP release code (`dpReleases.ts`) no longer load with the first screen. They load when a Release Details page, Pulse Check or another page that counts releases is opened. The settings and query helpers the first screen needs moved to `releaseSettings.ts`, `releaseQuery.ts` and `fieldOf.ts`, and the old modules re-export them.
- Nothing changes in what the app shows or saves. The main script goes from 257.6 KB to 255.7 KB compressed, after the Tool Validations split in the previous change.
