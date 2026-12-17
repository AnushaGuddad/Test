---
bump: minor
---
**Changed**
- **Stream names: Digital Platform, Clinical Platform, Interoperability** — the streams DP, CP and IOCC are shown under their full names everywhere the app shows a stream's name: the Release Details menu (sorted by the shown name, so the three entries moved), Home, the Release pages and their pop-ups, Pulse Check, the Dashboard, Admin → Streams, Role rights, the Monthly pack setup (the default line IOCC is named Interoperability), the PI Review Meeting (settings, HTML deck and .pptx; Content is shown there as Content / Model Releases) and the Insights' Stream column (STR-11, STR-14).
- **Nothing stored changes** — DP, CP and IOCC stay the keys: settings and files in Git, saved filter values and colour pins, pins, the Feature title prefix, connection, view and preset names, queries and path rules. No migration; an earlier app version reads the same setup (STR-12). A CSV export now shows the full names in a Stream column: a script that looks for "DP", "CP" or "IOCC" there must be adapted.
- **The new names claim nothing** — a connection, Other view or export named "Digital Platform …" is not taken as the stream's (name it "DP …"); a custom stream already saved under one of the three names keeps working, with a note to rename it; adding or renaming a custom stream to one of them is refused with the reason (STR-13).
- **Tool Validations: the built-in source is shown as "Tool List [TFS]"** — in the Sources column, Setup → Sources and its pop-ups, the PI Review Meeting's Tools per source and the Insights field Sources; `tool-validations.json` is not changed, a name stored differently is shown as stored (TVL-55).

LIM-600, LIM-601.
