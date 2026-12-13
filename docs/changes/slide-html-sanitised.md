---
bump: patch
---
**Fixed**
- **Slides on screen sanitised before they are shown** — the PI Review Meeting deck and PI Review Testing's deck now run every slide through one sanitiser before it is shown in the app: only the elements and attributes the slides are made of are kept, and anything that could run or load (scripts, frames, forms, pictures, links, `on…` handlers, URLs other than the template's own pictures) is removed, even if a Feature title, a typed note or a text of the team template held such markup. The slides look exactly as before (PIR-189, PRT-15; independent review finding M10-036; KB-294).

DF-1095, SM-642, R-64; TC-PIR-319, TC-PRT-17.
