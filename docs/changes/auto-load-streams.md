---
bump: minor
---
- **Stream mapping loads by itself** (GIT-60) — a newer Streams file in Git loads at start and while the app is open as the background job Load latest Release Details, without a pop-up or a click; the pop-up shows only when the load failed.
- **Windchill exports load by themselves** (GIT-61) — the Windchill exports and the added streams newer in Git load after start and after every check while the app is open; a failure is listed in Background jobs (KB-356).
- **Opening a stream page checks Git** (GIT-62) — opening a Release page, a Windchill export or Admin → Streams checks Git at once (at most once a minute).
- **The new version loads without a click** (UPD-10) — after a newer deploy the page shows "Loading the new version…" and loads it.
- **A copy of a built-in stream looks like it** (STR-26) — in the Stream mapping a copy of Digital Platform has no badge, Choose… for its Epics, Edit… and Remove… in ⋯, and Digital Platform's rule text.
- **A copy of Digital Platform counts like it** (STR-27) — its Release page shows Releases, Completed, Supported and What was counted (KB-357).
