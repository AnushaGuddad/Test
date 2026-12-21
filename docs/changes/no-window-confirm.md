---
bump: patch
---
**Changed**
- **Confirmations are app pop-ups** — the 31 questions the browser asked with its own box before a removal, a reset, a discard or a one-click Azure DevOps write (Servers and PATs, connections, Time Writing connection, sample data, calculation profiles, Epic setup, story templates, shared time, history, Monthly pack template, Windchill exports, Restore / clean up connections from Git, Load from Git with unsaved changes, On-Demand Discard and Reload, Lock figures, Sprint check and My Tasks state changes and their follow-up question, Time Writing Tasks) are now asked in the app's own pop-up: eyebrow, the question, what will happen, Cancel, then the action named with a verb and its object (danger style for a removal). Cancel, × and Escape change nothing, a click beside it keeps it open, Enter takes the action; what each action does is unchanged (UI-76, UI-19).
- **No browser confirmation again** — `pnpm test` fails when `window.confirm` or a bare `confirm()` appears in `src/`, and the UI lint baseline for it is 0 (UI-76, CI-16).

DF-1683, SM-835, LIM-789; TC-UI-60.
