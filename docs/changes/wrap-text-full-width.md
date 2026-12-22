---
bump: patch
---
**Fixed**
- **Wrap text uses the table's full width** (UI-78, KB-369) — with Wrap text on, a table now takes the full width of its panel, pop-up or drawer, and long text wraps at its column's share of it instead of at a fixed narrower width: an On-Demand Long text no longer stops at 42rem, the titles and texts of Risks, Improvements and AI Initiatives no longer at 220 px, and a table of short text no longer stays narrower than its panel. A column you dragged keeps its width and the others share the rest; with Wrap text off nothing changes (QV-38, UI-09).

TC-UI-61.
