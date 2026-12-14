---
bump: minor
---
**Added**
- **Date functions in Formula columns** — a formula of an On-Demand table can add months to a date:
  `=EDATE([Validation date], [Frequency (months)])` gives the next validation date. Also `EOMONTH(date, months)`,
  `YEAR`, `MONTH`, `DAY`, `DATE(year, month, day)` and `DATEDIF(start, end, "M" / "Y" / "D")`, as in Excel; a month-end
  stays in the month (31 Jan + 1 month is 28 Feb), an impossible date or a wrong kind of value is refused with the
  reason, and an empty input shows "—" (OND-152; OND-146 changed: `[Date] + n` still adds days). An older app version
  does not know the functions and refuses such a formula (LIM-555). Tests TC-OND-156…158; DFMEA and security rows: see the PR.
