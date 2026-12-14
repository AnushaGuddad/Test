---
bump: minor
---
**Added**
- **PI Review Meeting: a divider per group** — with groups, the Sections per person get a group divider in front of the first person of each group, in the groups' order (General / Misc last): the group's name and short name, its Epics and its people; each person keeps one section, after the divider of their first group, and the people now follow their first group, then their name (PIR-270, PIR-271; changes PIR-158). Without groups nothing changes (PIR-166).
- **Show the counts on group dividers** — a new tick box in Admin → PI Review setup → Meeting presentation, off by default, adds the four numbers of Features per group (In the PI, Created during the PI, Closed, Carried forward) to each group divider (PIR-272; changes PIR-58).
- In the .pptx and in the team template's look the group dividers are the deck's own slides on the Feature slide's layout; slide 2 stays the person divider, and there are no new placeholders (PIR-273; changes PIR-159, PIR-171). The dividers move and hide with the person section they stand in front of, show and hide with Sections per person, and are not in a scoped Review (PIR-274; LIM-580). TC-PIR-370…374 (UAT 370; the changed cases); DFMEA and security rows: see the PR; LIM-580.
