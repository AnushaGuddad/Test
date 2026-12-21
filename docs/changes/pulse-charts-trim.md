---
bump: minor
---
**Changed**
- **Pulse Check charts by period** (QV-112) — the Year view shows only the two year-over-year line charts, “Completed releases per month · {year} vs {last year}” and “Completed releases · {year} and {last year}, cumulative” (QV-110, QV-111), right after the period table; the Month (Releases tab), Quarter, Half-year, PI and Date range views keep the period-over-period chart “Completed and Supported · {period} vs {period compared with}” (QV-101, QV-102). The tiles, the tables, Counted releases and Download (Excel) are unchanged.

**Removed**
- **Pulse Check → Year: the per-stream cumulative chart and the Year's period-over-period chart** (QV-112, QV-101; QV-68 and QV-69 retired) — the panels “Completed releases · {year}, cumulative” (with its Per stream / All streams / Month sum switches; a saved `pulse-cumulative` view is no longer read) and “Completed and Supported · {year} vs {last year}” are no longer shown in the Year view (product owner, 21 Dec 2026: "just the YoY or Period over period is more than enough").

DF-268 (retired), DF-1677, DF-1670, SM-150, LIM-66; TC-QV-49 (retired), TC-QV-101, TC-QV-102, TC-QV-103.
