---
bump: minor
---
**Changed**
- **Every filter bar, controls row and toolbar has one control height** — on all pages (the table toolbars with Columns / Wrap text / density / Export and Group by, the filters of Tool Validations, People, PI Review, My PI Review, Insights, Pulse Check, Team overview and the Release pages, the page actions and the panel headings' buttons) every field, select, filter button, segmented control and button is 36 px high, stands on the line of its row with the bottoms aligned, and a button's label never wraps; the row wraps onto a further line only when it must. One shared rule replaces the PI Review-only one; in every table the cells are vertically centred, the headings stand on one bottom line with their ⓘ beside the label, and the Edit / Hide buttons of a row are one height (28 px) on one line; nothing a page shows, filters or exports changes (UI-43, UI-40; UI-STANDARDS §6, §7; KB-298; TC-UI-39).
- **Tabs look like tabs** — the section and result tabs of every page (PI Review, Pulse Check, Team overview, Backlog Health, Documentation, Tool Validations, the Admin pages …) are boxed tabs on a visible rule, the chosen tab on the page surface with an accent bar, with a hover tint and a visible focus ring, in light and dark (UI-44; TC-UI-40).

**Fixed**
- **The PI Review filters are one height on one row** — the PI picker, Person, Review and Reset filters of the Summary (and the Features tab) are 36 px high with their label above and their bottoms aligned, instead of a ragged row with Reset filters on two lines (PIR-250; KB-298; TC-PIR-346).
