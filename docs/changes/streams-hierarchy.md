---
bump: minor
---
**Changed**
- **Stream mapping as a hierarchy** — Admin → Streams → Stream mapping shows every stream as a row with its sources under it, each with its role: Digital Platform (Stream query: its Release query), Clinical Platform (Release tree, Names), Content / Model Releases (Stream query, Model releases (Windchill)), Tool Validations (Tool List, Validation Documents), Service Platform and IEN (Capabilities) (Windchill export); ▾ / ▸ folds a stream's sources (STR-16).
- **＋ Add stream… on the Stream mapping** — always shown, also when one stream's mapping is open; disabled with the reason without the right. Added streams are rows of the Stream mapping marked "Added by the Tool Owner", with Edit and Remove; the separate Custom streams panel and the word "custom" are gone. custom-streams.json is unchanged (STR-17, STR-01 retired). An added stream reads one source (STR-20, LIM-735).
- **Epics picker** — Epics to match Features in, in Add / Edit stream, is a list of the known Epics (fetched Time Writing data and the Epic setup) with search, plus Other Epic IDs; an Epic chosen before that is not known is kept (STR-18).
- **ECP is shown as IEN (Capabilities)** — in the menu, export names, Pulse Check, the PI Review Meeting, the Insights and Admin → Streams; "ECP" stays the key and the name its exports are matched by. The Stream column of CSV exports now holds "IEN (Capabilities)" (STR-19).

**Added**
- **Duplicate stream…** — ⋯ on a stream's row (Tool Owner): a copy with the stream's rule, Feature matching and Epics, its own connection with the same server, project and query, and the Formula columns of its tables. A copy of Digital Platform counts as Digital Platform (its Release query by the milestone dates). The pop-up warns that both streams count the same releases until the copy's sources change. Clinical Platform cannot be duplicated. Update every computer first: an older version reads a copy of Digital Platform as "Like DP" (STR-21…STR-23, LIM-736, LIM-737).

**Removed**
- **The retired data sets Pedestal and DHFI** — their Stream mapping rows, presets, Get started count, reserved names and `dpReleases.ts`. Digital Platform counts from its Release query as before (QV-22, QV-24…QV-26). A saved connection named after one stays, as an ordinary connection under Other views (STR-24).

DF-1611…DF-1616; SM-815; LIM-735, LIM-736, LIM-737; TC-STR-18…TC-STR-24.
