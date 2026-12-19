import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { cachedRoles, navigate, openPage, startApp, text } from './helpers.mjs'
import { fakeGitHub } from './fakeGitHub.mjs'

// STR-25 (TC-STR-25, UAT): a copy of Digital Platform (Duplicate stream…) uses its OWN Epics and bulk creation Epic.
// The Tool Owner duplicates Digital Platform as "Service Platform [Pedestal]", sets the copy's Epics to match to the
// Pedestal Epic #300 (Edit) and its bulk creation Epic to #300 (Admin → Streams → Bulk creation). Digital Platform keeps
// the whole board and its own bulk Epic #100: on DP both releases are matched; on the copy only the release whose
// Feature is under #300, and Create Features works under Epic #300. GitHub, the on-prem DP query (read only) and
// dev.azure.com are mocked; nothing is created. Synthetic data only; every step waits for what it needs, never for a time.
let app
before(async () => { app = await startApp() })
after(async () => { await app.stop() })

const until = async (check, what) => { for (const end = Date.now() + 60000; Date.now() < end;) { if (await check()) return; await new Promise((resolve) => setTimeout(resolve, 50)) } assert.fail(`timed out waiting for ${what}`) }
const now = new Date()
const day = (days) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + days)).toISOString().slice(0, 10)
const releases = [{ id: 601, name: 'Viewer', release: '4.2', program: 'Imaging' }, { id: 602, name: 'Lab', release: '3.0', program: 'Care' }]
const dpRaw = (entry) => ({ id: entry.id, rev: 1, fields: { 'System.TeamProject': 'DP', 'System.WorkItemType': 'Release', 'System.Title': `${entry.name} ${entry.release}`, 'System.State': 'Active', 'System.AreaPath': 'DP', 'System.IterationPath': 'DP', 'Custom.PsName': entry.name, 'Custom.Release': entry.release, 'Custom.SourceProgram': entry.program, 'Custom.DRPEDate': `${day(30)}T00:00:00Z`, 'Custom.DDTDate': `${day(60)}T00:00:00Z`, 'Custom.DDTStatus': 'Planned' } })
const dpQuery = 'SELECT [System.Id], [System.Title], [Custom.PsName], [Custom.Release], [Custom.SourceProgram], [Custom.DRPEDate], [Custom.DDTDate], [Custom.DDTStatus] FROM WorkItems WHERE [System.WorkItemType] = \'Release\''
const dpFields = [['System.Id', 'ID'], ['System.Title', 'Title'], ['Custom.PsName', 'PsName'], ['Custom.Release', 'Release'], ['Custom.SourceProgram', 'SourceProgram'], ['Custom.DRPEDate', 'DRPEDate'], ['Custom.DDTDate', 'DDTDate'], ['Custom.DDTStatus', 'DDTStatus']]
function fakeDp(route) {
  const request = route.request(), path = decodeURIComponent(new URL(request.url()).pathname)
  const json = (body) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) })
  if (path.endsWith('/_apis/wit/fields')) return json({ value: dpFields.map(([referenceName, name]) => ({ referenceName, name })) })
  if (path.endsWith('/_apis/wit/wiql')) { const after = Number(/\[System\.Id\] > (\d+)/.exec(JSON.parse(request.postData() ?? '{}').query ?? '')?.[1] ?? 0); return json({ workItems: releases.filter((entry) => entry.id > after).map((entry) => ({ id: entry.id })) }) }
  if (path.endsWith('/_apis/wit/workitemsbatch')) { const ids = JSON.parse(request.postData() ?? '{}').ids ?? []; return json({ value: releases.filter((entry) => ids.includes(entry.id)).map(dpRaw) }) }
  return json({ value: [] })
}
// QMS-0025: Epic #100 (DP) with the Viewer Feature, Epic #300 (Pedestal) with the Lab Feature.
const twRaw = (id, type, title, parent) => ({ id, rev: 1, fields: { 'System.TeamProject': 'Quality', 'System.WorkItemType': type, 'System.Title': title, 'System.State': 'Active', 'System.AreaPath': 'Quality\\DP', 'System.IterationPath': 'Quality\\PI 1', ...(parent ? { 'System.Parent': parent } : {}) } })
const world = [twRaw(100, 'Epic', 'DP releases'), twRaw(300, 'Epic', 'Pedestal releases'), twRaw(201, 'Feature', 'Imaging | Viewer | 4.2', 100), twRaw(301, 'Feature', 'Care | Lab | 3.0', 300)]
function fakeAzure(route) {
  const request = route.request(), path = decodeURIComponent(new URL(request.url()).pathname)
  const json = (body) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) })
  if (path.endsWith('/_apis/work/teamsettings/teamfieldvalues')) return json({ field: { referenceName: 'System.AreaPath' }, values: [{ value: 'Quality\\DP', includeChildren: true }] })
  if (path.endsWith('/_apis/work/backlogs/Microsoft.EpicCategory/workItems')) return json({ workItems: [{ target: { id: 100 } }, { target: { id: 300 } }] })
  if (path.endsWith('/_apis/wit/workitemsbatch')) { const ids = JSON.parse(request.postData() ?? '{}').ids ?? []; return json({ value: world.filter((item) => ids.includes(item.id)) }) }
  if (path.endsWith('/_apis/wit/wiql')) {
    const query = JSON.parse(request.postData() ?? '{}').query ?? ''
    const one = /\[System\.Parent\] = (\d+)/.exec(query), many = /\[System\.Parent\] IN \(([\d,\s]+)\)/.exec(query)
    const parents = one ? [Number(one[1])] : (many?.[1] ?? '').split(',').map(Number), after = Number(/\[System\.Id\] > (\d+)/.exec(query)?.[1] ?? 0)
    return json({ workItems: world.filter((item) => parents.includes(item.fields['System.Parent']) && item.id > after).map((item) => ({ id: item.id })) })
  }
  return json({ value: [] })
}
const profiles = [
  { id: 'tw', url: 'https://dev.azure.com/example/Quality/_backlogs/backlog/Team%20A/Epics', token: 'x'.repeat(52), reason: 'QMS-0025', role: 'time-tracking', showInMenu: true, creatorEmail: 'lead@example.com' },
  { id: 'dp', url: 'https://azure.example.com/tfs/Collection/DP', baseUrl: 'https://azure.example.com/tfs', token: 'e2e-token-0123456789', reason: 'DP', viewName: 'DP', role: 'release-source', query: dpQuery, showInMenu: true },
]
const copyName = 'Service Platform [Pedestal]'

// A stream's Release page: fetch, All months, and each release's QMS-0025 match text by its name.
async function releasesOf(page, menuName) {
  await page.locator('.sidebar nav button').filter({ hasText: menuName }).first().click()
  await page.locator('.page-loading').waitFor({ state: 'detached' })
  const fetch = page.getByRole('button', { name: /^(Fetch|Refresh) from Azure$/ }).first()
  if (await fetch.count()) await fetch.click()
  await page.getByRole('radiogroup', { name: 'Show' }).getByRole('radio', { name: 'All months' }).click()
  const table = page.locator('.panel', { has: page.locator('h2', { hasText: /^Releases/ }) }).first()
  await table.locator('tbody tr', { hasText: 'Viewer' }).first().waitFor()
  await table.locator('tbody tr', { hasText: 'Lab' }).first().waitFor()
  const headers = (await table.locator('thead th').allInnerTexts()).map((label) => label.replace(/\s+/g, ' ').replace(/ ⓘ$/, '').trim().toLowerCase())
  const at = headers.indexOf('qms-0025 match')
  assert.ok(at >= 0, 'the QMS-0025 match column')
  const cell = async (name) => (await table.locator('tbody tr', { hasText: name }).first().locator('td').nth(at).innerText()).replace(/\s+/g, ' ').trim()
  return { table, viewer: await cell('Viewer'), lab: await cell('Lab') }
}

// The browser of these scenarios: the Tool Owner, Git storage on the fake repository, the QMS-0025 and DP connections
// with their PATs, and DP's bulk creation Epic #100. The "Get started" and failed-fetch pop-ups are answered whenever
// they are in the way.
async function open(bulk = { DP: 100 }) {
  const gh = fakeGitHub({ files: { 'access.json': cachedRoles('Tool Owner') } })
  const opened = await openPage(app, { width: 1440, height: 900, roles: true, init: ({ list, epics }) => {
    localStorage.setItem('demand-planning-git-storage-v1', JSON.stringify({ owner: 'example', repo: 'storage', branch: 'main', path: 'planning-data.json' }))
    localStorage.setItem('demand-planning-git-token-v1', 'test-token')
    localStorage.setItem('demand-planning-work-email-v1', 'lead@example.com')
    localStorage.setItem('demand-planning-azure-connection-profiles-v1', JSON.stringify(list))
    localStorage.setItem('demand-planning-bulk-epics-v1', JSON.stringify(epics))
  }, initArg: { list: profiles, epics: bulk } })
  const { page, context } = opened
  await context.route('https://api.github.com/**', gh.route)
  await context.route('https://dev.azure.com/**', fakeAzure)
  await context.route('https://azure.example.com/**', fakeDp)
  for (const title of ['Get started', 'Could not fetch from Azure DevOps']) {
    const dialog = page.getByRole('dialog').filter({ hasText: title })
    await page.addLocatorHandler(dialog, () => dialog.getByRole('button', { name: 'Close', exact: true }).last().click())
  }
  await page.reload()
  await page.locator('.sidebar nav').waitFor()
  await page.getByRole('button', { name: /^(Fetch|Refresh)/ }).first().waitFor()
  return { ...opened, gh }
}

test('TC-STR-25: a copy of Digital Platform matches in its own Epics and creates Features under its own bulk creation Epic', async () => {
  const { page, context, errors, gh } = await open()

  // Digital Platform: the whole board — both releases matched.
  const dp = await releasesOf(page, /(^|[^A-Za-z])Digital Platform$/)
  assert.match(dp.viewer, /Feature 201 100%/, 'DP: Viewer matched (Feature #201 under #100)')
  assert.match(dp.lab, /Feature 301 100%/, 'DP: Lab matched (Feature #301 under #300)')

  // Duplicate Digital Platform as Service Platform [Pedestal].
  await navigate(page, /Streams$/)
  const mapping = page.locator('.connection-panel', { hasText: 'STEP 2' })
  await until(async () => !(await mapping.getByRole('button', { name: '＋ Add stream…' }).isDisabled()), 'the streams file read')
  await mapping.getByRole('button', { name: 'More actions: Digital Platform' }).click()
  await page.getByRole('menuitem', { name: 'Duplicate stream…' }).click()
  const dialog = page.getByRole('dialog', { name: 'Duplicate stream Digital Platform' })
  await dialog.getByLabel('Name of the new stream').fill(copyName)
  await dialog.getByRole('button', { name: 'Duplicate stream', exact: true }).click()
  await dialog.waitFor({ state: 'detached' })
  // STR-26: the copy's row is shown as Digital Platform's — no badge, no rule line, Epics with Choose…, Edit / Remove in ⋯.
  const row = mapping.locator(`tr.stream-parent[data-stream="${copyName}"]`)
  await row.waitFor()
  const dpRow = mapping.locator('tr.stream-parent[data-stream="DP"]')
  assert.equal(await row.getByText('Added by the Tool Owner').count(), 0)
  assert.doesNotMatch(await text(row), /Duplicate of|Area\/Iteration path/)
  // STR-26: its source row still carries Digital Platform's rule text (readsLikeDp), not "Like Digital Platform".
  assert.match(await text(mapping.locator(`tr.stream-source[data-stream="${copyName}"]`).first()), /Digital Platform: its Release query, counted by its milestone dates/)
  assert.equal(await row.getByRole('button', { name: 'Edit', exact: true }).count(), 0, 'Edit is in ⋯, as on Digital Platform')
  await row.getByRole('button', { name: `More actions: ${copyName}`, exact: true }).click()
  for (const label of ['Edit…', 'Duplicate stream…', 'Remove…']) await page.getByRole('menuitem', { name: label, exact: true }).waitFor()
  await page.keyboard.press('Escape')
  assert.ok(await dpRow.count())
  if (process.env.E2E_SHOTS) await mapping.screenshot({ path: `${process.env.E2E_SHOTS}/stream-mapping-copy.png` })
  // STR-29, STR-30: Choose… on the copy's row opens the Epics pop-up itself — its own draft, with Cancel and Save Epics
  // to Git — and not the Edit dialog; Cancel drops the draft and writes nothing.
  await row.getByRole('button', { name: `Epics to match ${copyName} Features in`, exact: true }).click()
  const epics = page.getByRole('dialog', { name: `Epics to match ${copyName} Features in` })
  await epics.waitFor()
  assert.deepEqual((await epics.locator('.modal-actions button').allTextContents()).map((label) => label.trim()), ['Cancel', 'Save Epics to Git'])
  assert.equal(await page.getByRole('dialog', { name: `Edit stream “${copyName}”` }).count(), 0, 'Choose… opens the Epics pop-up, not the stream\'s Edit')
  await epics.locator('.modal-actions').getByRole('button', { name: 'Cancel' }).click()
  await epics.waitFor({ state: 'detached' })
  // Its Epics to match: Pedestal #300 only (⋯ → Edit… on its row, STR-17: the row carries one ⋯ and no Edit button).
  await row.getByRole('button', { name: `More actions: ${copyName}`, exact: true }).click()
  await page.getByRole('menuitem', { name: 'Edit…', exact: true }).click()
  const edit = page.getByRole('dialog', { name: `Edit stream “${copyName}”` })
  await edit.getByLabel('Other Epic IDs').fill('300')
  await edit.getByRole('button', { name: 'Save to Git' }).click()
  await edit.waitFor({ state: 'detached' })
  await until(() => JSON.parse(gh.files()['custom-streams.json'] ?? '{"streams":[]}').streams.some((entry) => entry.name === copyName && entry.copyOf === 'DP' && entry.epics?.join() === '300'), 'the copy with Epic #300 in Git')

  // Bulk creation: the copy has a row of its own; its shared Epic #300 is saved to Git.
  await page.getByRole('tab', { name: 'Bulk creation' }).click()
  const bulk = page.getByRole('table', { name: 'Bulk creation Epics' })
  const copyRow = bulk.locator('tbody tr', { hasText: copyName })
  await copyRow.getByLabel(`${copyName} shared bulk Epic`).fill('300')
  await copyRow.getByRole('button', { name: 'Save to Git' }).click()
  await until(async () => /#300 Pedestal releases/.test(await copyRow.innerText()), 'the copy\'s bulk Epic in use')
  assert.match(await text(bulk.locator('tbody tr', { hasText: /^Digital Platform/ }).first()), /#100 DP releases/, 'DP keeps its own bulk Epic')
  // STR-28: the copy has its own bulk creation dates and its own milestone Sprints — Off until a Tool Owner turns it on.
  await page.locator('.panel', { has: page.locator('h2', { hasText: `${copyName} bulk creation dates` }) }).first().waitFor()
  const sprints = page.locator('.panel', { has: page.locator('h2', { hasText: `${copyName} milestone Sprints` }) }).first()
  await sprints.waitFor()
  assert.match(await text(sprints), /Automatic updates\s*Off — preview only, nothing is written/i)
  await page.locator('.panel', { has: page.locator('h2', { hasText: /^Digital Platform milestone Sprints/ }) }).first().waitFor()

  // The copy: only the release whose Feature is under #300 is matched.
  const copy = await releasesOf(page, copyName)
  assert.match(copy.lab, /Feature 301 100%/, 'copy: Lab matched under #300')
  assert.doesNotMatch(copy.viewer, /Feature 201/, 'copy: Viewer\'s Feature is under #100, not one of the copy\'s Epics')
  // STR-27: the copy's Release page has Digital Platform's counts — Releases, Completed, Supported, What was counted.
  const counts = await text(page.locator('.release-counts').first())
  for (const part of ['Releases in', 'Completed', 'Supported', 'What was counted']) assert.ok(counts.includes(part), `the copy shows ${part}`)
  // Create Features on the copy works under Epic #300.
  await copy.table.locator('tbody tr', { hasText: 'Viewer' }).first().getByRole('checkbox').check()
  await page.getByRole('button', { name: /^Create Features \(1\)/ }).click()
  const create = page.getByRole('dialog').filter({ hasText: 'Under Epic #300' })
  await create.waitFor()
  assert.match(await text(create), /Pedestal releases/)
  assert.deepEqual(errors, [])
  await context.close()
})

// STR-25, STR-29, STR-30 (TC-STR-31): the Epics of a copy of Digital Platform chosen on its Stream mapping row —
// Choose… → tick → Save Epics to Git writes custom-streams.json once and keeps `copyOf`, so the copy still reads and
// counts as Digital Platform; Digital Platform's own Epics (the shared settings) are not touched, and its own pop-up
// keeps the built-in path: one Close, no Save and no limit.
test('TC-STR-31: the Epics of a copy of Digital Platform chosen from its Stream mapping row — the copy still counts as Digital Platform and Digital Platform\'s own Epics are unchanged', async () => {
  const name = 'DP copy'
  const { page, context, errors, gh } = await open()
  const streamsOf = () => JSON.parse(gh.files()['custom-streams.json'] ?? '{"streams":[]}').streams
  const entryOf = () => streamsOf().find((entry) => entry.name === name)

  // Duplicate Digital Platform (⋯ → Duplicate stream…).
  await navigate(page, /Streams$/)
  const mapping = page.locator('.connection-panel', { hasText: 'STEP 2' })
  await until(async () => !(await mapping.getByRole('button', { name: '＋ Add stream…' }).isDisabled()), 'the streams file read')
  await mapping.getByRole('button', { name: 'More actions: Digital Platform', exact: true }).click()
  await page.getByRole('menuitem', { name: 'Duplicate stream…', exact: true }).click()
  const duplicate = page.getByRole('dialog', { name: 'Duplicate stream Digital Platform' })
  await duplicate.getByLabel('Name of the new stream').fill(name)
  await duplicate.getByRole('button', { name: 'Duplicate stream', exact: true }).click()
  await duplicate.waitFor({ state: 'detached' })
  await until(() => entryOf()?.copyOf === 'DP', 'the copy saved to Git with copyOf')
  assert.equal('epics' in entryOf(), false, 'the copy starts on the whole board (Digital Platform chose no Epic)')

  // Its Epics to match cell, as a built-in stream's: Whole board with Choose….
  const row = mapping.locator(`tr.stream-parent[data-stream="${name}"]`)
  await row.waitFor()
  const cell = row.getByRole('button', { name: `Epics to match ${name} Features in`, exact: true })
  assert.match(await text(row), /Whole board/)
  await cell.click()
  const dialog = page.getByRole('dialog', { name: `Epics to match ${name} Features in` })
  const panel = dialog.locator('.feature-epics')
  await panel.waitFor()
  const box = panel.getByRole('checkbox', { name: /#300 Pedestal releases/ })
  await box.waitFor()
  assert.match(await text(panel), /Whole board \(no Epic chosen\)/)
  // Ticking holds a draft: nothing is written, and the row behind the pop-up still reads Whole board.
  const streamCommits = () => gh.writes.filter((entry) => entry.paths.includes('custom-streams.json'))
  const before = streamCommits().length
  await box.check()
  assert.match(await text(panel), /1 Epic chosen/)
  assert.equal(streamCommits().length, before, 'a tick writes nothing')
  assert.equal('epics' in entryOf(), false)
  // Save Epics to Git: one commit, naming the stream and what changed.
  await dialog.locator('.modal-actions').getByRole('button', { name: 'Save Epics to Git' }).click()
  await dialog.waitFor({ state: 'detached' })
  await until(() => entryOf()?.epics?.join() === '300', 'the Epics saved to custom-streams.json')
  assert.equal(entryOf().copyOf, 'DP', 'the copy stays a copy of Digital Platform (STR-25)')
  const commits = streamCommits().slice(before)
  assert.equal(commits.length, 1, 'one commit for the save')
  assert.deepEqual(commits[0].paths, ['custom-streams.json'], 'and it writes that file alone')
  assert.equal(commits[0].message.replace(/ \[by [^\]]+\]$/, ''), `Change stream: ${name} (Epics to match Features in)`)
  assert.match(await text(row), /1 Epic\b/, 'the row reads the Epics back')

  // Digital Platform is untouched: its own cell still reads Whole board, its pop-up keeps the built-in path (one
  // Close, no Save Epics to Git, no limit line), and no part of the planning data was written to Git.
  const dpRow = mapping.locator('tr.stream-parent[data-stream="DP"]')
  assert.match(await text(dpRow), /Whole board/)
  await dpRow.getByRole('button', { name: 'Epics to match Digital Platform Features in', exact: true }).click()
  const dpDialog = page.getByRole('dialog', { name: 'Epics to match Digital Platform Features in' })
  await dpDialog.locator('.feature-epics').waitFor()
  assert.deepEqual(await dpDialog.locator('.modal-actions button').allInnerTexts(), ['Close'], 'the built-in footer: one Close')
  assert.equal(await dpDialog.getByText('At most 100 Epics for this stream').count(), 0, 'no limit on the built-in path')
  await dpDialog.locator('.modal-actions').getByRole('button', { name: 'Close' }).click()
  await dpDialog.waitFor({ state: 'detached' })
  assert.deepEqual(gh.writes.filter((entry) => entry.paths.some((path) => path.startsWith('setup/'))), [], 'releaseSourceSettings.featureEpics is never written by an added stream\'s save')

  // The copy still reads its releases as Digital Platform does, and matches them in its own Epic #300 only.
  const copy = await releasesOf(page, name)
  assert.match(copy.lab, /Feature 301 100%/, 'the copy: Lab matched under its Epic #300')
  assert.doesNotMatch(copy.viewer, /Feature 201/, 'the copy: Viewer\'s Feature is under #100')
  // Digital Platform keeps the whole board: both releases matched.
  const dp = await releasesOf(page, /(^|[^A-Za-z])Digital Platform$/)
  assert.match(dp.viewer, /Feature 201 100%/)
  assert.match(dp.lab, /Feature 301 100%/)
  assert.deepEqual(errors, [])
  await context.close()
})
