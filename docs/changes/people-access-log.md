---
bump: minor
---
**Added**
- **People and access change log** — every saved change of People and access (people's details, app access roles, role rights, the default role, Tool Owners, access managers, Default Time tracking started, Capacity roles) is logged with who, when and old → new in the Git data repository, one file per year, never deleted; each person's drawer shows their **History** and People & access a **Change log** table, both only for people with Edit people or Edit roles and members (PAL-01…PAL-09).
- **Fill the log from Git history…** — the Tool Owner fills the log once from the Git history of access.json and the people files, marked "from Git history"; running it again adds nothing twice (PAL-10…PAL-12).

**Changed**
- **Every save in People & access is a Git save** — written to Git at once in one commit with its log entries; no separate Save to Git for these changes; the drawer's profile and roles are one commit (PAL-04; GIT-17, CON-131, CAP-15, CAP-33, CAP-49, CAP-59, CAP-60, CAP-70).

OI-26; LIM-552, LIM-553, LIM-554.
