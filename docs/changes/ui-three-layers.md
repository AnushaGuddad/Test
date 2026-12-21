---
bump: patch
---
**Changed**
- UI standard: **at most three navigation layers** (UI-63) — menu group → page → tab, three as the most (one-view pages have no tabs; 7 tabs at most as a row, above 7 a left section index with a filter box, its sections open up to 20 items and collapsed above 20 except the current one; every tab findable in search, Ask the app and Home); a page's setup is its last tab; views of the same content (Data · Insights, Table · Source, Table · Chart) are a switch on the panel, not a tab row under a tab. `pnpm test` fails on a new nested tab row; Tool Validations' two are converted with the menu redesign.
