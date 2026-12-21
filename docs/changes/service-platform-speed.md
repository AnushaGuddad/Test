---
bump: patch
---
**Fixed**
- **Faster Digital Platform pages** — a copy of Digital Platform no longer re-renders without end (the freeze that kept the menu from switching pages), and Digital Platform and every stream read like it keep their board match (NFR-12): coming back to the page or switching to another page and back no longer searches the board again. Saving other data no longer copies the board, the fetched views and the Windchill exports. The first opening after new data still takes a few seconds with a large board (KB-361, LIM-785).

TC-PERF-04.
