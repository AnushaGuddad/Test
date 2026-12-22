---
bump: patch
---
**Fixed**
- **TC-GIT-61 waits for what each step needs** (KB-374, GIT-62, GIT-63) — the end-to-end test of a removed Windchill export no longer waits for an idle network, which could time out after the restart on a busy machine and did not wait for the check at all after Admin → Streams. It now waits for the background job that names a second export as loaded, and after the restart for the read of that export. It also checks that the removed export is not read at start. The app is unchanged.

TC-GIT-61.
