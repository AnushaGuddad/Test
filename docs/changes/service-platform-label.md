---
bump: patch
---
**Changed**
- **Stream name: Service Platform** — the stream S&S IT is shown as **Service Platform** everywhere the app shows a stream's name: the Release Details menu and Home, its export page (title, ⋯, ⚙, import and Background jobs), Pulse Check (Supported summary, Windchill exports, Counted releases, Year chart, Streams not counted and its note), Content / Model Releases' texts about the export, Admin → Streams (the custom-stream rule "Like Service Platform — Windchill path"), the Monthly pack, the PI Review Meeting (HTML deck and .pptx) and the Insights' Stream column. The note "Not counted (Streams filter): …" now names every stream by its shown name (STR-15).
- **Nothing stored changes** — "S&S IT" stays the key: the Windchill export is still imported and matched under the name "S&S IT" (or starting with it), and settings and files in Git, the Monthly pack line Serviceability, Streams not counted, pins and the PI Review Meeting's streams keep it. No migration. An export named "Service Platform …" is not the stream's, and adding or renaming a custom stream to "Service Platform" is refused. A CSV export now shows "Service Platform" in a Stream column; files made before keep "S&S IT" (STR-15, LIM-683).

DF-1527, SM-744, LIM-683; TC-STR-17, TC-STR-16.
