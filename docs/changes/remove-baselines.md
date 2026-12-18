---
bump: major
---
**Removed**
- **Baselines page** — at the product owner's request ("Clean up baselines.. Delete the page..") the Baselines page is gone: no menu entry under Data & governance, no Planning & Baselines tile on Home, nothing in the page search and no area or Edit baselines right in Role rights. A pin, page count or old link kept from an earlier version is left out without an error (NAV-63). An older `access.json` that lists the Baselines area or its right is still read; the keys are ignored (CON-159). The release baselines table, the estimation rules editor and the **Task plan check · this month** go with the page (BAS-01…BAS-11 retired). This is a major change because it removes a page and a right that people used.

**Note:** the estimation rules and release scopes stay in the planning data in Git (`setup/baseline-rules.json`, `setup/release-scopes.json`), read and written as before, so older app versions still show them until this version saves `access.json`, which writes it without the Baselines area and right (CON-159); nothing is deleted from Git (GIT-03, LIM-730). The synthetic sample no longer adds release scopes (SMP-04).

DF-1600 (DF-16 retired); SM-780; LIM-730 (OI-07 closed, OI-12 updated); TC-NAV-63, TC-CON-129 (TC-BAS-01…04 retired).
