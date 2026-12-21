---
bump: minor
---
**Changed**
- **One on-screen date and number format** (UI-80, UI-81, UI-57) — Admin → Design defaults → Dates & numbers adds a **Number style**: 1,234.5 (as before), 1.234,5 or 1 234,5, set by the Tool Owner for everyone and shared through Git like the other design defaults. Every date, time, number, percentage and amount on screen now comes from the one shared formatter (`src/format.ts`, with the new `formatNumber`, `formatCurrency` and `formatTime`), so the date format and the number style apply on every page, in charts and on slides; a static test fails on a new `toLocaleString`, `toLocaleDateString`, `toLocaleTimeString` or `Intl.NumberFormat` outside it. Exports, Git files and Azure DevOps writes keep their machine formats (plain numbers and real dates in Excel and CSV, amounts as 1,200.00 EUR, file names YYYY-MM-DD). The preview shows a percentage and an amount too.

TC-UI-64, TC-UI-65.
