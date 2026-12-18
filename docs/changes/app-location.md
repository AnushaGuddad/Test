---
bump: minor
---
**Added**
- **App address — when the app moves** — the Tool Owner sets the new web address and GitHub repository in Admin → Pages & reports → **App address** (the form starts with today's values). Every copy running elsewhere shows **"This app has moved to …"** with the link, and the desktop download links follow the repository (today: unchanged). Installed desktop apps take their updates from the new repository's fixed `desktop-latest` release only in a build made with the repository variable **`ALLOW_UPDATE_SOURCE_CHANGE=true`** and after each person accepts it in the desktop app's own dialog; the SHA-256 check stays (MOV-01…MOV-06).

DF-1588, SM-772, LIM-718; TC-MOV-01, TC-MOV-02, TC-MOV-03.
