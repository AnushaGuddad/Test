---
bump: minor
---
**Changed**
- **Everything on My dashboard follows Assigned to = Me** (product owner, 17 Dec 2026) — every block of your own on My dashboard shows only the rows whose person field names you, the person using the app: Azure DevOps work and queries by Assigned To, the Time Writing hours, capacity and historical hours by Team member, table pages and the Tool Validations master list by an Assigned To, Assignee or Owner column; matched by work email or name, any case, resolved when the page is drawn and never stored in the block, so the same block shows each person their own rows. The block, its KPI tile, the block editor's preview, the drill-down and the exports read the same rows; ⓘ says "Only yours: … (n of m)." (MYD-37, MYD-39, MYD-40).
- **Team-wide sources say so** — a source with no person field (Releases per stream, Completed releases, Pulse Check · Counted releases, KPI tracker values, Windchill exports, the expiry list) keeps all its rows and shows "Team-wide: this source has no Assigned To" (MYD-38). Custom dashboards, On-Demand Dashboards, PI Review's Summary dashboard and other pages are unchanged.

**Added**
- **Tabs of your own on My dashboard** (product owner, 17 Dec 2026) — **＋ Add tab…** adds a tab after Overview (at most 8); on each tab you add Insights (the blocks of My dashboard, up to 20 per tab, with the same Assigned to = Me rule); the page's ⋯ renames, moves or removes the open tab; My dashboard opens again on the tab used last. The tabs are kept with your own personal views, never in a default for everyone, and nobody else sees them in the app; an older version keeps them (MYD-41…MYD-44).

DF-1545, DF-1546, DF-1547, DF-1548, SM-752, SM-753, LIM-696, LIM-697, LIM-698; TC-MYD-22…TC-MYD-25.
