---
bump: minor
---
**Added**
- **Columns of the Tool Validations master list are configurable** — the Tool Owner and the list's co-owners add, rename, reorder, hide and remove columns under **Setup → Columns** (text, list of values, date, number or calculated). The list starts with Tool ID, Tool Name, Intended Use, Is Tool Validated, Validation Status, AI Tool?, Last Validation Date, Frequency of Validation, Upcoming PRR and Source (TVL-44, TVL-45). Is Tool Validated offers Validated, Not Validated and Validation In-Progress, AI Tool? Yes and No; a source value outside a list is shown as it is and marked unknown (TVL-49). Upcoming PRR and Validation Status are calculated and a source's value or an owner's replaces them (TVL-48). Edit mapping…, Export and the On-Demand data source follow the columns (TVL-47, TVL-50).

**Changed**
- The columns are kept in `tool-validations.json` (`columns`, `values`, `mapping.columns`; `schema` stays 1, nothing to migrate — TVL-46). An app version from before this change reads the list but drops the columns when it saves it: update every app before changing columns (LIM-582).
