---
bump: patch
---
**Fixed**
- **Interoperability from a release tree: Completed again by the Release Notes or Verification Report** — since the release-tree rule a release was Completed only when every work item under it was QA/QE-signed, so Interoperability showed 0 Completed (KB-343). A release is now Completed when its Release Notes or Verification Report (by its Title, as the title rule, else its Type field) has a QA/QE signature, the first of those deciding the month (also by Date range and a PI's dates); only Documents, Artifacts and Artifact Reviews count as documents (Tasks, Bugs and other types are ignored for Supported, "n of m" and the unsigned list); each release carries its Type of Release from the Area Path — the Releases table's Release type column, Pulse Check's Counted releases and the release's name (QV-98; changed QV-90, QV-92, QV-93, QV-96).

DF-1520, DF-1521, DF-1525, DF-1533; LIM-680; TC-QV-75, TC-QV-79, TC-QV-81, TC-QV-83 (TC-QV-76 retired).
