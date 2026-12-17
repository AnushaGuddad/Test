import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { infoText, navigate, openPage, startApp, text } from './helpers.mjs'
import { seedState } from '../src/seed.ts'

// QV-90…QV-93 (TC-QV-79 UAT): Interoperability with a release tree query (FROM WorkItemLinks) is counted by its Release
// containers — Supported with a QA/QE signature in the month, Completed when every document under the release is
// QA/QE-signed, in the month of the last of those first signatures. Synthetic data only; nothing leaves the machine.
// Every step waits for what it needs, never for a time.
let app
before(async () => { app = await startApp() })
after(async () => { await app.stop() })

const base = { state: 'Approved', assignedTo: '', areaPath: 'DHP\\IOCC', iterationPath: 'DHP', tags: '', organization: 'o', project: 'p', syncedAt: '' }
const item = (id, parentId, workItemType, title, fields = {}) => ({ ...base, key: `o/p/${id}`, id, parentId, workItemType, title, url: `https://tfs.example.invalid/DHP/_workitems/edit/${id}`, fields })
const qa = (date, role = 'QAQE for Software') => ({ 'Custom.ApproverName1': 'Ana Costa', 'Custom.ApproverFunction1': role, 'Custom.ApproverApprovalDate1': date })
const treeQuery = "SELECT [System.Id] FROM WorkItemLinks WHERE [Source].[System.WorkItemType] = 'Release' MODE (Recursive)"
const state = {
  ...seedState,
  azureSources: [{ connectionId: 'io', name: 'io', role: 'reference', organization: 'o', project: 'p', query: treeQuery, fetchedAt: '2026-11-20T08:00:00Z', items: [
    // Mobile 2.3.1: both documents QA/QE-signed in November — Completed and Supported in November.
    item(100, undefined, 'Release', 'Mobile Release 2.3.1'), item(101, 100, 'Folder', 'Plans'), item(102, 101, 'Document', 'Release Plan', qa('2026-11-02T09:00:00Z')), item(103, 100, 'Artifact', 'Test Report', qa('2026-11-12T09:00:00Z')),
    // Gateway 1.0: one of two documents QA/QE-signed in November — Supported, not Completed.
    item(200, undefined, 'Release', 'Gateway Release 1.0'), item(201, 200, 'Document', 'Release Notes', qa('2026-11-05T09:00:00Z')), item(202, 200, 'Document', 'Verification Report', qa('2026-11-06T09:00:00Z', 'Product Owner')),
  ] }],
}
const profiles = [{ id: 'io', url: 'https://tfs.example.invalid/tfs/DHP/Project/_queries/query/io', reason: 'IOCC', query: treeQuery, token: 'x'.repeat(52), role: 'reference', baseUrl: 'https://tfs.example.invalid/tfs/DHP' }]

test('TC-QV-79: Interoperability with a release tree — the tiles count each Release container once, Completed only when every document is QA/QE-signed; ⓘ What was counted names the release-tree rule', async () => {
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
  assert.deepEqual(tiles, [['Releases in November 2026', '2'], ['Completed', '1'], ['Supported', '2']], 'two Release containers signed in November, one fully approved')
  const button = counts.getByRole('button', { name: /What was counted/ })
  await button.hover()
  const tip = page.getByRole('tooltip')
  await tip.waitFor()
  assert.match(await text(tip), /Rule in use: release tree — all documents QA\/QE-signed/)
  assert.match(await text(tip), /Every document under the release .*QA\/QE-signed, the last of those first signatures in the month/)
  await page.keyboard.press('Escape')
  // The Releases table: one row per Release container with its documents signed of total.
  const panel = page.locator('.panel').filter({ has: page.locator('h2', { hasText: /^Releases/ }) }).first()
  await panel.locator('tbody tr').first().waitFor()
  const body = await text(panel.locator('tbody'))
  assert.match(body, /Mobile 2\.3\.1 .*2 of 2 .*Completed/)
  assert.match(body, /Gateway 1\.0 .*1 of 2/)
  // QV-95: the "Counted as" column, as on CP — and the Completed tile filters the table to the Completed releases.
  assert.match(body, /Mobile 2\.3\.1 .*Completed.*\bCompleted\b/)
  assert.match(body, /Gateway 1\.0 .*1 of 2.*Supported/)
  await counts.getByRole('button', { name: 'Show only the Completed releases in the Releases table' }).click()
  await panel.locator('.counted-filter', { hasText: 'Showing: Completed' }).waitFor()
  await panel.locator('tbody tr', { hasText: 'Gateway 1.0' }).waitFor({ state: 'detached' })
  assert.deepEqual(await panel.locator('tbody tr').evaluateAll((rows) => rows.map((row) => /Mobile 2\.3\.1/.test(row.textContent))), [true], 'only the Completed release')
  await panel.getByRole('button', { name: 'Clear' }).click()
  await panel.locator('tbody tr', { hasText: 'Gateway 1.0' }).waitFor()
  assert.match(await infoText(page, panel), /Rule in use: release tree — all documents QA\/QE-signed/)
  assert.deepEqual(errors, [])
  await context.close()
})
