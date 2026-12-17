---
bump: minor
---
**Changed**
- **Completed is not also Supported in the dashboard release sources** (QV-97; MYD-17 and QV-77 changed): in My dashboard's and the PI Review Insights' data sources **Releases per stream** and **Pulse Check · Counted releases**, a release (or tool) Completed in the dashboard's period no longer also has a Supported row in it, so a table of Completed, Supported and Total per stream counts it once (before, DP's and Interoperability's Completed releases were counted as Supported too). It applies to DP, CP, Interoperability (title rule and release tree), custom streams Like Interoperability and Tool Validations; over a period, a release Supported in October and Completed in November is Completed only; over October alone it stays Supported. Counts an Admin entered and the Windchill exports' releases stay as they are. The Release pages, Pulse Check, the Monthly pack, the PI Review Meeting and Tool Validations' Current Month Status keep counting a Completed release as Supported too. The sources' ⓘ notes say so.

DF-1526; LIM-682; TC-QV-82 (new), TC-QV-61 (changed).
