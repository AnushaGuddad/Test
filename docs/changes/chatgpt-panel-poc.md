---
bump: minor
---
**Added**
- **ChatGPT panel in the desktop app (POC)** — a **ChatGPT** button in the top bar of the desktop app opens https://chatgpt.com/ in a panel window on the right of the app window, where you sign in with your own account; press it again to close it (DSK-12). The panel is kept apart from the app: its own session, no preload or IPC, sandboxed, only the ChatGPT / OpenAI hosts and their sign-in pages, other links in the system browser, downloads and permissions refused (DSK-13, DSK-14). The repository variable `ALLOW_CHATGPT_PANEL` = `false` turns it off for a build; it is on by default (DSK-15). The web app has no ChatGPT button. Google sign-in may refuse the embedded panel: use email and password or Microsoft (LIM-770, LIM-771).

DF-1660, R-80, SM-810; TC-DSK-04, TC-DSK-05, TC-DSK-06.
