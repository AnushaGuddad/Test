---
bump: minor
---
**Added**
- **Order of the menu groups** — in Admin → Pages & reports → Menu groups & pages the Tool Owner moves every group with ↑ ↓, built-in groups too; the order is kept in `menu-layout.json` for everyone and the sidebar, Customize menu, the Home buttons and Home's tiles follow it; Admin stays last; **Restore the default order** puts it back (PGB-44).
- **Order of the pages of the tool** — the Pages table lists each group's pages of the tool (Team Capacity, Pulse Check …) before its added pages, and the Tool Owner moves them with ↑ ↓ (PGB-45).

**Changed**
- **Tab pages under their page** — a tab page of Tool Validations or of an added page is listed right under its page in the Pages table, without ↑ ↓; a page's ↑ ↓ now skip tab pages and move past hidden pages, so every move changes the menu (PGB-46, KB-353); a move keeps the page's rights (KB-352).
- **Tool Validations sources under Release Details** — a connection or Windchill export used as a Tool Validations source is listed after Tool Validations, no longer under Other views (NAV-63, KB-349).

**Fixed**
- **Stale page names** — a page renamed by someone else now shows its new name in the menu and on Menu groups & pages without a reload; changes wait until the menu layout is read from Git (PGB-47, KB-348).

DF-1601, DF-1602, DF-1603; LIM-731; TC-PGB-34…38, TC-NAV-64.
