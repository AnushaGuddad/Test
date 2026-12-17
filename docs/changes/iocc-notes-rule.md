---
bump: patch
---
**Fixed**
- **Interoperability: only "Release Notes" is a Release Notes** — a document counts as a Release Notes only when its Title (in a release tree: its Title, else its Type field) holds the words **Release Notes** or Release Note, case ignored, with spaces, hyphens, underscores or nothing between them ("Release-Notes", "ReleaseNotes 2.1"). A title with only the word Notes ("Gateway Meeting Notes", "Test Notes", "Patch Notes") no longer completes a release, and a bare "Notes" is no longer cut from a release's name. Verification Report and Release Plan are read as before. **Note:** a Release Notes titled without those words, e.g. "Mobile Release 2.3.1 - Notes", no longer counts, so a Completed count can drop; rename such a document or set its Type field to Release Notes (QV-36, QV-98).

DF-1533; LIM-680; TC-QV-21, TC-QV-83.
