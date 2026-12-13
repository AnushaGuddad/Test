---
bump: minor
---
**Added**
- **Review completion pop-up for the Scrum Master** — on the last 3 working days (Monday to Friday) before a PI's PI Review meeting, a Scrum Master who may open PI Review gets a pop-up on the first opening of the tool that day: "Review completion for {PI}: {P}%", "{r} of {f} Features reviewed ({P}%).", the meeting line and **Not reviewed yet** (each person with Features still to review, most first, Unassigned last; "Every Feature of {PI} has its review." at 100%), with **Close** and **Open PI Review** (PI Review → Summary on that PI). The figures are PI Review → Summary's; the statuses come from the PI review store first, the other Features' Discussions are read from Azure DevOps in the background, only when it is due. Once a day per person and PI on each computer (local storage); nothing in View as, with the sample, without the connection and PAT, without a meeting date or while a status is unknown; it writes nothing else (PIR-230, PIR-231, PIR-232).
- **One start pop-up at a time** — the completion pop-up shares the start slot with the PI review reminder and the move pop-up; the monthly risk question waits for it (PIR-233; PIR-219 and PIR-221 changed).

TC-PIR-320…TC-PIR-326 (TC-PIR-324 UAT); DF-1109…DF-1112; R-68, SM-650…SM-652; LIM-558 (accepted by the product owner, 13 Dec 2026), LIM-559.
