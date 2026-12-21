---
bump: patch
---
**Changed**
- UI standard: **at most three navigation layers** (UI-63) — menu group → page → tab; a page's setup is its last tab; views of the same content (Data · Insights, Table · Source, Table · Chart) are a switch on the panel, not a tab row under a tab. `pnpm test` fails on a new nested tab row; Tool Validations' two are converted with the menu redesign.
