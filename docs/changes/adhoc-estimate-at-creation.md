---
bump: minor
---
**Changed**
- **An ad-hoc Task gets its Original Estimate when it is created** — a month Time Writing Task created after its month's planning lock is still tagged `ad-hoc`, and is now created with an Original Estimate: the hours typed for the month, else the Epic setup's default, on every path that creates a month Task (New Feature and Complete children, ＋ Time Writing Task, Time Writing's rows to add and Add a new activity, DP / IOCC / Content bulk creation). The estimate and any typed Completed Work go in the create request itself (web app and desktop app) and are read back; afterwards the estimate is locked like every Task's in that month, and a Task made before the lock keeps its locked estimate. Ad-hoc estimates count in the month's planned hours. Planned Tasks and the actuals lock are unchanged (MON-26; changes MON-20, MON-25, BKL-28, BKL-32, BKL-34, BKL-56, DPF-16, ACT-03, ACT-04).

**Added**
- **Ad-hoc plan and actual, with their share** — Team Capacity shows the tiles Ad-hoc plan (h) and Ad-hoc actual (h) next to Planned work and Actual work and four Team workload columns (per member, group subtotals, Total row and CSV export) (CAP-86); My dashboard's My hours shows Overrun on its own and the ad-hoc planned and recorded hours with their share, also per month of its table (MYD-32); Time Writing marks ad-hoc Tasks — also a row to add after the lock, before Save — and shows the ad-hoc totals of the saved hours under Your activities (ACT-53). A share is "—" when its total is 0 h, and every ad-hoc figure is "—" for a month of Historical hours. The figures use one new colour token, `--adhoc`.

DF-1090…DF-1093 (new); DF-08, DF-35, DF-37, DF-119, DF-372, DF-832, DF-1072 revisited; SM-640 (new), SM-06, SM-39, SM-621; TC-MON-12, TC-MON-13, TC-CAP-57, TC-MYD-17, TC-ACT-47.
