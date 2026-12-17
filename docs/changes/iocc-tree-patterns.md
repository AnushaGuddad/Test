---
bump: minor
---
**Changed**
- **Interoperability from a release tree: naming patterns** — the stream's Release naming patterns (built in: Conformance Verification, Test Tools; a custom stream Like Interoperability its own) now also name the releases of a release tree by the Release container's title, keeping the container's version so two containers of one pattern stay two releases; the Release type stays the Area Path's, the pattern's group only when the Area Path has none; a title no pattern fits is named as before (QV-99, QV-55, QV-90, QV-98).

**Fixed**
- **One name per release** — a release of the tree is shown under the same label, its Release type in front ("Core Mobile 2.3.1"), on its Completed and Supported rows in Pulse Check, the dashboard data sources, the PI Review Meeting and the Monthly pack, where the Completed row showed "Mobile 2.3.1" (KB-344, QV-99).

DF-1536; KB-344, LIM-691; TC-QV-84.
