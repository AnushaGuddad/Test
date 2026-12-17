---
bump: minor
---
**Added**
- **Broadcasts** — an Admin or the Tool Owner adds a notice for the team in Admin → Pages & reports → Broadcasts: a plain-text message (up to 300 characters), Info or Warning, a start date (today) and a number of days (7 by default, 1 to 30), and an audience (everyone, or some roles). It is saved to Git (`broadcasts.json`) with who added it and when, and everyone in the audience sees it at the top of every page from its start day — newest first, at most three and ＋n more — until its last day, when it goes by itself. Each person can Dismiss it for themselves; End now and Remove stop it earlier, each asking first. A new right, “Broadcasts: add, end and remove notices shown to the team” (permissions 16), is given to Tool Owner and Admin, also in an older roles file. The message is shown as text only; people see a new broadcast when they next open the app or load from Git (BRD-01…BRD-12, UC-57, UR-54, SR-61; LIM-705).

DF-1560…DF-1563, SM-760, SM-761 (R-04, R-13, R-16); TC-BRD-01…TC-BRD-09.
