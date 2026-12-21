---
bump: patch
---
**Fixed**
- **A removed export stays removed** (GIT-63) — a Windchill export removed with Remove this export… is no longer added back by the read from Git; importing it again brings it back (KB-359).
- **Large Windchill exports no longer freeze the app** (NFR-11) — the dates of an export are read with patterns compiled once, so a 40,000-row export is read in about 0.5 s instead of 1.7 s; the Import Windchill export page and Refresh no longer stop responding (KB-360).
