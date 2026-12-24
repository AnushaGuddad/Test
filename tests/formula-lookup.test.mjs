import test from 'node:test'
import assert from 'node:assert/strict'
import { compileFormula, formulaText } from '../src/onDemandFormula.ts'
import { lookupPagesOf, usesLookup } from '../src/formulaLookups.ts'
import { formulaTable, setupError } from '../src/tableFormulas.ts'

// QFC-19 (unit level): XLOOKUP and VLOOKUP in the Formula columns of the Source data and Releases tables. Synthetic data only.
const page = { id: 'resource-mapping', name: 'Resource Mapping', columns: [
  { id: 'a', name: 'Platform', type: 'multi' }, { id: 'b', name: 'QE', type: 'text' }, { id: 'c', name: 'Possible QE', type: 'multi' }, { id: 'd', name: 'Hours', type: 'number' }, { id: 'e', name: 'Since', type: 'date' }, { id: 'f', name: 'Computed', type: 'formula', formula: '{d} * 2' }],
  rows: [
    { id: '1', cells: { a: ['Dose Planning', 'Dose Review'], b: 'Asha Rao', c: ['Cara Lim', 'Dev Shah'], d: '12.5', e: '2026-03-01' } },
    { id: '2', cells: { a: ['Dose Planning'], b: 'Second Row' } },
    { id: '3', hidden: { by: 'x', at: '2026-11-01' }, cells: { a: ['Hidden Product'], b: 'Ben Ito' } },
    { id: '4', cells: { a: ['42'], b: '=2+2' } }] }
const lookups = lookupPagesOf([page, { id: 'conq', name: 'CoNQ', columns: [], rows: [] }], true)
const raw = [{ id: 'n', name: 'Name', value: (row) => row.name }, { id: 'q', name: 'Number', value: (row) => row.number }]
const rows = [{ name: ' dose  PLANNING ', number: 42 }, { name: 'Dose Review', number: 1 }, { name: 'Hidden Product', number: 1 }, { name: '', number: 1 }]
const shown = (formula, from = lookups) => { const model = formulaTable(raw, rows, [{ id: 'x', name: 'X', formula }], '2026-12-24', from); return rows.map((row) => { const done = model.valueOf(row, 'x'); return done.error ? `! ${done.error}` : formulaText(done) }) }
const columns = [{ id: 'n', name: 'Name', type: 'text' }]
const refused = (formula, from = lookups) => { const done = compileFormula(formula, columns, undefined, from); assert.equal(done.ok, false, formula); return done.error }

test('QFC-19: XLOOKUP gives the value of the first row that names the value — any case and spaces, each value of a Multi-select, hidden rows left out; else the text for not found, else “—” with the reason (TC-QFC-17)', () => {
  assert.deepEqual(shown('=XLOOKUP([Name], "resource mapping", "platform", "QE", "none")'), ['Asha Rao', 'Asha Rao', 'none', 'none'])
  assert.deepEqual(shown('XLOOKUP([Name], "Resource Mapping", "Platform", "Possible QE")'), ['Cara Lim, Dev Shah', 'Cara Lim, Dev Shah', '! “Hidden Product” is not in “Platform” of “Resource Mapping”', '! the value to look up is empty'])
  assert.equal(shown('XLOOKUP([Number], "Resource Mapping", "Platform", "QE")')[0], '=2+2', 'a number is looked up as its text')
  assert.equal(shown('XLOOKUP([Name], "Resource Mapping", "Platform", "Hours", 0) * 2')[0], '25', 'a Number column gives a number')
  assert.equal(shown('XLOOKUP([Name], "Resource Mapping", "Platform", "Since") + 1')[0], '2026-03-02', 'a Date column gives a date')
  assert.equal(shown('IF(XLOOKUP([Name], "Resource Mapping", "Platform", "QE", "") = "", "No QE", "Has QE")')[2], 'No QE')
})
test('QFC-19: VLOOKUP searches the page’s first column and gives a column by its number or name; FALSE, 0 or nothing at the end — TRUE is refused (TC-QFC-17)', () => {
  for (const end of [', FALSE', ', 0', '']) assert.equal(shown(`VLOOKUP([Name], "Resource Mapping", 2${end})`)[0], 'Asha Rao')
  assert.equal(shown('VLOOKUP([Name]; "Resource Mapping"; "Possible QE"; FALSE)')[1], 'Cara Lim, Dev Shah')
  assert.match(refused('VLOOKUP([Name], "Resource Mapping", 2, TRUE)'), /always looks for the exact value/)
  assert.match(refused('VLOOKUP([Name], "Resource Mapping", 9, FALSE)'), /has 6 columns: column 9 is not one of them/)
  assert.match(refused('IF(TRUE, "a", "b")'), /only as the last part of VLOOKUP/)
})
test('QFC-19: a lookup that names nothing there, two things, a Formula column or a wrong kind is refused with what there is; not on an On-Demand page (TC-QFC-17)', () => {
  assert.match(refused('XLOOKUP([Name], "Nope", "Platform", "QE")'), /“Nope” is not an On-Demand page\. The pages are “Resource Mapping”, “CoNQ”\./)
  assert.match(refused('XLOOKUP([Name], "Resource Mapping", "Nope", "QE")'), /“Nope” is not a column of “Resource Mapping”\. Its columns are “Platform”, “QE”/)
  assert.match(refused('XLOOKUP([Name], "Resource Mapping", "Platform", "Computed")'), /is a Formula column: a lookup reads typed columns only/)
  assert.match(refused('XLOOKUP([Name], [Name], "Platform", "QE")'), /The page of XLOOKUP is written in double quotes/)
  assert.match(refused('XLOOKUP([Name], "Resource Mapping", "Platform")'), /XLOOKUP needs 4 or 5 parts/)
  assert.match(refused('XLOOKUP([Name], "Resource Mapping", "Platform", "Hours", "none")'), /must be a number too/)
  assert.match(refused('VLOOKUP([Name], "CoNQ", 1)'), /has 0 columns/)
  assert.match(refused('VLOOKUP([Name], "CoNQ", "QE")'), /no columns/)
  assert.match(refused('XLOOKUP([Name], "Resource Mapping", "Platform", "QE")', lookupPagesOf([page, page], true)), /Two On-Demand pages are named/)
  assert.match(refused('XLOOKUP([Name], "Resource Mapping", "Platform", "QE")', lookupPagesOf([], false)), /is not loaded yet/)
  assert.match(compileFormula('XLOOKUP([Name], "Resource Mapping", "Platform", "QE")', columns).error, /works in the Formula columns of the Source data and Releases tables, not here/)
  assert.match(setupError(columns, [{ id: 'x', name: 'X', formula: 'XLOOKUP([Name], "Nope", "a", "b")' }], lookups), /^“X”: “Nope” is not an On-Demand page/)
  assert.equal(setupError(columns, [{ id: 'x', name: 'X', formula: 'XLOOKUP([Name], "Resource Mapping", "Platform", "QE")' }], lookups), '')
  assert.deepEqual([usesLookup('=xlookup ([A], "B")'), usesLookup('[Vlookup] & "x"')], [true, false])
})
test('QFC-19, QFC-14: 5,000 rows looked up in a page of 5,000 rows take under 2 seconds — the searched column is indexed once (TC-QFC-17)', () => {
  let reads = 0
  const big = { ready: true, pages: [{ name: 'Big', columns: [{ id: 'k', name: 'Key', type: 'text' }, { id: 'v', name: 'Value', type: 'text' }], rows: Array.from({ length: 5000 }, (_, at) => (id) => { if (id === 'k') reads++; return [id === 'k' ? `Item ${at}` : `V${at}`] }) }] }
  const many = Array.from({ length: 5000 }, (_, at) => ({ name: `item ${4999 - at}` })), started = performance.now()
  const model = formulaTable([raw[0]], many, [{ id: 'x', name: 'X', formula: 'XLOOKUP([Name], "Big", "Key", "Value")' }], '2026-12-24', big)
  assert.equal(many.map((row) => formulaText(model.valueOf(row, 'x'))).at(-1), 'V0')
  assert.ok(performance.now() - started < 2000); assert.equal(reads, 5000)
})
