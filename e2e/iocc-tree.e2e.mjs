import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { infoText, navigate, openPage, startApp, text } from './helpers.mjs'
import { seedState } from '../src/seed.ts'

// QV-90…QV-93, QV-98 (TC-QV-79 UAT): Interoperability with a release tree query (FROM WorkItemLinks) is counted by its
// releases — Supported with a QA/QE signature on a Document or Artifact in the month (QV-103), Completed
// when its Release Notes or Verification Report is QA/QE-signed in the month (unsigned Tasks or other documents do not
// block it), with the Type of Release from the Area Path. Synthetic data only; nothing leaves the machine.
// Every step waits for what it needs, never for a time.
let app
before(async () => { app = await startApp() })
after(async () => { await app.stop() })

const base = { state: 'Approved', assignedTo: '', areaPath: 'DHP\\IOCC', iterationPath: 'DHP', tags: '', organization: 'o', project: 'p', syncedAt: '' }
const item = (id, parentId, workItemType, title, fields = {}, areaPath = 'DHP\\IOCC\\Core') => ({ ...base, areaPath, key: `o/p/${id}`, id, parentId, workItemType, title, url: `https://tfs.example.invalid/DHP/_workitems/edit/${id}`, fields })
const qa = (date, role = 'QAQE for Software') => ({ 'Custom.ApproverName1': 'Ana Costa', 'Custom.ApproverFunction1': role, 'Custom.ApproverApprovalDate1': date })
const treeQuery = "SELECT [System.Id] FROM WorkItemLinks WHERE [Source].[System.WorkItemType] = 'Release' MODE (Recursive)"
const state = {
  ...seedState,
  azureSources: [{ connectionId: 'io', name: 'io', role: 'reference', organization: 'o', project: 'p', query: treeQuery, fetchedAt: '2026-11-20T08:00:00Z', items: [
    // Mobile 2.3.1 (Core): Release Notes QA/QE-signed in November — Completed although a Task and the Test Report are unsigned.
    item(100, undefined, 'Release', 'Mobile Release 2.3.1'), item(101, 100, 'Folder', 'Plans'), item(102, 101, 'Document', 'Release Plan', qa('2026-11-02T09:00:00Z')), item(103, 100, 'Artifact', 'Test Report'),
    item(104, 100, 'Document', 'Release Notes', qa('2026-11-12T09:00:00Z')), item(105, 100, 'Task', 'Write the notes'),
    // Gateway 1.0 (Gateway): its Verification Report approved by a non-QA/QE role only — Supported by the plan, not Completed.
    item(200, undefined, 'Release', 'Gateway Release 1.0', {}, 'DHP\\IOCC\\Gateway'), item(201, 200, 'Document', 'Release Plan', qa('2026-11-05T09:00:00Z')), item(202, 200, 'Document', 'Verification Report', qa('2026-11-06T09:00:00Z', 'Product Owner')),
  ] }],
}
const profiles = [{ id: 'io', url: 'https://tfs.example.invalid/tfs/DHP/Project/_queries/query/io', reason: 'IOCC', query: treeQuery, token: 'x'.repeat(52), role: 'reference', baseUrl: 'https://tfs.example.invalid/tfs/DHP' }]

test('TC-QV-79: Interoperability with a release tree — the tiles count each Release container once, Completed by a QA/QE-signed Release Notes or Verification Report, the Release type from the Area Path; ⓘ What was counted names the release-tree rule', async () => {
  const { page, context, errors } = await openPage(app, { roles: true, initArg: { state, profiles }, init: (data) => {
    if (sessionStorage.getItem('iocc-tree')) return
    localStorage.setItem('demand-planning-mvp-v1', JSON.stringify(data.state))
    localStorage.setItem('demand-planning-azure-connection-profiles-v1', JSON.stringify(data.profiles))
    sessionStorage.setItem('iocc-tree', 'seeded')
  } })
  await navigate(page, 'Pulse Check')
  await page.locator('header.topbar input[type=month]').fill('2026-11')
  await page.locator('.sidebar nav .nav-section', { hasText: 'RELEASE DETAILS' }).locator('button', { hasText: 'Interoperability' }).first().click()
  await page.locator('.page-loading').waitFor({ state: 'detached' }).catch(() => {})
  const counts = page.locator('.release-counts')
  await counts.waitFor()
  const tiles = await counts.locator('.metric-grid article').evaluateAll((articles) => articles.map((article) => [article.querySelector('span').textContent.trim(), article.querySelector('strong').textContent.trim()]))
  assert.deepEqual(tiles, [['Releases in November 2026', '2'], ['Completed', '1'], ['Supported', '2']], 'two Release containers signed in November, one with its Release Notes signed')
  const button = counts.getByRole('button', { name: /What was counted/ })
  await button.hover()
  const tip = page.getByRole('tooltip')
  await tip.waitFor()
  assert.match(await text(tip), /Rule in use: release tree — Release Notes or Verification Report QA\/QE-signed/)
  assert.match(await text(tip), /Release Notes or Verification Report under the release signed by QA\/QE in the month/)
  await page.keyboard.press('Escape')
  // The Releases table: one row per Release container with its documents signed of total.
  const panel = page.locator('.panel').filter({ has: page.locator('h2', { hasText: /^Releases/ }) }).first()
  await panel.locator('tbody tr').first().waitFor()
  const body = await text(panel.locator('tbody'))
  assert.match(body, /Mobile 2\.3\.1 .*2\.3\.1.*2 of 3 .*Core.*Completed/)
  assert.match(body, /Gateway 1\.0 .*1\.0.*1 of 2 .*Gateway/)
  // QV-95: the "Counted as" column, as on CP — and the Completed tile filters the table to the Completed releases.
  assert.match(body, /Mobile 2\.3\.1 .*Completed.*\bCompleted\b/)
  assert.match(body, /Gateway 1\.0 .*1 of 2.*Supported/)
  await counts.getByRole('button', { name: 'Show only the Completed releases in the Releases table' }).click()
  await panel.locator('.counted-filter', { hasText: 'Showing: Completed' }).waitFor()
  await panel.locator('tbody tr', { hasText: 'Gateway 1.0' }).waitFor({ state: 'detached' })
  assert.deepEqual(await panel.locator('tbody tr').evaluateAll((rows) => rows.map((row) => /Mobile 2\.3\.1/.test(row.textContent))), [true], 'only the Completed release')
  await panel.getByRole('button', { name: 'Clear' }).click()
  await panel.locator('tbody tr', { hasText: 'Gateway 1.0' }).waitFor()
  assert.match(await infoText(page, panel), /Rule in use: release tree — Release Notes or Verification Report QA\/QE-signed/)
  assert.deepEqual(errors, [])
  await context.close()
})

// QV-99 (TC-QV-84): the IOCC naming patterns name the tree's releases by the Release container's title (the built-in
// "*Conformance Verification {*}"), the version kept; the Completed and the Supported row of a release carry one label.
const patternState = {
  ...seedState,
  azureSources: [{ connectionId: 'io', name: 'io', role: 'reference', organization: 'o', project: 'p', query: treeQuery, fetchedAt: '2026-11-20T08:00:00Z', items: [
    item(300, undefined, 'Release', 'Conformance Verification Bridge 4.2'), item(301, 300, 'Document', 'Release Notes', qa('2026-11-04T09:00:00Z')),
    item(310, undefined, 'Release', 'Conformance Verification Bridge 4.3', {}, 'DHP\\IOCC'), item(311, 310, 'Document', 'Release Plan', qa('2026-11-05T09:00:00Z'), 'DHP\\IOCC'),
  ] }],
}

test('TC-QV-84: Interoperability with a release tree — the naming patterns name the releases by the container’s title, the version kept; Pulse Check’s Counted releases show one label for the Completed and the Supported row of a release', async () => {
  const { page, context, errors } = await openPage(app, { roles: true, initArg: { state: patternState, profiles }, init: (data) => {
    if (sessionStorage.getItem('iocc-tree-patterns')) return
    localStorage.setItem('demand-planning-mvp-v1', JSON.stringify(data.state))
    localStorage.setItem('demand-planning-azure-connection-profiles-v1', JSON.stringify(data.profiles))
    sessionStorage.setItem('iocc-tree-patterns', 'seeded')
  } })
  await navigate(page, 'Pulse Check')
  await page.locator('header.topbar input[type=month]').fill('2026-11')
  await page.getByRole('tab', { name: /^Current month releases ·/ }).click()
  const counted = page.locator('.panel').filter({ has: page.locator('h2', { hasText: /^Counted releases · November 2026/ }) }).first()
  await counted.locator('tbody tr', { hasText: 'Bridge 4.3' }).waitFor()
  const bridge = await counted.locator('tbody tr').evaluateAll((rows) => rows.map((row) => row.textContent.replace(/\s+/g, ' ')).filter((row) => /Bridge 4\.2/.test(row)))
  assert.equal(bridge.length, 2, 'Bridge 4.2: one Completed and one Supported row')
  for (const row of bridge) assert.match(row, /Core Bridge 4\.2/, 'the same label, the Type of Release in front, on both rows')
  assert.match(await text(counted.locator('tbody')), /Conformance Verification Bridge 4\.3/, 'another version of the same pattern: a release of its own, typed by the pattern’s group')
  await page.locator('.sidebar nav .nav-section', { hasText: 'RELEASE DETAILS' }).locator('button', { hasText: 'Interoperability' }).first().click()
  await page.locator('.page-loading').waitFor({ state: 'detached' }).catch(() => {})
  const panel = page.locator('.panel').filter({ has: page.locator('h2', { hasText: /^Releases/ }) }).first()
  await panel.locator('tbody tr', { hasText: 'Bridge 4.3' }).waitFor()
  const body = await text(panel.locator('tbody'))
  assert.match(body, /Bridge 4\.2 .*4\.2.*Core.*Completed/)
  assert.match(body, /Bridge 4\.3 .*4\.3.*Conformance Verification/)
  assert.match(await infoText(page, panel), /naming patterns on the release item’s title/)
  assert.deepEqual(errors, [])
  await context.close()
})

// QV-103 (TC-QV-93): production's tree — a Release "Image Guided Therapy: IGT Systems" without a version holds the real
// releases as versioned Folders. The Folders are the releases; the container is not listed; its own document is one data
// issue line; a Compliance Certification branch and a signed Artifact Review are ignored.
const igt = (id, parentId, workItemType, title, fields = {}, areaPath = 'DHP\\IOCC\\IGT') => item(id, parentId, workItemType, title, fields, areaPath)
const cc = 'DHP\\IOCC\\ComplianceCertification'
const versionedState = {
  ...seedState,
  azureSources: [{ connectionId: 'io', name: 'io', role: 'reference', organization: 'o', project: 'p', query: treeQuery, fetchedAt: '2026-12-20T08:00:00Z', items: [
    igt(655820, undefined, 'Release', 'Image Guided Therapy: IGT Systems'), igt(655821, 655820, 'Document', 'IGT Product Overview', qa('2026-12-01T09:00:00Z')),
    igt(655830, 655820, 'Folder', 'IGT 2.3'), igt(655831, 655830, 'Folder', 'Reports'), igt(655832, 655831, 'Document', 'Release Notes', qa('2026-12-03T09:00:00Z')), igt(655833, 655830, 'Document', 'Release Plan', qa('2026-12-02T09:00:00Z')),
    igt(655840, 655820, 'Folder', 'IGT 2.4'), igt(655841, 655840, 'Document', 'Release Plan', qa('2026-12-05T09:00:00Z')), igt(655842, 655840, 'Artifact', 'Test Report'), igt(655843, 655840, 'Artifact Review', 'Review record', qa('2026-12-06T09:00:00Z')),
    item(655900, undefined, 'Release', 'IGT Compliance', {}, cc), item(655901, 655900, 'Folder', 'IGT CC 2.3', {}, cc), item(655902, 655901, 'Document', 'Release Notes', qa('2026-12-04T09:00:00Z'), cc),
  ] }],
}

test('TC-QV-93: Interoperability with a release tree — an unversioned Release container over versioned Folders: the Folders are the releases, the container is not listed, Compliance Certification and Artifact Reviews are not counted', async () => {
  const { page, context, errors } = await openPage(app, { roles: true, initArg: { state: versionedState, profiles }, init: (data) => {
    if (sessionStorage.getItem('iocc-tree-versioned')) return
    localStorage.setItem('demand-planning-mvp-v1', JSON.stringify(data.state))
    localStorage.setItem('demand-planning-azure-connection-profiles-v1', JSON.stringify(data.profiles))
    sessionStorage.setItem('iocc-tree-versioned', 'seeded')
  } })
  await navigate(page, 'Pulse Check')
  await page.locator('header.topbar input[type=month]').fill('2026-12')
  await page.locator('.sidebar nav .nav-section', { hasText: 'RELEASE DETAILS' }).locator('button', { hasText: 'Interoperability' }).first().click()
  await page.locator('.page-loading').waitFor({ state: 'detached' }).catch(() => {})
  const counts = page.locator('.release-counts')
  await counts.waitFor()
  const tiles = await counts.locator('.metric-grid article').evaluateAll((articles) => articles.map((article) => [article.querySelector('span').textContent.trim(), article.querySelector('strong').textContent.trim()]))
  assert.deepEqual(tiles, [['Releases in December 2026', '2'], ['Completed', '1'], ['Supported', '2']], 'IGT 2.3 and IGT 2.4; not the container, not Compliance Certification')
  const panel = page.locator('.panel').filter({ has: page.locator('h2', { hasText: /^Releases/ }) }).first()
  await panel.locator('tbody tr', { hasText: 'IGT 2.4' }).waitFor()
  const rows = await panel.locator('tbody tr').evaluateAll((list) => list.map((row) => [...row.cells].map((cell) => cell.textContent.trim()).join(' ; ')))
  assert.equal(rows.length, 2, 'one row per versioned Folder')
  assert.match(rows.find((row) => /IGT 2\.3/.test(row)), /IGT 2\.3 ; 2\.3 ; .* ; 2 of 2 ; IGT ; 655830 ; Completed/)
  assert.match(rows.find((row) => /IGT 2\.4/.test(row)), /IGT 2\.4 ; 2\.4 ; .* ; 1 of 2 ; IGT ; 655840 ; /, 'the Artifact Review is not a document')
  const body = await text(panel.locator('tbody'))
  assert.doesNotMatch(body, /Image Guided Therapy|655820|IGT CC|655901/)
  assert.equal(await panel.locator('a[href$="/655830"]').count(), 1, 'the Container column links the versioned Folder')
  const issues = page.locator('.notice', { hasText: 'data issue' }).first()
  await issues.waitFor()
  assert.match(await issues.textContent(), /1 data issue to check/)
  await issues.locator('summary').click()
  await issues.locator('li', { hasText: '1 document under no versioned Release or Folder; not counted: 655821.' }).waitFor()
  assert.match(await infoText(page, panel), /the lowest Release or Folder whose title holds a version/)
  assert.match(await infoText(page, panel), /Compliance Certification is not counted/)
  assert.deepEqual(errors, [])
  await context.close()
})
