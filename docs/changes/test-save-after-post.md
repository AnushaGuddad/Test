---
bump: patch
---
**Tests**
- **Saving a PI review to Git after its post is tested on its other paths** — the PI's folder that cannot be listed, a folder of more than 1,000 files (and exactly 1,000), the comment read back from Azure DevOps (stored with its author's display name and dates; a failed read back falls back to the text posted) and a text without the review heading: nothing is written where it must not be, and the job says why (independent review M10-006; DSC-03, DSC-05, DSC-06). Test-only change; no code changed.

TC-DSC-39…TC-DSC-42.
