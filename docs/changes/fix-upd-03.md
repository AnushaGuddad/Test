---
bump: patch
---
**Fixed**
- **TC-UPD-03 end-to-end test** — the scenario "a view whose code is gone after a newer deploy loads the new version by itself" no longer fails now and then in CI: its mock of the gone page code stays in place for the whole scenario instead of removing itself the moment it answered, which let Playwright switch its request interception off while the app was already reloading and hold the reload's page request unanswered. No change to the app (UPD-07, UPD-10).

TC-UPD-03.
