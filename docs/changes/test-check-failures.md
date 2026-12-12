---
bump: patch
---
**Tests**
- **The PI review check's failure paths are tested** — a commit Git refuses, a check record that cannot be read, is not used at the start or breaks before the commit, a person's file or the record past its limits, and a weekly check without a display name: each checks whether the check stopped, its result text, the writes made and that the progress is cleared (independent review M10-018; DSC-03, DSC-07, DSC-09, DSC-10). Test-only change; no code changed.

TC-DSC-23…TC-DSC-28.
