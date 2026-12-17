---
bump: patch
---
**Fixed**
- **Interoperability from a release tree: a release is the lowest Release or Folder whose title holds a version** — on production the lowest Release items were product containers ("Image Guided Therapy: IGT Systems", 247 documents) and the real releases Folders below them, so containers were still listed and counted; now a Release without a version in its title is a container, the versioned Release or Folder below it is the release (the lowest wins), and documents under no versioned Release or Folder are named in one data issue line. **Compliance Certification is not counted** — everything under a Compliance Certification item is ignored (tree and title rule), and **Artifact Reviews are no longer documents** — only Documents and Artifacts count (QV-103; changes QV-36, QV-90, QV-98, QV-100).

DF-1549; KB-346, LIM-699; TC-QV-93.
