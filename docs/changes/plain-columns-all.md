---
bump: minor
---
**Changed**
- **Tool Validations: no dropdowns by default; the calculated columns stay** — the master list's starting columns have no list of values: **Is Tool Validated** and **AI Tool?** are text columns (any text, typed in a text box, never marked "Not in list"), with the same ids so saved values match. The calculated **Validation Status**, **Upcoming PRR** and **Source** (and the hidden Status, Current Month Status and Added in) are back in the starting set, as before TVL-59. A list whose columns were saved keeps them (LIM-660) (TVL-61; TVL-44, TVL-48, TVL-49, TVL-59, TVL-60 amended).
- **Setup → Columns → Remove the value lists…** — shown while a column is a list of values: asks first, naming each list column, then makes every list column a text column for everyone in one save; every tool keeps its value, the aliases go (LIM-681), calculated columns are not changed (TVL-62).
- **Edit mapping… never offers a calculated column** — not even the Validation Status override: a calculated column always shows what the app works out. A value a source wrote into one before is ignored and leaves the file at the next save, as does a stored mapping of a calculated column; a status an owner typed in Edit still wins (TVL-63; TVL-47, TVL-48 amended).

DF-1523, DF-1524; TC-TVL-71…73 (TC-TVL-41, 43…46, 69, 70 amended); LIM-681 (LIM-660 amended).
