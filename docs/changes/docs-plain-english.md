---
bump: patch
---
**Changed**
- **Requirements in plain English** — the requirement statements are rewritten as one short "shall" sentence each (at most 50 words). Long statements are split into separate detailed requirements, each with its own planned verification case. The full earlier text, with its conditions, labels and formats, is kept in Technical design under the requirement's ID (DOC-12).
- **Technical design by requirement** — Technical design gains an architecture description and one design entry for every detailed requirement, with references to the system requirement, the test cases and the source and test files that name the ID; the design notes moved from the README and User guide stay in their areas (DOC-02).
- **Plainer documents** — simpler wording in the User guide, Quick start, Validation package, Development process, Verification plan, Project plan, UI standards, Configuration management, DFMEA, Security assessment, Known issues and the Azure DevOps setup notes; a shared product design guide for coding agents (DESIGN.md) and a requirements quality review register. No behaviour of the app changes.
- **Known issues** — three open differences between requirements and the current code are recorded: fuzzy release matching at a low threshold, the skip reasons of a bulk edit after 20 rows, and leading tabs in uploaded text.
