---
bump: patch
---
**Fetch results say which connections failed, and a failed fetch shows Failed** (FET-26, FET-27; product owner, 18 Dec 2026)
- Fetch all and the fetch at start now name each connection that was not fetched ("Not fetched: …"). Before, the result said "the one that failed" even when more than one had failed.
- In Admin → Streams, a connection whose fetch failed shows the Status **Failed**, not Fetched, also when the data saved to Git was loaded instead. TC-FET-15.
