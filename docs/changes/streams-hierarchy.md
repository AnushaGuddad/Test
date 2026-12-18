---
bump: minor
---
**Changed**
- **Stream mapping as a hierarchy** — Admin → Streams → Stream mapping shows every stream as a row with its sources under it, each with its role: Digital Platform (Stream query, Release register (Pedestal), Approved documents (DHFI)), Clinical Platform (Release tree, Names), Content / Model Releases (Stream query, Model releases (Windchill)), Tool Validations (Tool List, Validation Documents), Service Platform and IEN (Capabilities) (Windchill export); ▾ / ▸ folds a stream's sources (STR-16).
- **＋ Add stream… on the Stream mapping** — always shown, also when one stream's mapping is open; disabled with the reason without the right. Added streams are rows of the Stream mapping marked "Added by the Tool Owner", with Edit and Remove; the separate Custom streams panel and the word "custom" are gone. custom-streams.json is unchanged (STR-17, STR-01 retired). An added stream reads one source (STR-20, LIM-735).
- **Epics picker** — Epics to match Features in, in Add / Edit stream, is a list of the known Epics (fetched Time Writing data and the Epic setup) with search, plus Other Epic IDs; an Epic chosen before that is not known is kept (STR-18).
- **ECP is shown as IEN (Capabilities)** — in the menu, export names, Pulse Check, the PI Review Meeting, the Insights and Admin → Streams; "ECP" stays the key and the name its exports are matched by. The Stream column of CSV exports now holds "IEN (Capabilities)" (STR-19).

DF-1611, DF-1612, DF-1613; LIM-735; TC-STR-18, TC-STR-19, TC-STR-20, TC-STR-21.
