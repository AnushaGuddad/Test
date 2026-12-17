---
bump: minor
---
**Added**
- **Release pages by PI and Date range** — every Release page (Digital Platform, Clinical Platform, Interoperability flat or as a release tree, Content / Model Releases, Service Platform, ECP, the other Windchill pages and the custom streams) offers **Show: Selected month / PI / Date range / All months** in its source bar, with Pulse Check's PI picker (Use the PI's dates) and From / To fields. With a PI (its months, by the 15th-day rule, as the PI deck) or a Date range (by UTC day; it starts as the header month) the tiles, the Releases table and its Counted as column follow the period, with the same numbers as Pulse Check; Clinical Platform's tiles follow it too. ⓘ What was counted names the period and its rule. The choice is remembered per page in this browser; Selected month stays the default (QV-84, QV-85, QV-86; QV-71 and QV-72 changed).

**Changed**
- Pulse Check's PI picker and From / To fields are now shared with the Release pages (one set of controls and rules).

**Known limits**
- The Tool Validations page keeps the header month (LIM-693); the choice is kept in this browser only, All months keeps the tiles on the header month and entered counts are not part of a period (LIM-694).

DF-1539, DF-1540, DF-1541, DF-1542, SM-749, SM-750; TC-QV-86, TC-QV-87, TC-QV-88, TC-QV-89, TC-QV-90.
