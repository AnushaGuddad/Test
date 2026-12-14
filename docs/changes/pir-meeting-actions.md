---
bump: minor
---
**Added**
- **The team's actions in the PI Review Meeting** — the whole meeting (Open PI Meeting on PI Review, Conduct PI Meeting's HTML file and its copy in Git, Download .pptx and the downloads in Conduct) has question → action slides near their topics (Service and capacity, Our objectives, Quality health, Learnings, Risks, Improvements and AI initiatives), then Focus areas for the next PI and the Action list. In Conduct the holders of PI Review Meeting: conduct type the Actions, focus areas and actions under the slides and keep them with **Save actions to Git** in `pi-review-testing/PI-<pi>.json` (what was saved on PI Review Testing shows here); everyone else sees them read only; a deck of your own slides has none. The action slides move and hide in Arrange slides like any section. The Improvements and AI initiatives slide lists the open improvements and AI initiatives, and Conduct offers Record risk…, Record improvement… and Create Feature… under the slides (PIR-255…PIR-260, PIR-262).

**Removed**
- **PI Review Testing** — the preview page, its menu entry and its row in Admin → Role rights are retired now that its actions are in the real meeting; an old link opens PI Review, an access.json that still names it is read without error, and nothing is deleted from Git (PIR-261; PRT-01…PRT-21, UR-50, SR-57 and UC-53 retired).

LIM-575, LIM-576; LIM-547 closed; LIM-542, LIM-543, LIM-548 changed. Test cases TC-PIR-359…TC-PIR-369 and TC-PIR-375 (TC-PRT-01…17 retired into them); DFMEA and security rows: see the PR.
