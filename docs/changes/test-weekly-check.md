---
bump: patch
---
**Tests**
- **The weekly check of the PI reviews at app start is tested** — started when due (no check record, 7 or 8 days) with its new lastCheck written; not started when not due, with sample data, in View as, without the PAT or Git storage, with a read-only token or while a check runs; one commit of the check record only when nothing changed; and end to end, with the last check 8 days ago, opening the app stores a review written in Azure DevOps and shows the result in Background jobs (independent review M10-005; DSC-10, DSC-09, DSC-07, DSC-06). Test-only change; no code changed.

TC-DSC-34…TC-DSC-37.
