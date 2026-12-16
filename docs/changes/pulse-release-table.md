---
bump: minor
---
**Added**
- **Pulse Check → Counted releases** — one table with every release behind Pulse Check's Completed and Supported counts, all streams together, one row per release and kind, below the counts of the Releases and Current month releases tabs and of the Quarter / Half-year / Year view. The rows come from the same functions that count, so per stream they add up to the numbers on the page; a count an Admin entered for a month without data shows as rows marked “(entered by an Admin)”. Columns: Stream, Counted as, Release (with a link where the data has one), Release type, Date, Month, Source, Data from, State, ID, Documents, Details and Counted; Export (Excel / CSV, formulas neutralised), search, sort, Filter by column, Group by and Columns as in every table. Streams not counted stay listed, greyed. Nothing new is read from Azure DevOps or the on-premises servers (QV-75, QV-76).

LIM-617, LIM-618; OI-51.
