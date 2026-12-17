---
bump: minor
---
**Added**
- **Interoperability counted from a release tree** (QV-90…QV-94): when the Interoperability connection's query is a tree query (FROM WorkItemLinks), each Release container is one release; Supported = a QA/QE signature under it in the month (Clinical Platform's rule); Completed = every document under it (all work items except folders and nested Release containers) QA/QE-signed, in the month the last of them got its first signature. The Release page's tiles and ⓘ What was counted name the rule in use, its Releases table lists the Release containers with Documents signed "n of m", and Pulse Check, the Monthly pack, the PI Review Meeting and Insights follow. A flat query keeps the title rule; a custom stream Like Interoperability with a tree query is counted the same way.

DF-1520, DF-1521, DF-1522; LIM-680; TC-QV-75…TC-QV-79.
