---
bump: minor
---
**Changed**
- **One KPI tile with the change built in** (UI-82) — `Metric` takes a `delta` (value, compared-with label, good direction up or down) and draws the one change format: the sign (+, − or ±0), the difference with its unit and percentage, green or red by the good direction (the plain text colour when neither way is good) and "against <label>" under the value. Pulse Check's Change tile and Team overview's tiles and cards (Elapsed months, projected vs plan, Unplanned capacity, Month on month Change, Projected hours, the Forecast and Overload headline tiles) now use it, with the same values; a static test fails on a new hand-built delta next to a tile.

TC-UI-66.
