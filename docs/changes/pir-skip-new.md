---
bump: minor
---
**Changed**
- **PI Review leaves out the Features in the State New** — a PI review is due only for Features that have started, so a
  Feature in the State "New" (letter case ignored) is no longer listed, counted or reviewable anywhere in PI Review: the
  Features tab and its Summary, My PI Review, the review reminder, the Scrum Master's completion pop-up, the move after
  the meeting, the PI review store's check and PI Review Testing. Every other State counts; a Feature appears with the
  next fetch once it leaves New (PIR-253; PIR-03, PIR-17, PIR-216, PIR-223, PIR-232 changed).
- **The PI Review Meeting counts without them** — Features in the PI, review completion, Features not reviewed, Features
  per group, Closed in the PI, Carried forward, Created during the PI, Repeat carry-overs, the moved Features, the
  previous PI's figures and the Long-running Features slide leave the New Features out; hours, releases and tools are
  unchanged. A deck built again can show lower counts than one saved before (PIR-254; PIR-52, PIR-57, PIR-91, PIR-235 changed).
- Only the State named "New" is left out; a team's own not-started State under another name still counts (LIM-574).

TC-PIR-355…TC-PIR-357 (TC-PIR-357 UAT; TC-PIR-06, TC-PIR-289, TC-PIR-293 changed); DF-1150…DF-1153; KB-296 (open, left for later); LIM-574; no security rows (no trust boundary, write path or format changed).
