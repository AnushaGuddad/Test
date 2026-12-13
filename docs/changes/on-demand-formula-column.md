---
bump: minor
---
**Added**
- **Formula columns on On-Demand tables** — a new column type **Formula** in Set up columns… of the Table and Table with Insights pages: a value computed for each row from other columns of the row, typed like in Excel — `+ − * /` (also `×`, `÷`) and brackets on Number and Currency columns, dates (`[Date A] - [Date B]` days between, `[Date] + n`, `TODAY()`), conditions (`IF`, `= <> < <= > >=`, `AND`, `OR`, `NOT`) and `&` to join texts (OND-145, OND-146). Those who may set up the page's columns type the formula, click the table's columns into it and see a live preview on the first 3 rows (OND-147); a formula that is not valid — syntax, unknown column, wrong types, a cycle between formula columns — is refused with a plain reason (OND-148). A row without a value shows "—" with why (empty input, division by zero) (OND-149). The values show in the table only — sorted, filtered, exported (CSV / Excel) and in the published interactive HTML page, not in Insights or Dashboards (OND-150). Only the formula is saved to Git, with the columns by id; a malformed formula read from a file is named with its reason (OND-151). Update every app before using Formula columns: an older version drops the formula when it saves the page (LIM-555, LIM-556).

DF-1075…DF-1080, SM-622; TC-OND-146…TC-OND-155.
