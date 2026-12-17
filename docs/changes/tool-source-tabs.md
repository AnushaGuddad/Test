---
bump: minor
---
**Changed**
- **Tool Validations: each other source is a tab of its own** — the tab **Tool List [Other Source]** and its row of source sub tabs are gone: every other source (another Azure DevOps query, a Windchill export, a manual list — e.g. Tool List [NPSS], Tool List [Windchill], ALM) is a **top tab named after it**, in the order the sources were added, after Validation Documents [TFS] (Tool List [TFS] with one query) and before the owners' tabs and Setup; each keeps its **Table** and **Source** sub tabs. A browser tab that remembered Tool List [Other Source] opens the source it had open (else the first source, else the Expiry list). A new source cannot take the name of another tab ("The page already has a tab named …"); the name "Tool List [Other Source]" is free again. No change to `tool-validations.json`, the merge or the rights (TVL-58; TVL-51 retired; TVL-14, TVL-52, TVL-54 amended).

DF-1440 (new), DF-1300, DF-1301, DF-1302, DF-1304, DF-1305, DF-1306 (dated notes); TC-TVL-68 (new, UAT, replaces TC-TVL-48); TC-TVL-09, TC-TVL-49, TC-TVL-51, TC-TVL-52, TC-TVL-53 amended.
