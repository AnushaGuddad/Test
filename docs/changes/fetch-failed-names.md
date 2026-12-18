---
bump: patch
---
**Fetch results say which connections failed, and a failed fetch shows Failed** (FET-26, FET-27; product owner, 18 Dec 2026)
- Fetch all and the fetch at start now name each connection that was not fetched ("Not fetched: …"). Before, the result said "the one that failed" even when more than one had failed.
- In Admin → Streams, a connection whose fetch failed shows the Status **Failed**, not Fetched, also when the data saved to Git was loaded instead. TC-FET-15.
- The app's first script is smaller: the Tool Validations readers (`toolValidations.ts`) now load with their first use instead of with the first screen. The main script goes from about 300,300 to 257,600 bytes compressed, under the NFR-08 limit of 300,000 again.
