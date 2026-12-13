---
bump: patch
---
**Changed**
- **Tests only: the low-severity gaps of the M10 review** — new unit tests for the PI review store (entryFromComment's refusals and the form setup, the strict reads of a person's file and `checked.json`, the limits of the record merge and `mergeStoreText`'s dispatch of `checked.json`, the exact texts of the check's result, the request de-duplication and scope guards of the reads, and the `usePiReviewStore` hook's problems; DSC-02, DSC-03, DSC-04, DSC-07, DSC-08, DSC-09), for the shared records (a merge over an unreadable base, an id drawn again, a Feature or Epic without a usable ID, the list while it is read, the failure text and time stamp of a save; REC-02, RSK-02, RSK-06, RSK-07, RFE-02) and for their fields (the built-in Features, Tool and Benefit removed, a merge with one side without a setup, a move meeting an added field, changedAt without changedBy; RCF-07, RCF-09, RCF-10). M10-043 to M10-049. No change to the app.

TC-DSC-46…TC-DSC-50, TC-REC-18, TC-RCF-22.
