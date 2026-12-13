---
bump: minor
---
**Changed**
- **Every mandatory field is marked** — in every form (pop-ups, drawer edits, inline forms, settings editors) the label of a required field ends with a red **\***, and a form with a required field shows **"\* Required"** once at its top; the "(optional)" tag on labels is gone (a field without \* is optional), as are "— required" and "(required)". A required box is tinted until it has a value (`--required-soft`, light and dark) and, left empty after use, gets a red border and "Required: fill this in."; screen readers announce the field as required, the \* is not read out. What a form checks, saves and refuses is unchanged. UI-STANDARDS §3 "Required and optional" is replaced by **Required fields**, approved by the product owner on 2026-12-12; new shared blocks `RequiredMark` and `RequiredLegend`; the Backlog column choice says "Title (always shown)" (UI-41).

TC-UI-37.
