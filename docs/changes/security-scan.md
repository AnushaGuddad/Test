---
bump: patch
---
**Security**
- The KPI tracker reads only SharePoint Online links. A link stored in the shared Git data can no longer make the desktop app offer your Windows sign-in to another host (KPT-02).
- The desktop app denies camera, location, notifications and other browser permissions it does not use (DSK-17).
- CSV exports also make a formula inside a value harmless when the spreadsheet separates on semicolons or tabs (CON-69).
- A saved meeting changed in Git can no longer redirect the tab, and a backup with a script link is refused (PIR-47, STO-07).
- Very long texts and long chains of formula columns no longer freeze a page (NFR-13).
- Without the right Export tables, Download Excel template gives only the empty template (OND-103).
