---
bump: patch
---
**Fixed**
- **A Feature title with many emoji no longer makes a PI review file unusable** — titles (300), review texts (20,000) and form-setup field names (100) are cut the way the strict read counts them (UTF-16 units), never inside an emoji, and the check reads each person's file back strictly before its commit: a file the read would refuse is not written, and its Features are named in the result and checked again next time (KB-288, independent review M10-034; DSC-02, DSC-03, DSC-09).

TC-DSC-45.
