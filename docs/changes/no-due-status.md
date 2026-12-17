---
bump: minor
---
**Changed**
- **Tool Validations: the status of a tool with no due date** — the product owner's rule (17 Dec 2026) replaces the assumed New validation (OI-28 closed): a tool with no Last Validation Date and no due date is **Validation In-Progress** when it comes from the Tool List [TFS] source (also when it is no longer in the query, and when it is in another source too), and **Need Info** when it comes from other sources only or was added by hand. This applies to a calculated Validation Status column (a value from a source or typed by an owner still wins) and to the Insights field **Status** of the Tool Validations master and expiry lists — a dashboard filter saved on "No due date" for that field no longer matches. The **Expiry list** keeps **No due date** as its grouping (tile, filter, Status column, Export) and shows the status beside it; the PI Review Tools slide keeps its No due date tile and slice. The Validation Status list of the starting columns and the statuses offered in Edit are now Overdue, Due soon, Later, Validation In-Progress and Need Info; a "New validation" saved before is still shown as it is, not marked Not in list (TVL-60; TVL-48, TVL-18, TVL-59 amended; LIM-662).

DF-1275; TC-TVL-70, TC-TVL-45, TC-TVL-69.
