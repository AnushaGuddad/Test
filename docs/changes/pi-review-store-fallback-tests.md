---
bump: patch
---
**Fixed**
- **PI reviews: the rules that read a Feature from Azure DevOps instead of the store are tested** — unit tests for a PI folder of more than 1,000 files, a file of the PI that cannot be read, and a PI folder that cannot be listed: each asserts the state the store reports and that the PI's Features are read from Azure DevOps. The behaviour is unchanged; test-only change (DSC-03, DSC-08; independent review finding M10-017).

TC-DSC-20, TC-DSC-21, TC-DSC-22.
