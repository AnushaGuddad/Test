---
bump: major
---
**Changed**
- **The PI Review Meeting has a new default flow** — a team that never saved its Meeting presentation now gets: Title, Agenda, for each team its **divider** and its **Releases** slide, **Closure**, Topics for discussion, Tools, Risks, **Improvements**, **AI initiatives**, the Per-Epic slides set up, and the Action list. Every other slide (Features per team, Summary, the executive slides, Sections per person, Learnings and Struggles per person, Insights, the question slides with Focus areas, …) is still there but **hidden by default**: tick Show in Edit meeting presentation… → Slides, or show it for one PI in Conduct. **A team that saved its Meeting presentation keeps its order and its hidden slides**; the new slides are added to it, shown, and can be hidden there (PIR-281, PIR-282, PIR-288).
- **Team dividers of their own** — a slide per team with its name, its Epics and one count, In the PI; **Show the counts on team dividers** swaps it for the four counts. They no longer depend on Sections per person (PIR-282, PIR-283).
- **Topics for discussion** takes the Learnings of the Features whose advice shows Learnings and the Struggles of those whose advice shows Struggles; Additional Remarks are no longer on it (PIR-246, PIR-247).
- **Teams, not Groups** — the meeting and its setup say Team / Teams (Admin → PI Review setup → Teams, Edit teams…); nothing stored is renamed and General / Misc keeps its name (PIR-292).
- **Tools slides** — the tools per source as a pie with count and share, an expiry status pie, the expiring tools per source, and a Source column for each expiring tool; shown after Topics for discussion (PIR-293, PIR-294).

**Added**
- **Releases per team** — pick each team's streams in Edit meeting presentation…; its slide shows Completed and Supported in the PI per stream, counted as Releases in the PI counts them (PIR-284, PIR-285).
- **Closure slide** — per team and for all teams: Closed in the PI and Carried forward (PIR-286).
- **Improvements** and **AI initiatives** as two slides (PIR-287).
- **＋ Add action… under every slide in Conduct** — adds to the one Action list, saved with Save actions to Git (PIR-289).
- **Per-Epic slides** — any Epic with a slide title: every Feature of the Epic in the meeting with State, Assigned To and Moved to (PIR-290, PIR-291).

Limits: LIM-596…LIM-599. DF-1353…DF-1364, SM-698…SM-703; TC-PIR-385…TC-PIR-393, TC-PIR-395…TC-PIR-404.
