---
bump: minor
---
**Added**
- **XLOOKUP and VLOOKUP in On-Demand pages** — a Formula column of an On-Demand page can take a value from another On-Demand page, for example `=XLOOKUP([Product], "Resource Mapping", "Platform", "QE", "")`. The value also shows in Export and in the published page; the page file keeps only the formula (OND-201).

DF-1774, SM-622, LIM-807; TC-OND-201.
