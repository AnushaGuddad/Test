---
bump: minor
---
**Changed**
- **Feature ID and Epic ID in PI Review** — the Features table of PI Review heads its ID column **Feature ID** and shows **Epic ID** beside Epic (right-aligned, a link to the Epic). In the PI Review Meeting each Epic bullet of a team divider reads "#110 Audits" (General / Misc by Epic ID, "No Epic" last), Topics for discussion names each Feature of a point as "#204 Title" (every Feature of a grouped point), and a Feature slide's Epic fact reads "#110 Audits" — the same in the HTML file and the .pptx, where {Epic} now carries the ID, also in an uploaded template. The CSV / Excel export of the Features table now heads its first column Feature ID (was ID) and adds Epic ID (PIR-296; changes PIR-04, PIR-44, PIR-246, PIR-247, PIR-283).

DF-299, DF-652, DF-1132, DF-1355; TC-PIR-406.
