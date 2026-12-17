import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { loadSample, navigate, openPage, rolesFile, startApp, text } from './helpers.mjs'

// Everything on My dashboard follows "Assigned to = Me" (MYD-37…MYD-40) against a mocked GitHub and the synthetic
// sample: a Pivot table over Azure DevOps work by Assigned to shows only my own row — in the block editor's preview
// too —, a KPI tile over Releases per stream stays team-wide and says so, and the same saved block shows another person
// their own rows (TC-MYD-22, TC-MYD-23).
let app
before(async () => { app = await startApp() })
after(async () => { await app.stop() })

const signIn = (email) => {
  localStorage.setItem('demand-planning-git-storage-v1', JSON.stringify({ owner: 'example', repo: 'storage', branch: 'main', path: 'planning-data.json' }))
  localStorage.setItem('demand-planning-git-token-v1', 'test-token')
  localStorage.setItem('demand-planning-work-email-v1', email)
}
async function mockGitHub(context, files) {
  await context.route('https://dev.azure.com/**', (route) => route.fulfill({ status: 401, contentType: 'application/json', body: '{}' }))
  await context.route('https://api.github.com/**', (route) => {
    const request = route.request(), url = new URL(request.url())
    const json = (body, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) })
    if (url.pathname === '/repos/example/storage') return json({ permissions: { push: true } })
    if (url.pathname === '/repos/example/storage/commits') return json([])
    if (url.pathname === '/repos/example/storage/branches/main') return json({ name: 'main' })
    const match = /^\/repos\/example\/storage\/contents\/(.*)$/.exec(url.pathname)
    if (!match) return json({ message: 'Not Found' }, 404)
    const path = decodeURIComponent(match[1])
    if (request.method() === 'PUT') return json({ message: 'Invalid request' }, 422)
    if (path === 'access.json') return json(rolesFile('Tool Owner'))
    if (files[path] != null) return json({ type: 'file', encoding: 'base64', content: Buffer.from(files[path]).toString('base64'), sha: `s${files[path].length}` })
    return json({ message: 'Not Found' }, 404)
  })
}
async function open(email, files) {
  const { page, context, errors } = await openPage(app, { init: signIn, initArg: email })
  await mockGitHub(context, files)
  const guide = page.getByRole('dialog').filter({ hasText: 'Could not fetch from Azure DevOps' })
  await page.addLocatorHandler(guide, async () => { await guide.getByRole('button', { name: 'Close', exact: true }).last().click() })
  await page.reload()
  await page.locator('.sidebar nav').waitFor()
  await loadSample(page)
  await navigate(page, 'My dashboard')
  await page.locator('.content').getByRole('heading', { name: /^My hours · / }).waitFor()
  return { page, context, errors }
}
const panel = (page, title) => page.locator('.content .dsh-block', { has: page.locator('h2', { hasText: title }) })
const tile = (page, title) => page.locator('.content .my-dash-tile', { has: page.locator('span', { hasText: title }) })
const quiet = (errors) => errors.filter((entry) => !/401|Unauthorized/.test(entry))
const pivotRows = async (pivot) => (await pivot.locator('table tbody tr').allInnerTexts()).map((row) => row.replace(/\s+/g, ' ').trim())

test('TC-MYD-22, TC-MYD-23: My dashboard follows Assigned to = Me — a work-items block shows only my rows, a release block says it is team-wide, the same block shows another person their own', async () => {
  const { page, context, errors } = await open('ana.costa@example.com', {})
  await page.getByRole('button', { name: '＋ Add block…' }).click()
  const dialog = page.getByRole('dialog', { name: 'Add a block' })
  await dialog.waitFor()
  await dialog.getByLabel('Title').fill('Work by person')
  await dialog.getByRole('radio', { name: 'Pivot table', exact: true }).check()
  const pick = dialog.getByLabel('Data source')
  await pick.selectOption({ label: await pick.locator('option', { hasText: 'Azure DevOps work' }).first().textContent() })
  await dialog.getByLabel('Rows by').selectOption({ label: 'Assigned to (Dropdown)' })
  await dialog.getByLabel('Period filter on').selectOption({ value: '' })
  // MYD-40: the editor says the rows are mine, and its preview lists no one else.
  await dialog.getByText(/Only yours: the rows whose Assigned to is you \(\d+ of \d+\)\./).waitFor()
  assert.equal((await text(dialog)).includes('Ben Okafor'), false, 'no other person in the preview')
  await dialog.getByRole('button', { name: 'Add block' }).click()
  await dialog.waitFor({ state: 'detached' })
  const pivot = panel(page, 'Work by person')
  await pivot.locator('table tbody tr').first().waitFor()
  const mine = await pivotRows(pivot)
  assert.match(mine[0], /^Ana Costa \d+$/)
  assert.ok(mine.every((row) => /^(Ana Costa|Total) \d+$/.test(row)), `only my row: ${mine.join(' | ')}`)

  // MYD-38: a source without a person field stays team-wide and says so (not a warning).
  await page.getByRole('button', { name: '＋ Add block…' }).click()
  await dialog.waitFor()
  await dialog.getByLabel('Title').fill('Releases (team)')
  await dialog.getByRole('radio', { name: 'KPI tile', exact: true }).check()
  await pick.selectOption({ label: await pick.locator('option', { hasText: 'Releases per stream' }).first().textContent() })
  await dialog.getByText('Team-wide: this source has no Assigned To.').waitFor()
  await dialog.getByRole('button', { name: 'Add block' }).click()
  await dialog.waitFor({ state: 'detached' })
  await tile(page, 'Releases (team)').getByRole('note').filter({ hasText: 'Team-wide: this source has no Assigned To' }).waitFor()
  assert.equal(await tile(page, 'Releases (team)').locator('.notice').count(), 0, 'no warning')
  assert.deepEqual(quiet(errors), [])

  // MYD-37, MYD-01: the block stores the rule, not a name — another person with the same saved block sees their own rows.
  const kept = await page.evaluate(() => localStorage.getItem('demand-planning-views-v1:ana.costa@example.com'))
  assert.match(kept, /Work by person/)
  assert.equal(/Ana Costa/i.test(kept), false, 'no resolved name saved in the block')
  await context.close()
  const ben = await open('ben.okafor@example.com', { 'personal-views/ben.okafor@example.com.json': kept })
  const his = panel(ben.page, 'Work by person')
  await his.locator('table tbody tr').first().waitFor()
  const rows = await pivotRows(his)
  assert.match(rows[0], /^Ben Okafor \d+$/)
  assert.ok(rows.every((row) => /^(Ben Okafor|Total) \d+$/.test(row)), `only Ben's row: ${rows.join(' | ')}`)
  assert.deepEqual(quiet(ben.errors), [])
  await ben.context.close()
})
