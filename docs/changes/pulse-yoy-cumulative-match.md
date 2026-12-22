---
bump: minor
---
**Fixed**
- **Pulse Check: the cumulative chart adds up to the monthly chart** (QV-128, QV-111) — “Completed releases · {year} and {last year}, cumulative” is now the running total of “Completed releases per month”, month by month, so each line ends at the same Total as the monthly chart and the period table (before, it added up the Month tabs' counts: a release counted in two months counted twice and entered counts were added, so 2026 ended at 581 against a Total of 495, KB-367).
- **Traceability check** (DOC-10, DOC-11, KB-368) — an ID with four or more digits such as DF-1690 is read whole, no longer as its first three digits.

**Changed**
- **One chart style for every period** (QV-129, QV-101, QV-102, QV-112) — the Quarter, Half-year, PI and Date range views show the same two line charts as the Year view, the chosen period against the period compared with, month by position, with Compare with (Previous period or Same period last year) on the chart; the Month view keeps the Completed and Supported chart. A Date range under 28 days has no month-by-month chart and says why.

**Added**
- **Years / Periods: 2 · 3** (QV-130) — a third line for the period before the one compared with (the year before last, two quarters back, or the same quarter two years back), remembered for you.
- **Export of the charts and the period tables** (QV-131) — Export ▾ on each line chart saves the chart as an image (PNG, with its title and legend) or its Table view as Excel or CSV; the tables Releases · … and Work closed and opened · … have Export too. Same formats and permission as a table's Export; text cells are written safe against formulas.

DF-1670, DF-1677, DF-1690, DF-1691, DF-1692, SM-830, SM-842, SM-843, KB-367, KB-368, LIM-66, LIM-780; TC-QV-92, TC-QV-101, TC-QV-102, TC-QV-103, TC-QV-114, TC-QV-115, TC-QV-116, TC-QV-117, TC-DOC-03.
