---
bump: minor
---
**Added**
- **Service Platform [Pedestal]** — a built-in stream (key Pedestal) read and counted like Digital Platform, with its own Epics to match, bulk creation Epic, bulk creation dates and milestone Sprints; its connection is the one named "Pedestal" or "Service Platform [Pedestal]" (STR-39). An added stream of that name is no longer read; its connection and the settings saved under its name stay with the built-in stream (STR-40).

**Fixed**
- **Faster Digital Platform pages** — a copy of Digital Platform no longer re-renders without end (the freeze that kept the menu from switching pages), and Digital Platform and every stream read like it keep their board match (NFR-12): coming back to the page or switching to another page and back no longer searches the board again. Saving other data no longer copies the board, the fetched views and the Windchill exports. The first opening after new data still takes a few seconds with a large board (KB-361, LIM-785).

TC-PERF-04, TC-STR-40, TC-STR-41.
