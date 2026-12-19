---
bump: major
---
- **Connection presets from Git storage** (CON-160) — the team's pre-filled connections (server, organization, project and query of the Time Writing backlog and the built-in streams' release views) are no longer in the app; the app reads them at start from `connection-presets.json` in your Git storage, next to `custom-streams.json`. Put the file there before updating, or a stream has no Set up (LIM-742). A PAT in the file is never read.
- **No company-internal server names in the app** (CON-161) — the code, tests and documents name only example servers; a first-time user no longer gets the Time Writing project filled in.
