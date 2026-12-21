---
bump: minor
---
**Changed**
- **Pulse Check download matches the counts** (QV-105) — the release rows are one sheet per period, Releases {period} and Releases {period compared with}, each with exactly the rows behind that period's counts; the streams not counted come last under a Not counted line.

**Added**
- **Pulse Check workbook: Summary from the data, with charts** (QV-108) — every count of the Summary is an Excel formula over the rows of the file, so deleting or changing a row changes it; In the app shows Pulse Check's numbers beside them and Matches says whether they agree; a line chart shows the Completed releases per month of both periods. Data stays text, never formulas (CON-69). LIM-773.

DF-1663, DF-1666, SM-823, SM-826; TC-QV-95, TC-QV-98.
