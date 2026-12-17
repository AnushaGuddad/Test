---
bump: minor
---
**Added**
- **Interoperability counted from a release tree** (QV-90…QV-94): when the Interoperability connection's query is a tree query (FROM WorkItemLinks), each Release container is one release; Supported = a QA/QE signature under it in the month (Clinical Platform's rule); Completed = every document under it (all work items except folders and nested Release containers) QA/QE-signed, in the month the last of them got its first signature. The Release page's tiles and ⓘ What was counted name the rule in use, its Releases table lists the Release containers with Documents signed "n of m", and Pulse Check, the Monthly pack, the PI Review Meeting and Insights follow. A flat query keeps the title rule; a custom stream Like Interoperability with a tree query is counted the same way. Tasks, Bugs and Artifact Review items the tree query returns under a release count as documents too.
- **Counted as for Interoperability from the tree** (QV-95): as on Clinical Platform, the Releases table shows Counted as and the Completed / Supported tiles filter it; Pulse Check's Counted releases rows link each Release container by its ID.
- **Date range and PI days for Interoperability from the tree** (QV-96): with Pulse Check's Date range (or a PI's own dates) a tree release is Supported by a QA/QE signature on a day of the range and Completed when its last document's first signature is, by UTC day, as Clinical Platform.

DF-1520, DF-1521, DF-1522; LIM-680; TC-QV-75…TC-QV-81; DF-1525.
