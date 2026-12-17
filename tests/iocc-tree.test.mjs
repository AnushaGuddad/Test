import test from 'node:test'
import assert from 'node:assert/strict'
import { ioccTreeName, ioccTreeReport, ioccTreeSignatures, ioccTreeSignedText } from '../src/ioccTree.ts'
import { completedCount, countedRows, defaultStreamReleases, releaseDetailOf, supportedCount } from '../src/releaseOverview.ts'
import { monthReleaseRows } from '../src/pulseReleaseRows.ts'
import { packStreamsOf } from '../src/packInputs.ts'
import { meetingReleaseInputs } from '../src/piMeetingSources.ts'
import { profileForStream, defaultStreams, setCustomStreams } from '../src/streams.ts'

// QV-90…QV-94: Interoperability counted from a release tree query — CP's tree walk and QA/QE signature rule, Completed
// when every document under the release is signed (the month of the last first signature). Synthetic data only.
const columns = [1, 2].flatMap((slot) => [{ ref: `Custom.ApproverName${slot}`, name: `ApproverName${slot}` }, { ref: `Custom.ApproverFunction${slot}`, name: `ApproverFunction${slot}` }, { ref: `Custom.ApproverApprovalDate${slot}`, name: `ApproverApprovalDate${slot}` }])
const base = { assignedTo: '', areaPath: 'DHP\\IOCC', iterationPath: 'DHP', tags: '', organization: 'o', project: 'p', syncedAt: '' }
const item = (id, parentId, workItemType, title, fields = {}) => ({ ...base, key: `o/p/${id}`, id, parentId, workItemType, title, state: 'Approved', url: `https://example.invalid/${id}`, fields })
const qa = (date, slot = 1, role = 'QAQE for Software') => ({ [`Custom.ApproverName${slot}`]: 'Ana Costa', [`Custom.ApproverFunction${slot}`]: role, [`Custom.ApproverApprovalDate${slot}`]: date })
const tree = () => [
  // Mobile 2.3.1: three documents; the last first signature on 3 November — Completed in November, Supported in Oct and Nov.
  item(100, undefined, 'Release', 'Mobile Release 2.3.1'), item(101, 100, 'Folder', 'Plans'),
  item(102, 101, 'Document', 'Release Plan', qa('2026-10-05T09:00:00Z')),
  item(103, 101, 'Artifact', 'Test Report', { ...qa('2026-10-20T09:00:00Z'), ...qa('2026-11-10T09:00:00Z', 2) }),
  item(104, 100, 'Artifact Review', 'Review record', qa('2026-11-03T09:00:00Z')),
  // Gateway 1.0: one of two documents signed (a non-QA/QE approval on the other): Supported, never Completed.
  item(200, undefined, 'Release', 'Gateway Release 1.0'), item(201, 200, 'Document', 'Release Notes', qa('2026-10-12T09:00:00Z')),
  item(202, 200, 'Document', 'Verification Report', qa('2026-10-13T09:00:00Z', 1, 'Product Owner')),
  // Bridge 4.2: a nested Release container — its document belongs to the nested release, not to Bridge.
  item(300, undefined, 'Release', 'Bridge 4.2'), item(301, 300, 'Folder', 'Reports'), item(302, 301, 'Document', 'Release Notes', qa('2026-10-25T09:00:00Z')),
  item(310, 300, 'Release', 'Bridge Patch 4.2.1'), item(311, 310, 'Document', 'Patch Notes'),
  // Empty 9.9: only folders (one with a QA/QE approval): no documents, never Completed and never Supported.
  item(400, undefined, 'Release', 'Empty 9.9'), item(401, 400, 'Folder', 'Odd folder', qa('2026-10-02T09:00:00Z')),
]

test('QV-90, QV-91: a release tree — each Release container once, Supported with a QA/QE signature in the month (TC-QV-75)', () => {
  const read = ioccTreeSignatures(tree(), columns)
  assert.deepEqual([...read.documents].map(([id, documents]) => [id, documents.map((document) => document.id)]), [[100, [102, 103, 104]], [200, [201, 202]], [300, [302]], [310, [311]], [400, []]], 'every work item except folders and nested Release containers, under its nearest Release')
  const october = ioccTreeReport(read, '2026-10')
  assert.deepEqual(october.rows.map((row) => row.container.id).sort(), [100, 200, 300], 'Supported in October: a QA/QE signature under the release; a folder approval does not count')
  assert.equal(october.supported, 3)
  assert.deepEqual(ioccTreeReport(read, '2026-11').rows.map((row) => row.container.id), [100])
  assert.deepEqual(ioccTreeReport(read, '2026-12').rows, [])
})

test('QV-92: Completed in the month the last document got its first QA/QE signature; partial approval is not Completed (TC-QV-76)', () => {
  const read = ioccTreeSignatures(tree(), columns)
  const october = ioccTreeReport(read, '2026-10'), november = ioccTreeReport(read, '2026-11')
  const row = (report, id) => report.rows.find((entry) => entry.container.id === id)
  assert.equal(row(october, 100).completed, false, 'Mobile: the review record is signed only in November')
  assert.equal(ioccTreeSignedText(row(october, 100)), '2 of 3 documents QA/QE-signed')
  assert.deepEqual([row(november, 100).completed, row(november, 100).completedDate, ioccTreeSignedText(row(november, 100))], [true, '2026-11-03T09:00:00Z', '3 of 3 documents QA/QE-signed'], 'the last first signature (3 Nov), not a later second signature (10 Nov)')
  assert.equal(row(october, 200).completed, false, 'Gateway: one document without a QA/QE signature')
  assert.equal(row(october, 300).completed, true, 'Bridge: its only document signed; the nested patch release is its own')
  assert.deepEqual([october.completed, november.completed], [1, 1])
  assert.equal(ioccTreeReport(read, 'all').rows.filter((entry) => entry.completed).length, 2, 'All months: the fully approved releases')
  assert.deepEqual(ioccTreeName('Mobile Release 2.3.1'), { name: 'Mobile', release: '2.3.1', label: 'Mobile 2.3.1' })
  assert.deepEqual(ioccTreeName('Empty'), { name: 'Empty', release: '', label: 'Empty' })
})

const source = (connectionId, items, extra = {}) => ({ connectionId, name: connectionId, role: 'reference', organization: 'o', project: 'p', query: 'q', fetchedAt: '2026-11-20T08:00:00Z', items, ...extra })
const treeQuery = 'SELECT [System.Id] FROM WorkItemLinks WHERE [Source].[System.WorkItemType] = \'Release\' MODE (Recursive)'

test('QV-90, QV-93: Pulse Check and every count follow the tree; a flat IOCC query keeps the title rule (TC-QV-77)', () => {
  const profiles = [{ id: 'flat', reason: 'IOCC', role: 'reference', query: 'SELECT [System.Id] FROM WorkItems' }, { id: 'tree', reason: 'IOCC Tree', viewName: 'IOCC', role: 'reference', query: treeQuery }]
  const flatItems = [{ ...item(900, undefined, 'Document', 'Patient Monitor Release Notes 1.4'), areaPath: 'DHP\\IOCC\\Core', approvalDate: '2026-11-05T10:00:00Z' }]
  const state = { azureSources: [source('flat', flatItems), source('tree', tree(), { columns })] }
  assert.equal(profileForStream(defaultStreams.find((stream) => stream.name === 'IOCC'), profiles).id, 'tree', 'the tree connection is IOCC’s, as for CP')
  const november = defaultStreamReleases(state, profiles, '2026-11', 'UTC').find((stream) => stream.name === 'IOCC')
  assert.deepEqual([completedCount(november), supportedCount(november)], [1, 1])
  assert.deepEqual(november.releases.map((entry) => [entry.name, entry.release]), [['Mobile', '2.3.1']])
  assert.deepEqual(releaseDetailOf(november.releases[0]).details, [{ text: '3 of 3 documents QA/QE-signed', date: '2026-11-03T09:00:00Z' }])
  const rows = monthReleaseRows(defaultStreamReleases(state, profiles, '2026-10', 'UTC'), { views: [], sources: [] }, '2026-10', profiles).filter((entry) => entry.stream === 'IOCC')
  assert.ok(rows.length >= 3, 'Counted releases rows from the tree')
  // The Monthly pack and the PI Review Meeting's release inputs (Insights read the same streams) count the tree.
  const pack = packStreamsOf(state, profiles, { views: [], sources: [] }, '2026-11').find((entry) => entry.name === 'IOCC')
  assert.deepEqual([pack.releases, pack.supported], [['Mobile 2.3.1'], 1])
  const had = 'localStorage' in globalThis
  if (!had) globalThis.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} }
  let meeting
  try { meeting = meetingReleaseInputs(['IOCC'], ['2026-10', '2026-11'], state, profiles, { schema: 1, kind: 'epic-setup', lists: [], epics: [] }).find((entry) => entry.stream === 'IOCC') } finally { if (!had) delete globalThis.localStorage }
  assert.deepEqual(meeting.releases.map((entry) => [entry.name, entry.release, entry.month]), [['Bridge', '4.2', '2026-10'], ['Mobile', '2.3.1', '2026-11']])
  // Only the flat connection: the title rule, unchanged.
  const flat = defaultStreamReleases({ azureSources: [source('flat', flatItems)] }, profiles.slice(0, 1), '2026-11', 'UTC').find((stream) => stream.name === 'IOCC')
  assert.deepEqual([completedCount(flat), supportedCount(flat), flat.titles[0].release], [1, 1, 'Release Notes signed'])
})

test('QV-94: a custom stream “Like IOCC” with a tree query is counted by the tree too (TC-QV-78)', () => {
  setCustomStreams([{ name: 'Gateways', rule: 'iocc', source: 'azure' }])
  try {
    const profiles = [{ id: 'gw', reason: 'Gateways', role: 'reference', query: treeQuery }]
    const october = defaultStreamReleases({ azureSources: [source('gw', tree(), { columns })] }, profiles, '2026-10', 'UTC').find((stream) => stream.name === 'Gateways')
    assert.deepEqual([completedCount(october), supportedCount(october)], [1, 3])
    assert.deepEqual(october.releases.map((entry) => entry.name), ['Bridge'])
  } finally { setCustomStreams([]) }
})

test('QV-95: the Release page\'s "Counted as" column and the Counted releases rows for IOCC from the tree, as CP (TC-QV-80)', () => {
  const profiles = [{ id: 'tree', reason: 'IOCC Tree', viewName: 'IOCC', role: 'reference', query: treeQuery }]
  const state = { azureSources: [source('tree', tree(), { columns })] }
  const october = defaultStreamReleases(state, profiles, '2026-10', 'UTC').find((stream) => stream.name === 'IOCC')
  // One counted release per Release container, keyed and joined by the container's ID, Completed as the tile counts it.
  assert.deepEqual(october.counted.map((entry) => [entry.key, entry.label, entry.completed, entry.ids]).sort((a, b) => a[0].localeCompare(b[0])), [['100', 'Mobile 2.3.1', false, [100]], ['200', 'Gateway 1.0', false, [200]], ['300', 'Bridge 4.2', true, [300]]])
  assert.equal(october.counted.length, supportedCount(october), 'every counted release is Supported')
  assert.equal(october.counted.filter((entry) => entry.completed).length, completedCount(october), 'the Completed ones = the Completed tile')
  // The Releases table's rows (the tree report) join one to one; nothing is missing.
  const report = ioccTreeReport(ioccTreeSignatures(tree(), columns), '2026-10')
  const { byRow, missing } = countedRows(october.counted, report.rows, (row) => String(row.container.id), (row) => [row.container.id])
  assert.deepEqual(report.rows.map((row) => [row.container.id, byRow.get(String(row.container.id))]).sort(), [[100, 'supported'], [200, 'supported'], [300, 'completed']])
  assert.deepEqual(missing, [])
  // A counted release without a row of its own is reported, not dropped.
  assert.deepEqual(countedRows(october.counted, report.rows.filter((row) => row.container.id !== 300), (row) => String(row.container.id), (row) => [row.container.id]).missing.map((entry) => entry.label), ['Bridge 4.2'])
  // Pulse Check's Counted releases rows carry the container's ID and its https link, as CP's Release-container rows.
  const rows = monthReleaseRows(defaultStreamReleases(state, profiles, '2026-10', 'UTC'), { views: [], sources: [] }, '2026-10', profiles).filter((entry) => entry.stream === 'IOCC')
  assert.deepEqual(rows.map((entry) => [entry.kind, entry.release, entry.id, entry.url]).sort((a, b) => `${a[0]}${a[2]}`.localeCompare(`${b[0]}${b[2]}`)), [['Completed', 'Bridge 4.2', 300, 'https://example.invalid/300'], ['Supported', 'Mobile 2.3.1', 100, 'https://example.invalid/100'], ['Supported', 'Gateway 1.0', 200, 'https://example.invalid/200'], ['Supported', 'Bridge 4.2', 300, 'https://example.invalid/300']])
})

test('QV-96: a Date range (or a PI’s own dates) counts the tree by UTC day, as CP — Supported by a signature on a day of the range, Completed when the last first signature is (TC-QV-81)', () => {
  const read = ioccTreeSignatures(tree(), columns)
  const ids = (report) => report.rows.map((row) => [row.container.id, row.completed]).sort((a, b) => a[0] - b[0])
  // 1–15 Oct: Mobile (Release Plan 5 Oct) and Gateway (Release Notes 12 Oct); Bridge's only signature (25 Oct) is outside.
  const early = ioccTreeReport(read, '2026-10', { from: '2026-10-01', to: '2026-10-15' })
  assert.deepEqual(ids(early), [[100, false], [200, false]])
  assert.deepEqual([early.supported, early.completed], [2, 0])
  assert.equal(ioccTreeSignedText(early.rows.find((row) => row.container.id === 100)), '1 of 3 documents QA/QE-signed', 'n of m by the range’s last day')
  // 16–31 Oct: Mobile (Test Report 20 Oct) and Bridge, Completed on 25 Oct.
  const late = ioccTreeReport(read, '2026-10', { from: '2026-10-16', to: '2026-10-31' })
  assert.deepEqual(ids(late), [[100, false], [300, true]])
  // 1–2 Nov: nothing signed; 3 Nov: Mobile's last first signature — Completed that day, not on 10 Nov (a second signature).
  assert.deepEqual(ioccTreeReport(read, '2026-11', { from: '2026-11-01', to: '2026-11-02' }).rows, [])
  assert.deepEqual(ids(ioccTreeReport(read, '2026-11', { from: '2026-11-03', to: '2026-11-03' })), [[100, true]])
  assert.deepEqual(ids(ioccTreeReport(read, '2026-11', { from: '2026-11-10', to: '2026-11-30' })), [[100, false]], 'Supported by the second signature, Completed earlier')
  // Pulse Check's streams take the range the same way (defaultStreamReleases(…, range)); the whole month equals no range.
  const profiles = [{ id: 'tree', reason: 'IOCC Tree', viewName: 'IOCC', role: 'reference', query: treeQuery }]
  const state = { azureSources: [source('tree', tree(), { columns })] }
  const stream = (month, range) => defaultStreamReleases(state, profiles, month, 'UTC', range).find((entry) => entry.name === 'IOCC')
  const firstHalf = stream('2026-10', { from: '2026-09-20', to: '2026-10-15' })
  assert.deepEqual([completedCount(firstHalf), supportedCount(firstHalf), firstHalf.counted.map((entry) => entry.key).sort()], [0, 2, ['100', '200']])
  const secondHalf = stream('2026-10', { from: '2026-10-16', to: '2026-11-15' })
  assert.deepEqual([completedCount(secondHalf), supportedCount(secondHalf), secondHalf.releases.map((entry) => entry.name)], [1, 2, ['Bridge']])
  const whole = stream('2026-10', { from: '2026-10-01', to: '2026-10-31' }), none = stream('2026-10')
  assert.deepEqual([completedCount(whole), supportedCount(whole)], [completedCount(none), supportedCount(none)])
})

test('QV-97: the dashboard data sources — IOCC (tree and title rule) and “Like IOCC”: a release Completed in the month is not also Supported in it; Supported in an earlier month of the period is not Supported either; in a period without its Completed month it is (TC-QV-82)', async () => {
  const { releaseCountsOf, releaseRows, supportedOnly } = await import('../src/dashboardSources.ts')
  const none = { views: [], sources: [] }
  const supportedOf = (stream) => releaseRows(['m'], () => [stream]).filter((row) => row.cells['rl-status'] === 'Supported').map((row) => row.cells['rl-release'])
  const counted = (stream, month) => monthReleaseRows([supportedOnly(stream)], none, month).map((row) => `${row.kind} ${row.release}`)
  // The tree: October — Bridge 4.2 Completed (and signed), Mobile and Gateway only Supported; November — Mobile Completed.
  const profiles = [{ id: 'tree', reason: 'IOCC', role: 'reference', query: treeQuery }]
  const state = { azureSources: [source('tree', tree(), { columns })] }
  const october = defaultStreamReleases(state, profiles, '2026-10', 'UTC').find((stream) => stream.name === 'IOCC')
  assert.deepEqual([completedCount(october), supportedCount(october)], [1, 3], 'the Release page and Pulse Check keep QV-91 (Supported includes Completed)')
  assert.deepEqual(releaseCountsOf(october), { completed: 1, supported: 2 })
  assert.deepEqual(supportedOf(october).sort(), ['Gateway 1.0', 'Mobile 2.3.1'])
  assert.deepEqual(counted(october, '2026-10').filter((entry) => entry.includes('Bridge')), ['Completed Bridge 4.2'])
  const november = defaultStreamReleases(state, profiles, '2026-11', 'UTC').find((stream) => stream.name === 'IOCC')
  assert.deepEqual(releaseCountsOf(november), { completed: 1, supported: 0 }, 'Mobile: Completed in November, Supported in October and November — Completed only in November')
  assert.deepEqual(counted(november, '2026-11'), ['Completed Mobile 2.3.1'])
  assert.ok(supportedOf(october).includes('Mobile 2.3.1'), 'a period of October alone: Supported (not Completed in it)')
  // A period of October and November: Mobile is Completed in it — no Supported row in October either.
  const period = (months) => releaseRows(months, (month) => [month === '2026-10' ? october : november]).map((row) => `${row.cells['rl-month'].slice(0, 7)} ${row.cells['rl-status']} ${row.cells['rl-release']}`).sort()
  assert.deepEqual(period(['2026-10', '2026-11']), ['2026-10 Completed Bridge 4.2', '2026-10 Supported Gateway 1.0', '2026-11 Completed Mobile 2.3.1'])
  assert.equal(october.supported, 3, 'the cached stream is not changed')
  // The title rule (a flat query): Release Notes signed — Completed and Supported on the page, Completed only here.
  const flatItems = [{ ...item(900, undefined, 'Document', 'Patient Monitor Release Notes 1.4'), areaPath: 'DHP\\IOCC\\Core', approvalDate: '2026-11-05T10:00:00Z' }, { ...item(901, undefined, 'Document', 'Infusion Hub Release Plan 2.0'), areaPath: 'DHP\\IOCC\\Core', approvalDate: '2026-11-06T10:00:00Z' }]
  const flatProfiles = [{ id: 'flat', reason: 'IOCC', role: 'reference', query: 'SELECT [System.Id] FROM WorkItems' }]
  const flat = defaultStreamReleases({ azureSources: [source('flat', flatItems)] }, flatProfiles, '2026-11', 'UTC').find((stream) => stream.name === 'IOCC')
  assert.deepEqual([completedCount(flat), supportedCount(flat)], [1, 2])
  assert.deepEqual(releaseCountsOf(flat), { completed: 1, supported: 1 })
  assert.deepEqual(counted(flat, '2026-11').map((entry) => entry.split(' ')[0]), ['Completed', 'Supported'])
  // A custom stream “Like IOCC” follows the same rule.
  setCustomStreams([{ name: 'Gateways', rule: 'iocc', source: 'azure' }])
  try {
    const gateways = defaultStreamReleases({ azureSources: [source('gw', tree(), { columns })] }, [{ id: 'gw', reason: 'Gateways', role: 'reference', query: treeQuery }], '2026-10', 'UTC').find((stream) => stream.name === 'Gateways')
    assert.deepEqual(releaseCountsOf(gateways), { completed: 1, supported: 2 })
  } finally { setCustomStreams([]) }
})
