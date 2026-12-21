import test from 'node:test'
import assert from 'node:assert/strict'
import { pulseWorkbookData, pulseWorkbookName, pulseWorkbookSheets, periodBounds, releaseDataHeadings, workDataHeadings } from '../src/pulseWorkbook.ts'
import { defaultStreamReleases } from '../src/releaseOverview.ts'
import { setCustomStreams, setModelReleaseFilter, streamLabel } from '../src/streams.ts'
import { setToolMasterList } from '../src/toolQueries.ts'
import { isCounted } from '../src/pulseStreams.ts'
import { readXlsx, unzip, writeXlsx } from '../src/xlsx.ts'

// QV-105 (TC-QV-95): Pulse Check → Download (Excel) — the Summary holds the tiles and the period table as the page
// shows them, and the Data sheets hold the rows behind every count: per stream the Releases data rows add up to the
// Summary's numbers, the Work items data rows to the tiles and the Work closed and opened table. Synthetic data only —
// the data set of tests/pulse-release-rows.test.mjs (every release rule, the S&S IT and ECP exports) and a few
// Features and User Stories under two Epics.
const base = { state: 'Approved', assignedTo: '', iterationPath: 'DHP', tags: '', organization: 'o', project: 'p', syncedAt: '' }
const item = (id, workItemType, title, extra = {}) => ({ ...base, key: `o/p/${id}`, id, workItemType, title, areaPath: 'DHP', url: `https://example.invalid/${id}`, ...extra })
const source = (connectionId, items, extra = {}) => ({ connectionId, name: connectionId, role: 'reference', organization: 'o', project: 'p', query: 'q', fetchedAt: '2026-11-20T08:00:00Z', items, ...extra })
const slotColumns = [1, 2].flatMap((n) => [{ ref: `Custom.ApproverName${n}`, name: `ApproverName${n}` }, { ref: `Custom.ApproverFunction${n}`, name: `ApproverFunction${n}` }, { ref: `Custom.ApproverApprovalDate${n}`, name: `ApproverApprovalDate${n}` }])
const qa = (date, n = 1) => ({ [`Custom.ApproverName${n}`]: 'Ana Costa', [`Custom.ApproverFunction${n}`]: 'QAQE for Software', [`Custom.ApproverApprovalDate${n}`]: date })

// DP: DoseNav 2.1 — SFV and DT Done in October (Completed and Supported); Vista 1.0 — DT Done in November; Cora 3.0 —
// listed in October by its planned DT, PRD Done in October (Supported only), State Closed.
const dp = (id, name, release, fields, state = 'Active') => item(id, 'Release', `${name} ${release}`, { state, areaPath: `DHP\\${name}`, fields: { PsName: name, Release: release, ...fields } })
const dpItems = [
  dp(1, 'DoseNav', '2.1', { 'Custom.DDTDate': '2026-10-05T00:00:00Z', 'Custom.DDTStatus': 'Done', DRfHDate: '2026-10-02T00:00:00Z', DRfHStatus: 'Done' }),
  dp(2, 'Vista', '1.0', { 'Custom.DDTDate': '2026-11-10T00:00:00Z', 'Custom.DDTStatus': 'Done' }),
  dp(3, 'Cora', '3.0', { 'Custom.DDTDate': '2026-10-20T00:00:00Z', 'Custom.DDTStatus': 'Planned', DRPCDate: '2026-10-12T00:00:00Z', DRPCStatus: 'Done' }, 'Closed'),
]
// CP: Release 26.5 — main Release Notes signed in October (Completed); Release 26.7 — another document signed in October
// (Supported only) and its main Release Notes in November.
const cpItems = [
  item(200, 'Release', 'Release 26.5 ClinicalPlatform'), item(201, 'Folder', 'Reports', { parentId: 200 }), item(202, 'Document', 'Release Notes 26.5', { parentId: 201, fields: { 'Custom.DocType': 'Release Notes', ...qa('2026-10-16T16:34:23Z') } }),
  item(400, 'Release', 'Release 26.7 ClinicalPlatform'), item(401, 'Folder', 'Plans', { parentId: 400 }), item(402, 'Document', 'Test Plan', { parentId: 401, fields: { 'Custom.DocType': 'Test Plan', ...qa('2026-10-11T08:00:00Z') } }),
  item(403, 'Folder', 'Reports', { parentId: 400 }), item(404, 'Document', 'Release Notes 26.7', { parentId: 403, fields: { 'Custom.DocType': 'Release Notes', ...qa('2026-11-04T08:00:00Z') } }),
]
const cpColumns = [{ ref: 'Custom.DocType', name: 'Type' }, ...slotColumns]
// IOCC: Patient Monitor 1.4 — Release Plan and Release Notes signed in October (Completed and Supported), a Verification
// Report in November; Gateway 2.0 — a Release Plan in October (Supported only).
const iocc = (id, title, approvalDate, group = 'Core') => item(id, 'Document', title, { areaPath: `DHP\\IOCC\\${group}`, approvalDate })
const ioccItems = [iocc(30, 'Patient Monitor v1.4 Release Plan', '2026-10-03T10:00:00Z'), iocc(31, 'Patient Monitor v1.4 Release Notes', '2026-10-21T10:00:00Z'), iocc(32, 'Patient Monitor v1.4 Verification Report', '2026-11-05T10:00:00Z'), iocc(33, 'Gateway v2.0 Release Plan', '2026-10-09T10:00:00Z', 'Mobile')]
// Content: one Azure DevOps release, and the model folders of the S&S IT export (group folder GRP-A at level 2).
const contentItems = [item(40, 'Document', 'Label Set ABC v4', { areaPath: 'DHP\\Content', approvalDate: '2026-10-08T10:00:00Z' })]
// Tool Validations, two queries: Minitab 21 — changed and signed in October; LabVIEW 2020 — changed in October, signed in November.
const tool = (id, title, changedDate) => item(id, 'Tool', title, { changedDate, fields: {} })
const toolItems = [tool(10, 'Minitab 21', '2026-10-05T10:00:00Z'), tool(11, 'LabVIEW 2020', '2026-10-30T10:00:00Z')]
const toolDocuments = [item(100, 'Document', 'Minitab 21 Validation Report', { parentId: 10, fields: qa('2026-10-20T09:00:00Z') }), item(101, 'Document', 'LabVIEW 2020 Report', { parentId: 11, fields: qa('2026-11-02T09:00:00Z') })]
// A custom stream by path: Gateway 2.1, a document in October and one in November.
const platformItems = [item(50, 'Document', 'Gateway Release Notes', { areaPath: 'DHP\\Gateway', iterationPath: 'DHP\\Release 2.1', approvalDate: '2026-10-05T10:00:00Z' }), item(51, 'Document', 'Gateway Plan', { areaPath: 'DHP\\Gateway', iterationPath: 'DHP\\Release 2.1', approvalDate: '2026-11-03T10:00:00Z' })]

const columns = ['Name', 'Location', 'Last Modified']
const row = (Name, Location, date) => ({ Name, Location, 'Last Modified': date })
// S&S IT: Remote Diagnostics 1.6 has documents dated in October (two) and November, 1.7 in November; a release whose
// name starts like a formula; the model folders counted for Content (not for S&S IT, CMR-11).
const snsRows = [
  row('Report', '/Products/Remote Diagnostics/1.6/DHF', '2026-10-02'), row('Plan', '/Products/Remote Diagnostics/1.6/DHF', '2026-10-14'), row('Summary', '/Products/Remote Diagnostics/1.6/DHF', '2026-11-01'),
  row('SRS', '/Products/Remote Diagnostics/1.7/DHF', '2026-11-03'),
  row('Sheet', '/Products/=cmd Tool/2.0/DHF', '2026-10-09'),
  row('Model plan', '/Models/GRP-A/Model X/1.0', '2026-10-06'), row('Model report', '/Models/GRP-A/Model X/1.0', '2026-10-12'), row('Model old', '/Models/GRP-A/Model X/1.0', '2026-12-01'),
]
const ecpRows = [row('Charter', 'Projects/123456 Patient Monitor Upgrade/Design Phase', '2026-10-07'), row('Plan', 'Projects/PJ-77 Lab Automation/DHF', '2026-11-12')]
const windchill = {
  views: [{ id: 'w1', name: 'S&S IT', exportFile: 'sns.csv', columns }, { id: 'w2', name: 'ECP', exportFile: 'ecp.csv', columns }],
  sources: [{ viewId: 'w1', name: 'S&S IT', fetchedAt: '2026-11-18T09:00:00Z', query: 'file:sns.csv', columns, rows: snsRows }, { viewId: 'w2', name: 'ECP', fetchedAt: '2026-11-19T09:00:00Z', query: 'file:ecp.csv', columns, rows: ecpRows }],
}
const full = {
  profiles: [{ id: 'dp', reason: 'DP', viewName: 'DP [Releases]', role: 'reference' }, { id: 'cp', reason: 'CP', role: 'reference' }, { id: 'io', reason: 'IOCC', role: 'reference' }, { id: 'ct', reason: 'Content', role: 'reference' }, { id: 'tv', reason: 'Tool Validations', role: 'reference' }, { id: 'tvd', reason: 'Tool Validations Documents', role: 'reference' }, { id: 'pl', reason: 'Platform', role: 'reference' }],
  state: {
    azureSources: [source('dp', dpItems), source('cp', cpItems, { columns: cpColumns }), source('io', ioccItems), source('ct', contentItems), source('tv', toolItems, { columns: [{ ref: 'System.Title', name: 'Title' }] }), source('tvd', toolDocuments, { columns: slotColumns }), source('pl', platformItems)],
    releaseSourceSettings: { modelReleases: { folders: ['GRP-A'] } },
    windchillSources: windchill.sources,
  },
  windchill,
}
// The second data set: Tool Validations from one query; CP and DP not set up with entered counts; IOCC set up but not
// fetched, with an entered Supported count only; Content not set up; no Windchill export imported.
const sparse = {
  profiles: [{ id: 'tv', reason: 'Tool Validations', role: 'reference' }, { id: 'io', reason: 'IOCC', role: 'reference' }],
  state: {
    azureSources: [source('tv', [item(60, 'Document', 'Minitab 21 Validation Report', { areaPath: 'DHP\\Tool Validations\\Minitab', approvalDate: '2026-10-05T10:00:00Z' }), item(61, 'Document', 'Polarion Validation Plan', { areaPath: 'DHP\\Tool Validations\\Polarion', approvalDate: '2026-10-06T10:00:00Z' })])],
    releaseSourceSettings: { countOverrides: { CP: { '2026-10': { completed: 3, supported: 5 } }, DP: { '2026-10': { completed: 2 } }, IOCC: { '2026-10': { supported: 4 } } } },
  },
  windchill: { views: [{ id: 'w1', name: 'S&S IT', exportFile: 'sns.csv', columns }], sources: [] },
}
const custom = [{ name: 'Platform', source: 'azure', rule: 'path', fuzzy: false, epics: [] }]
// The app sets the model folder filter from the shared settings (CMR-11: S&S IT leaves the model documents to Content).
const withSetup = (run) => { setCustomStreams(custom); setToolMasterList(undefined); setModelReleaseFilter({ level: 2, folders: ['GRP-A'] }); try { return run() } finally { setCustomStreams([]); setModelReleaseFilter(undefined) } }
const streamsOf = (data, month) => defaultStreamReleases(data.state, data.profiles, month, 'UTC')
const count = (rows, stream, kind) => rows.filter((entry) => entry.stream === stream && entry.kind === kind).length
// What the page shows for a month: the quadrant's numbers, and the Supported summary's line of a stream ([n]).

// Work items: Epic 900 with a Feature opened in October and closed in November, a User Story opened in November and
// finished without a Closed Date (counted by its last change, in December), a removed Feature (not counted); Epic 910
// with a Feature whose title starts like a formula; the absence Epic 999 with a Feature (left out); a Feature of
// September (another quarter).
const work = (id, workItemType, extra = {}) => ({ ...base, key: `o/p/${id}`, id, workItemType, title: `Item ${id}`, areaPath: 'DHP', url: `https://example.invalid/${id}`, state: 'Active', ...extra })
const items = [
  work(900, 'Epic', { title: 'Platform work' }), work(910, 'Epic', { title: 'Mobile work' }), work(999, 'Epic', { title: 'Absence' }),
  work(901, 'Feature', { parentId: 900, createdDate: '2026-10-03T10:00:00Z', closedDate: '2026-11-12T10:00:00Z', state: 'Closed' }),
  work(902, 'User Story', { parentId: 901, createdDate: '2026-11-04T10:00:00Z', changedDate: '2026-12-02T10:00:00Z', state: 'Closed' }),
  work(903, 'Feature', { parentId: 900, createdDate: '2026-10-05T10:00:00Z', state: 'Removed' }),
  work(911, 'Feature', { parentId: 910, title: '=HYPERLINK("https://example.invalid","x")', createdDate: '2026-12-01T10:00:00Z' }),
  work(990, 'Feature', { parentId: 999, createdDate: '2026-10-10T10:00:00Z' }),
  work(920, 'Feature', { parentId: 910, createdDate: '2026-09-10T10:00:00Z' }),
]
const q4 = ['2026-10', '2026-11', '2026-12'], q3 = ['2026-07', '2026-08', '2026-09']
const slices = (data, label, months) => ({ label, months, days: months.map(() => undefined), perMonth: months.map((month) => streamsOf(data, month)) })
const excluded = ['ECP']
const inputOf = (data, extra = {}) => ({ current: slices(data, 'Q4 2026', q4), previous: slices(data, 'Q3 2026', q3), windchill: data.windchill, profiles: data.profiles, items, absenceEpicId: 999, counted: (name) => isCounted(excluded, name), notCounted: excluded.map(streamLabel), made: new Date(2026, 11, 21, 9, 30), ...extra })
const sheetOf = (sheets, name) => sheets.find((sheet) => sheet.name === name).rows
// The rows of a Summary table: from its heading row to its Total row.
const tableOf = (rows, first) => { const start = rows.findIndex((row) => row[0] === first), end = rows.findIndex((row, index) => index > start && row[0] === 'Total'); return { head: rows[start], body: rows.slice(start + 1, end), total: rows[end] } }
const tile = (rows, label) => rows.find((row) => row[0] === label)

test('QV-105: the Data sheets add up to the Summary — per stream Completed and Supported rows of both periods, the tiles without the streams not counted, the Features and User Stories per Epic (TC-QV-95)', () => withSetup(() => {
  // Q4 against Q3 (nothing in Q3), and November–December against September–October (releases in both).
  for (const [L, P, now, before] of [['Q4 2026', 'Q3 2026', q4, q3], ['Nov–Dec 2026', 'Sep–Oct 2026', ['2026-11', '2026-12'], ['2026-09', '2026-10']]]) for (const data of [full, sparse]) {
    const input = inputOf(data, { current: slices(data, L, now), previous: slices(data, P, before) })
    const sheets = pulseWorkbookSheets(input)
    assert.deepEqual(sheets.map((sheet) => sheet.name), ['Summary', 'Releases data', 'Work items data'])
    const summary = sheetOf(sheets, 'Summary'), releases = sheetOf(sheets, 'Releases data'), workRows = sheetOf(sheets, 'Work items data')
    assert.deepEqual(releases[0], releaseDataHeadings)
    assert.deepEqual(workRows[0], workDataHeadings)
    const col = (name) => releaseDataHeadings.indexOf(name), wcol = (name) => workDataHeadings.indexOf(name)
    const releaseCount = (period, stream, kind, countedOnly = false) => releases.slice(1).filter((row) => row[col('Period')] === period && (stream == null || row[col('Stream')] === stream) && row[col('Counted as')] === kind && (!countedOnly || row[col('Counted')] === 'Counted')).length
    const table = tableOf(summary, 'Stream')
    assert.deepEqual(table.head.slice(0, 5), ['Stream', `Releases ${L}`, `Releases ${P}`, 'Change', `Documents / supported ${L}`])
    for (const row of table.body) {
      assert.equal(row[1], releaseCount(L, row[0], 'Completed'), `${row[0]} ${L}: Releases = its Completed rows`)
      assert.equal(row[2], releaseCount(P, row[0], 'Completed'), `${row[0]} ${P}: Releases = its Completed rows of that period`)
      assert.equal(row[3], row[1] - row[2])
      if (row[5] === 'Supported') assert.equal(row[4], releaseCount(L, row[0], 'Supported'), `${row[0]}: supported = its Supported rows`)
      assert.equal(row[6], row[0] === streamLabel('ECP') ? 'Not counted' : 'Counted')
    }
    // The table is the page's own (periodComparison), and the tiles leave the streams not counted out.
    const model = pulseWorkbookData(input)
    assert.deepEqual(table.body.map((row) => [row[0], row[1], row[2]]), model.rows.map((row) => [streamLabel(row.name), row.releases, row.previousReleases]))
    assert.equal(tile(summary, `Releases · ${L}`)[1], releaseCount(L, null, 'Completed', true), 'the tile = the Completed rows of the streams counted')
    assert.equal(table.total[1], tile(summary, `Releases · ${L}`)[1])
    assert.equal(table.total[2], releaseCount(P, null, 'Completed', true))
    assert.equal(tile(summary, 'Change')[1], table.total[1] - table.total[2])
    // Features and User Stories: the tiles and the per-Epic table are the Work items data rows.
    const workCount = (type, change, stream) => workRows.slice(1).filter((row) => row[wcol('Type')] === type && row[wcol('Counted as')] === change && (stream == null || row[wcol('Stream (Epic)')] === stream)).length
    assert.equal(tile(summary, 'Features closed')[1], workCount('Feature', 'Closed'))
    assert.equal(tile(summary, 'Features closed')[2], `${workCount('Feature', 'Opened')} opened`)
    assert.equal(tile(summary, 'User Stories closed')[1], workCount('User Story', 'Closed'))
    assert.equal(tile(summary, 'User Stories closed')[2], `${workCount('User Story', 'Opened')} opened`)
    const flow = tableOf(summary, 'Stream (Epic)')
    for (const row of flow.body) assert.deepEqual(row.slice(2), [workCount('Feature', 'Opened', row[0]), workCount('Feature', 'Closed', row[0]), workCount('User Story', 'Opened', row[0]), workCount('User Story', 'Closed', row[0])], row[0])
  }
  // Not 0 = 0: the full data set counts releases in both quarters, and in Q4 2 Features opened, 1 closed, 1 Story opened and closed.
  const summary = sheetOf(pulseWorkbookSheets(inputOf(full)), 'Summary')
  assert.ok(tile(summary, 'Releases · Q4 2026')[1] > 3)
  const later = sheetOf(pulseWorkbookSheets(inputOf(full, { current: slices(full, 'Nov–Dec 2026', ['2026-11', '2026-12']), previous: slices(full, 'Sep–Oct 2026', ['2026-09', '2026-10']) })), 'Summary')
  assert.ok(tile(later, 'Releases · Nov–Dec 2026')[1] > 0 && tableOf(later, 'Stream').total[2] > 0, 'both periods count releases')
  assert.ok(tableOf(summary, 'Stream').body.some((row) => row[0] === streamLabel('ECP') && row[1] > 0), 'ECP counts releases, left out of the tile')
  assert.deepEqual([tile(summary, 'Features closed').slice(1), tile(summary, 'User Stories closed').slice(1)], [[1, '2 opened'], [1, '1 opened']])
}))

test('QV-105: the Summary names the period, its dates and when it was made; dates are real dates; text is written as text, never as a formula; no period compared with — "—" and no rows (TC-QV-95)', async () => withSetup(async () => {
  const sheets = pulseWorkbookSheets(inputOf(full)), summary = sheetOf(sheets, 'Summary')
  assert.deepEqual(tile(summary, 'From')[1], { date: new Date(2026, 9, 1), time: false })
  assert.deepEqual(tile(summary, 'To')[1], { date: new Date(2026, 11, 31), time: false })
  assert.deepEqual(tile(summary, 'Compared from')[1], { date: new Date(2026, 6, 1), time: false })
  assert.deepEqual(tile(summary, 'Made on')[1], { date: new Date(2026, 11, 21, 9, 30), time: true })
  assert.equal(tile(summary, 'Streams not counted')[1], streamLabel('ECP'))
  assert.deepEqual(periodBounds({ months: ['2026-11', '2026-12'], days: [{ from: '2026-11-20', to: '2026-11-30' }, { from: '2026-12-01', to: '2026-12-05' }] }), { from: '2026-11-20', to: '2026-12-05' })
  const releases = sheetOf(sheets, 'Releases data'), col = (name) => releaseDataHeadings.indexOf(name)
  const remote = releases.find((row) => row[col('Release')] === 'Remote Diagnostics 1.6' && row[col('Period')] === 'Q4 2026')
  assert.equal(typeof remote[col('Counted on')], 'object', 'the date as a date')
  assert.equal(typeof remote[col('Data from')], 'object', 'the fetched time as a date-time')
  assert.equal(remote[col('Documents')], 3)
  const workRows = sheetOf(sheets, 'Work items data'), wcol = (name) => workDataHeadings.indexOf(name)
  // The Story finished without a Closed Date counts by its last change, and says so.
  const story = workRows.find((row) => row[wcol('ID')] === 902 && row[wcol('Counted as')] === 'Closed')
  assert.deepEqual([story[wcol('Closed Date')], story[wcol('Closed date from')], typeof story[wcol('Counted on')]], ['', 'Changed Date', 'object'])
  assert.deepEqual([story[wcol('Stream (Epic)')], story[wcol('Epic ID')]], ['Platform work', 900], 'the Epic of its stream, by the stream\'s key')
  // Written and read back: three sheets, numbers and dates as Excel reads them.
  const bytes = writeXlsx(sheets), back = await readXlsx(bytes)
  // CON-69: a release or a title that starts like a formula comes back unchanged (no apostrophe), and the written
  // sheets hold no formula at all — every text is an inline string, never an <f> element.
  assert.ok(back[1].rows.some((row) => /^=cmd Tool/.test(row[col('Release')] ?? '')), 'the =cmd release as written')
  assert.ok(back[2].rows.some((row) => row[wcol('Title')] === '=HYPERLINK("https://example.invalid","x")'), 'the =HYPERLINK title as written')
  const parts = [...(await unzip(bytes))].filter(([name]) => /^xl\/worksheets\/.*\.xml$/.test(name))
  assert.equal(parts.length, 3)
  for (const [name, xml] of parts) assert.doesNotMatch(new TextDecoder().decode(xml), /<f[\s>]/, `${name}: no formula`)
  assert.deepEqual(back.map((sheet) => sheet.name), ['Summary', 'Releases data', 'Work items data'])
  const backRemote = back[1].rows.find((row) => row[col('Release')] === 'Remote Diagnostics 1.6')
  assert.match(backRemote[col('Counted on')], /^2026-11-01/)
  assert.equal(back[0].rows.find((row) => row[0] === 'From')[1], '2026-10-01')
  // No period compared with (a PI without an earlier one): "—" in its place and no rows of it.
  const alone = pulseWorkbookSheets(inputOf(full, { previous: { label: 'the PI before', months: [], days: [], perMonth: [] }, previousWhy: 'No earlier PI with known dates.' }))
  const aloneSummary = sheetOf(alone, 'Summary')
  assert.deepEqual(tile(aloneSummary, 'Change').slice(1), ['—', 'No earlier PI with known dates.'])
  assert.ok(tableOf(aloneSummary, 'Stream').body.every((row) => row[2] === '—' && row[3] === '—'))
  assert.ok(sheetOf(alone, 'Releases data').slice(1).every((row) => row[col('Period')] === 'Q4 2026'))
  assert.equal(pulseWorkbookName('Q4 2026'), 'Pulse-Check-Q4-2026.xlsx')
  assert.equal(pulseWorkbookName('2026-11-20 to 2026-12-05'), 'Pulse-Check-2026-11-20-to-2026-12-05.xlsx')
}))
