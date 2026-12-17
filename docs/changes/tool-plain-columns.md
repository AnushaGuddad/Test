---
bump: minor
---
**Changed**
- **Tool Validations: no calculated column by default** — the master list's starting columns have no calculated column: **Validation Status** is a list of values (Overdue, Due soon, Later, New validation), **Upcoming PRR** a date and **Source** a text; Status, Current Month Status and Added in are no longer in the starting set (they can still be added as calculated). **Setup → Columns → Edit…** now changes a column's type (text, list, date, number or calculated with its value) for the Tool Owner and the co-owners, except the columns that show a tool's own field; values the new type cannot hold are cleared in the same save after a confirmation. Validation Status and Source can be removed; Upcoming PRR stays. The Expiry list, the due dates, New validation, the Insights fields and the PI Review Tools slide are worked out from the tools' data as before. A list that stores its columns keeps them exactly (LIM-660) (TVL-59; TVL-44, TVL-45, TVL-47, TVL-48 amended).

DF-1450, DF-1272, DF-1275; TC-TVL-69, TC-TVL-41…45.
