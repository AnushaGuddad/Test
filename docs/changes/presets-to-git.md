---
bump: minor
---
- **Connection presets from Git storage** (CON-160) — the team's pre-filled connections (server, organization, project and query of the Time Writing backlog and the built-in streams' release views) are no longer in the app; the app reads them at start from `connection-presets.json` in your Git storage, next to `custom-streams.json`. Streams already in the shared setup are not affected; after updating, a Tool Owner saves the presets once with **Save connections as presets…** (LIM-742). A PAT in the file is never read.
- **No company-internal server names in the app** (CON-161) — the code, tests and documents name only example servers; a first-time user no longer gets the Time Writing project filled in.
- **Save the connection presets from the app** (CON-162) — a Tool Owner saves the connections of the Stream mapping as `connection-presets.json` in Git storage with **Save connections as presets…** in Admin → Streams → Connection presets; the file never holds a PAT, token or password, and a file changed in Git meanwhile is refused. **Download presets** saves them as a file.
