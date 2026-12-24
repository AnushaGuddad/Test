---
bump: minor
---
**Added**
- **XLOOKUP and VLOOKUP in Formula columns** — in the Source data and Releases tables a formula can take a value from an On-Demand page, for example `=XLOOKUP([PsName], "Resource Mapping", "Platform", "Possible QE", "")` or `=VLOOKUP([PsName], "Resource Mapping", 2, FALSE)`. The preview shows the result and an unknown page or column is named (QFC-19).

DF-1774, SM-622, LIM-807; TC-QFC-17.
