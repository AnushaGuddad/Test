---
bump: minor
---
**Added**
- **Team Capacity by PI and Date range** (CAP-91) — Team members has the Release pages' control Show: Selected month / PI / Date range; Selected month (the top-bar month) stays the default and counts as before; remembered per person.
- **One count over a period** (CAP-92) — for a PI or a Date range every figure is the sum of the months of the period — whole months only: a month only partly in a Date range is left out, not pro-rated, and a range without a whole month counts nothing (LIM-781); utilization and the statuses are worked out from the sums.
- **The period said** (CAP-93) — the intro names the period, ⓘ of Team workload says how it is counted, and with a partial month the period bar names the months counted and the days left out.

**Fixed**
- **Use this connection as the Tool List… stays open until it is saved** (TVL-55) — the pop-up closed as soon as the confirmed list was shown, before the write to Git had finished, so Saving to Git… and a failed save's error were never shown in it; it now closes once the save is done (KB-362, TC-TVL-65).

DF-1671; LIM-781; TC-CAP-61, TC-CAP-62.
