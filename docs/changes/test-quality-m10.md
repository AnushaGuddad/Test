---
bump: patch
---
**Changed**
- **Tests only: three test-design findings of the M10 review** — TC-PRT-02 fixes the browser's clock and runs both outcomes in known states: the sample's meeting opens with Save to Git refused (PRT-12), and a role without the conduct / post rights sees the disabled Open PI Meeting with its reason (PRT-15; M10-031). TC-DSC-14 scans every `.ts` / `.tsx` file under `src/` for static imports of the PI review store, follows the static import graph from the main script and holds the known list of static importers, naming `piReviewReminder.ts` and `piReviewMove.ts` as exceptions still to be decided (DSC-14; M10-032, M10-067). TC-PRT-01 seeds the last weekly check and asserts every write to Git, not only two folders (PRT-21, DSC-13; M10-037). No change to the app.

TC-PRT-01, TC-PRT-02, TC-DSC-14.
