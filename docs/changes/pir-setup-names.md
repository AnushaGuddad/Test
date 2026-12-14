---
bump: minor
---
**Changed**
- **PI Review setup: Dates and reminders** — the tab Review start is now **Dates and reminders** (its links still open it) with the panels **PI Review start date (locked)**, **Team reminder — complete your reviews** (its summary names both ends: from N days before the PI ends, until the day before the PI Review meeting), **PI Review meeting dates** and the new read-only **Completion reminder — Scrum Master, Admin, Tool Owner**, which states the fixed rules of the completion pop-up (SET-42, PIR-217, PIR-218, PIR-252).
- **The PI Review start date is locked** — shown read-only with "Locked"; nobody has Edit start date… any more; the saved date (21 Sep 2026 by default) is still used (PIR-33, PIR-29, PIR-251; LIM-573).
- **Alternating section highlight on Admin pages** — every second panel of an Admin page or tab with two or more panels has a light tint, in light and dark mode — not on My settings or Look & feel (UI-42; UI-STANDARDS §2, §11). Test cases: TC-SET-42, TC-PIR-347, TC-PIR-348, TC-UI-38 (new); TC-SET-13, TC-SET-27, TC-PIR-34, TC-PIR-298, TC-PIR-306 (changed). DFMEA and security rows: see the PR.
