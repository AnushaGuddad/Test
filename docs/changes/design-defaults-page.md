---
bump: minor
---
**Changed**
- **Design defaults is an Admin page of its own** — Admin → **Design defaults**, right after Pages & reports, with a tab for every kind of component of the UI standards: Page layout, Panels, Forms, Pop-ups, Drawers, Tables, Buttons, Tabs & filters, Messages, KPI cards, Charts, Colours & type, Dates & numbers and UI defaults. A tab with values to set has its summary with Edit…, its live preview and its fixed rules; the other tabs show their fixed rules, each with a link to its section in Documentation. One Reset to the built-in defaults… for the whole page asks first. Pages & reports no longer has the section; old links open the new page (UI-52, UI-59, SET-26, SET-28).
- **Pop-up sizes as a share of the window** — each pop-up size is a share of the window with an "at least" and an "at most" in px (built in: the same widths as before on a 1440 px screen; smaller on a laptop, never wider than the limit on a wide monitor). Older saved widths are read as the same width on a 1440 px screen (UI-53, UI-47).

**Added**
- **Drawers** — the width of every drawer, the same way (UI-54).
- **KPI cards** — tiles per row (Auto, 4, 5 or 6) and the room inside a tile (UI-55).
- **Tabs & filters** — whether filter rows start folded, and whether a table's Filter by column row starts shown. Your own fold or open of a row wins (UI-56).
- **Dates & numbers** — the date format on screen, the decimals for hours and the thousands separator, through the app's shared format helpers (UI-57).
- **Page layout** — a team default of the page margins and border; each person's own Look & feel choice wins, and Look & feel shows **Team default** until they change it, with **Use the team default** to go back (UI-58, NAV-50).

DF-1589, SM-768 (re-assessed), LIM-719; TC-UI-47…TC-UI-55.
