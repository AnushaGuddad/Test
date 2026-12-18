---
bump: minor
---
**Changed**
- **Group by on every table** — every table now offers **Group by** in its filter row, after **Reset filters** (or in a row of its own beside the table's buttons when it has no filters), and it folds with the row. It lists the columns whose values repeat — not IDs, keys or figures — and shows nothing when there is none. Filter by column stays only where it was; tables that had Group by keep exactly what they had; views saved before load as before. Matrices, tables with their own groups or totals, key-value lists and tables in pop-ups have none (UI-61; UI-25, UI-37 changed).

DF-1591, LIM-720; TC-UI-56, TC-UI-57.
