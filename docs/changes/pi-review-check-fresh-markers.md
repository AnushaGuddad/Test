---
bump: patch
---
**Fixed**
- **The PI review check compares against the store as it is in Git** — the check reads every PI folder fresh, so a review stored by someone else since the page read the folder gets its removal marker when its comment is gone from Azure DevOps; and while a PI folder cannot be read, holds more than 1,000 files or has a file that is not used, the Features it compares are not recorded as checked: the result names them ("not recorded as checked: …") and the next check tries them again (KB-287, independent review M10-033; DSC-09).

TC-DSC-44.
