---
bump: minor
---

- **One Epic picker** (UI-85, OI-22): every place that chooses an Epic now has the same searchable list with "#id title" —
  Epics to match, Bulk creation Epics, Monthly pack, Epic setup, New Feature, the teams' Epics and PI Review's Epic filter.
  Nothing stored changes; an Epic that is not on the loaded board stays chosen.
- **Rows drawn at most** (UI-86): Admin → Design defaults → Tables sets how many rows every table draws (built in 1,000) in
  place of six different limits (the Release pages' query tables: 500 at most, for speed). Search, filters and Export still use every row. A table whose column filters leave rows
  out now says "n of m rows".
- **Split screens** (CON-163): the UI standard has a section for the list-and-editor divider.
