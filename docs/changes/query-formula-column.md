---
bump: minor
---
**Added**
- **Formula columns in the tables of the Azure DevOps views and the Release pages** — the Source data table of a view (QMS-0025, a stream's query output, another view) and the Releases table of a stream's Release page take the same **Formula column** as an On-Demand table: one formula language and one evaluation (`[Column name]`, + − * /, IF, TODAY(), EDATE, EOMONTH, YEAR, MONTH, DAY, DATE, DATEDIF; OND-145…OND-152), the same Formula field with a preview of the first 3 rows. Those who may set up table defaults add, change and remove the columns in the table's Columns panel (Formula columns…); the formulas are shared with the team, kept as formulas only in the new file `table-formulas.json` of the Git data repository, by the view's id. The column shows after the table's own columns, sorts, is searched and exported (CSV formula-safe); a row that cannot be computed shows "—" with the reason; a formula that is not valid, uses an unknown column or forms a cycle is refused. Nothing is written to Azure DevOps. An older app version does not show the columns (LIM-587); Windchill tables, Tool Validations, My views, Group by / Filter by column on these tables and the dashboards' data sources are not included (LIM-588) (QFC-01…QFC-17, UR-52, SR-59, UC-55).

OI-29, LIM-587, LIM-588.
