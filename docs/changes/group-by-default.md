---
bump: minor
---
**Changed**
- **Group by on every table** — Every table now has **Group by** in its filter row. It comes after **Reset filters**. A table without filters gets a small row of its own. Group by folds with the row. It lists the columns whose values repeat, not IDs, keys or figures. Filter by column stays only where it was. Tables that had Group by keep what they had. Views saved before still load. Matrices, tables in pop-ups and tables with their own groups have no Group by (UI-61; UI-25, UI-37 changed).
- **Group by ignores case** — "Alex Example" and "ALEX EXAMPLE" now form one group. The group shows the spelling most of its rows use and counts every row. The cells keep their spelling. A Filter by column pick list shows each value once (UI-62).

DF-1591, LIM-720; TC-UI-56, TC-UI-57, TC-UI-58.
