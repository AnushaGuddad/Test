---
bump: minor
---
**Changed**
- **Added streams on the Stream mapping** — an added or duplicated stream's row looks exactly like a built-in stream's row: no "Added by the Tool Owner" mark, no "Duplicate of …" text and no extra line with the rule, Feature matching and earlier names. **Edit…** and **Remove…** moved into the row's ⋯ menu, next to **Duplicate stream…**, with the same rights and the same reason when they are off. The last column of the table is now headed **Actions** (STR-17, STR-07, STR-21, LIM-739).
- **Epics of an added stream** — the **Epics to match** cell of an added stream has **Choose…** (**View** without the right), as the built-in streams have. The pop-up collects the ticks and writes `custom-streams.json` in Git once, when you press **Save Epics to Git**; **Cancel** discards them. It holds up to 100 Epics and shows the same Epics as the stream's **Edit**. A stream whose rule never matches in Epics keeps "—" (STR-26, STR-27, SET-29, STR-25).

DF-1641, DF-1642, SM-817; TC-STR-26, TC-STR-27, TC-STR-28, TC-STR-29; LIM-739, KB-356, OI-53.
