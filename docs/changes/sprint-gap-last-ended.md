---
bump: minor
---
**Changed**
- **Between Sprints: the last ended Sprint** — when no Sprint's dates hold today (UTC), every place that picks today's Sprint takes the Sprint that ended last (the latest finish date before today, the team's Sprints first), marked "(today is between Sprints)": the Sprint preselected on New Feature, New User Story, Time Writing's User Story and work Task, Create Feature from an improvement or AI initiative and the Create Features pop-ups of DP, IOCC and Content; the Sprint of new Time Writing stories and month Tasks (before: the project root); Sprint check's Find current Sprint and Move Time Writing items to the current Sprint. Without any dated Sprint that has ended, nothing changes (NAV-59; changed NAV-51, ATM-07, BKL-08, BKL-26, BKL-27, BKL-60, BKL-61, DPF-04, CNB-02, RFE-03).

**Fixed**
- Between two Sprints, new Time Writing items went to the project root and the forms found no current Sprint (KB-295; LIM-572).

TC-NAV-59.
