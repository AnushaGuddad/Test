---
bump: minor
---
**Added**
- **IEN Pulse Check source** (STR-32) — Admin → Streams → Stream mapping → IEN (Capabilities) · Pulse Check source → Edit… (Tool Owner): count IEN on Pulse Check from its Windchill exports (default, unchanged), from Epics, or from Epics and Windchill; the Epics are chosen with the Epic picker and saved to Git with the shared setup.
- **IEN from Epics: each Feature is one release** (STR-33) — each Feature under a chosen Epic, also under its child Epics at any depth, counts as one Completed release in the month of its Closed Date; Supported: —.
- **IEN counts the same everywhere on Pulse Check** (STR-34) — the Month tabs, the period table and tiles, Counted releases (one row per Feature with its ID, link, Closed Date and Epic), the charts and Download (Excel) count the same Features; IEN's Release page keeps its Windchill exports.
- **Epics and Windchill: the same release counts once** (STR-35) — a Feature whose title starts with the project number of a Windchill release counts once, as that release.
- **Pulse Check says where IEN counts from** (STR-36) — ⓘ of the period table, Counted releases and Windchill exports, and IEN's quadrant.
- **IEN the same on My dashboard, in the Monthly pack and in PI Review** (STR-37) — IEN's source setting also drives My dashboard's release sources, the Monthly pack (a line on ECP) and PI Review (the Meeting's Releases slides, PI Review → Summary's release sources), with the same number as Pulse Check.

DF-1673, DF-1674, SM-832, LIM-783, LIM-784; TC-STR-32…TC-STR-39.
