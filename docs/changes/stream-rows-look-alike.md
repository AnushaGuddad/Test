---
bump: minor
---
**Changed**
- **Added streams on the Stream mapping** — an added or duplicated stream's row looks exactly like a built-in stream's row: no "Added by the Tool Owner" mark, no "Duplicate of …" text and no extra line with the rule, Feature matching and earlier names. **Edit…** and **Remove…** moved into the row's ⋯ menu, next to **Duplicate stream…**, with the same rights and the same reason when they are off. The last column of the table is now headed **Actions** (STR-17, STR-26, STR-07, STR-21, LIM-772).
- **Epics of an added stream** — the **Epics to match** cell of an added stream has **Choose…** (**View** without the right), as the built-in streams have. The pop-up collects the ticks and writes `custom-streams.json` in Git once, when you press **Save Epics to Git**; **Cancel** discards them. It holds up to 100 Epics and shows the same Epics as the stream's **Edit**. A stream whose rule never matches in Epics keeps "—" (STR-29, STR-30, SET-29, STR-25).

DF-1661, DF-1662, SM-821; TC-STR-26, TC-STR-29, TC-STR-30, TC-STR-31; LIM-772, KB-358, OI-53.
