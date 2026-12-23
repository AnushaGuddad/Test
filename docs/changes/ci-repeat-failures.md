---
bump: patch
---
**Fixed**
- **Menu groups & pages** (PGB-44, PGB-45) — every ↑ or ↓ counts, also when clicked before the save of the click before has finished (KB-390).

**Changed (development)**
- **Row counts** (CI-11) — the release commit writes the counts of the DFMEA and Known issues; pull requests no longer edit or fail on them (KB-391).
- **End-to-end tests** (CI-06, CI-12) — TC-TVL-07 waits for the save (KB-392); TC-TVL-65 and TC-PGB-34 hold it to catch the fault every time; the set-up of TC-QFC-UAT and TC-SET-11 is hardened (KB-393, open).
