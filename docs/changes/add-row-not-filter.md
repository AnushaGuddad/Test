---
bump: patch
---
**Fixed**
- **A table's actions are not filters** (UI-76, KB-367) — ＋ Add row on an On-Demand page (and Edit selected rows (n)… / Clear selection), ＋ New template on the User Story templates and My templates, and the bulk selection with Create Features (n) on Digital Platform's Source data and the Content / IOCC Releases tables now stand with the table's actions on the right, before Columns and Export, instead of on the filter line, so they no longer look like a filter or fold away with ▸ Filters. A disabled ＋ Add row says why next to it. `pnpm test` fails when a table's filter line gets a ＋ / Add button again.

TC-UI-60.
