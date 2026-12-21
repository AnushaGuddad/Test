---
bump: patch
---
**Fixed**
- **TC-GIT-61 no longer waits 5 minutes** (KB-372, GIT-62, GIT-63) — the end-to-end test of a removed Windchill export moves the browser's clock on a minute before opening Admin → Streams, so that page's own Git check runs at once instead of the 5-minute watch; it runs in about 12 s and no longer times out in CI. The app is unchanged.

TC-GIT-61.
