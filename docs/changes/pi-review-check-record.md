---
bump: patch
---
**Fixed**
- **PI reviews: a review that could not be stored is tried again** — the check no longer records a Feature as checked when its review could not be written to Git storage (the file not used or full), so the next check reads it again; the reason is named once (DSC-09; KB-280).

TC-DSC-18.
