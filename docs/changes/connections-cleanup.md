---
bump: minor
---
**Stream mapping says which connections are used; Clean up duplicates…** (CON-156…CON-158; product owner, 18 Dec 2026)
- A new column **In use** in Admin → Streams → Stream mapping. Every connection a stream reads is **Used**. One no stream reads is **Not used**, with the reason: no stream reads it, or it is a copy of another connection.
- **Clean up duplicates… (n)** lists the Not used connections, each with its server · project, last fetch and query. None is ticked. **Download backup (JSON)** saves the ticked ones' definitions, never a PAT. **Remove … for everyone** removes them the way ⋯ → Remove for everyone does, keeping a backup in Git that Removed connections can restore.
- New: TC-CON-128 (UAT), DF-1579, SM-767.
