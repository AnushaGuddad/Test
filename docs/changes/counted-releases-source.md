---
bump: minor
---
**Added**
- **Pulse Check · Counted releases as a data source** — My dashboard's blocks and PI Review's Insights can read the rows of Pulse Check's Counted releases table, month by month over the period: Stream, Counted as, Release, Release type, Month, Date, Source, Data from, State, ID, Documents, Details, Counted (your own Streams not counted; the rows stay), Entered by an Admin and Release key. The rows are those of the Month tab's table, not counted again; a Count for one month is the month's Completed and Supported numbers. A quarter is the sum of its months: a release counted in two months has two rows — a Distinct count of Release key counts it once (LIM-660). Same rights as the other release sources; nothing new is read or written (QV-77; MYD-22 and PIS-01 changed).

DF-1460, SM-720 (re-assessed); LIM-660; TC-QV-60, TC-QV-61.
