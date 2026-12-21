---
bump: minor
---
**Added**
- **Several sources under one stream** (STR-42) — Admin → Streams → Stream mapping → ⋯ → Further sources… adds Azure DevOps connections, Windchill exports and manual uploads to an Azure DevOps stream; each source keeps its own release rule and shows Found / Not found on its row.
- **Counts added up** (STR-43) — a stream's Completed and Supported counts are the sum over its sources on Pulse Check, in Download (Excel), the Monthly pack, My dashboard and PI Review.
- **A release counts once** (STR-44) — a release found in two sources of a stream (the same name and version) is counted once.
- **Manual uploads and Source type** (STR-45) — a CSV file imported through Import Windchill export can be a source; Download (Excel) has a Source type column (Azure DevOps, Windchill, Manual upload).
- **Shared sources named** (STR-46) — a source another stream also reads says so.

LIM-795, LIM-796, LIM-797; DF-1686, DF-1687, SM-845; TC-STR-42…TC-STR-46.
