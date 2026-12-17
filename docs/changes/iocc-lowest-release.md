---
bump: patch
---
**Fixed**
- **Interoperability from a release tree: the lowest Release item is the release** — a big Release item holding other Release items (and hundreds of documents) was listed and counted as a release; now only a Release item with no Release below it is a release, so the Release page, Supported / Completed, "n of m", Pulse Check, the dashboard data sources, the Monthly pack and the PI Review Meeting count only the lowest Releases. Documents directly under a Release that holds other Releases are not counted and are named in the data issues. Clinical Platform is unchanged (KB-345, QV-100, QV-90).

DF-1537; KB-345, LIM-680; TC-QV-85.
