import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { navigate, startApp, text } from './helpers.mjs'
import { fakeGitHub } from './fakeGitHub.mjs'
import { serializeAccess } from '../src/access.ts'
import { planningData } from '../src/gitStorage.ts'
import { planningParts, splitPlanning } from '../src/planningSplit.ts'

// Baselines removed (NAV-63, CON-159, GIT-03; TC-NAV-63, TC-CON-129, UAT): the menu, Home, the page search and Role
// rights no longer show it; a pin, a page count and the access.json rights of it kept from an earlier version are left
// out without an error; the baseline rules and release scopes in the Git data repository (e2e/fakeGitHub.mjs) stay as
// they are, for older app versions (LIM-730). Synthetic data only; every step waits for what it needs, never for a time.
let app
before(async () => { app = await startApp() })
after(async () => { await app.stop() })

const lead = 'ana.costa@example.com'
// access.json as an earlier version wrote it: the Baselines area and its action given and denied.
const policy = () => JSON.stringify({ schema: 1, permissions: 17, defaultRole: 'Team Member', roles: {
  'Tool Owner': { areas: ['overview', 'baselines', 'snapshots', 'health', 'docs'], actions: ['baselines.edit', 'access.manage', 'access.viewAs', 'people.edit', 'storage.shared'] },
  'Team Member': { areas: ['overview', 'docs'], actions: [], deny: ['baselines'] },
}, members: { [lead]: ['Tool Owner'] } })
// The planning data as part files, with the baseline rules and release scopes an earlier version saved.
const parts = splitPlanning(planningData({
  baselineRules: [{ stream: 'CP', hoursPerUnit: 2, baseUnits: 14, driver: 'assets', unitsPerDriver: 11 }],
  releaseScopes: [{ release: 'CP | Example | v1.0', stream: 'CP', history: [{ at: '2026-10-01T00:00:00Z', drivers: { assets: 8 }, reason: 'Initial scope' }] }],
  resourceProfiles: { 'Ana Costa': { region: 'Netherlands', role: 'Lead' } },
}))
const planningFiles = Object.fromEntries(planningParts.map(({ part, file }) => [`setup/${file}`, parts[part]]))
// My personal views as an earlier version saved them: Baselines pinned beside Snapshots.
const views = () => JSON.stringify({ schema: 1, kind: 'personal-views', sections: {}, menu: { pinned: ['baselines', 'snapshots'], hidden: [] }, filters: {} })
const repository = () => fakeGitHub({ files: { 'access.json': policy(), ...planningFiles, [`personal-views/${lead}.json`]: views() } })

async function open(gh) {
  const context = await app.browser.newContext({ viewport: { width: 1300, height: 1000 } })
  await context.addInitScript((work) => {
    localStorage.setItem('demand-planning-setup-guide-v1', 'dismissed')
    localStorage.setItem('demand-planning-git-storage-v1', JSON.stringify({ owner: 'example', repo: 'storage', branch: 'main', path: 'planning-data.json' }))
    localStorage.setItem('demand-planning-git-token-v1', 'test-token')
    localStorage.setItem('demand-planning-work-email-v1', work)
    localStorage.setItem('demand-planning-my-name-v1', 'Ana Costa')
    // A page count kept from an earlier version (NAV-45).
    localStorage.setItem('demand-planning-usage-v1', JSON.stringify({ enabled: true, counts: { baselines: 9, snapshots: 2 } }))
  }, lead)
  await context.route('https://dev.azure.com/**', (route) => route.fulfill({ status: 401, contentType: 'application/json', body: '{}' }))
  await context.route('https://api.github.com/**', gh.route)
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  const slowdown = Number(process.env.E2E_CPU_SLOWDOWN ?? 1)
  if (slowdown > 1) await (await context.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: slowdown })
  const guide = page.getByRole('dialog').filter({ hasText: 'Could not fetch from Azure DevOps' })
  await page.addLocatorHandler(guide, () => guide.getByRole('button', { name: 'Close', exact: true }).last().click())
  await page.goto(app.url)
  await page.locator('.sidebar nav').waitFor()
  return { page, context, errors }
}
const quiet = (errors) => errors.filter((entry) => !/401|Unauthorized/.test(entry))
const labels = async (page, heading) => (await page.locator('.sidebar nav .nav-section', { has: page.locator('.nav-group', { hasText: heading }) }).locator('.nav-items button').allInnerTexts()).map((entry) => entry.replace(/^\s*\S+\s*/u, '').replace(/\s+/g, ' ').trim())

test('TC-NAV-63: no Baselines in the menu, on Home, in the page search or Role rights — an old pin, page count and right of it are left out; the baseline data stays in Git', async () => {
  const gh = repository()
  const { page, context, errors } = await open(gh)
  // Step 1: the pins come from the personal views in Git: Snapshots shows, the Baselines pin falls away.
  await page.locator('.sidebar .nav-pinned button', { hasText: 'Snapshots' }).waitFor()
  assert.deepEqual(await labels(page, 'PINNED'), ['Snapshots'], 'the Baselines pin falls away')
  assert.deepEqual(await labels(page, 'DATA & GOVERNANCE'), ['Snapshots', 'Backlog Health', 'Documentation'])
  assert.equal(await page.locator('.sidebar nav button', { hasText: 'Baselines' }).count(), 0)
  // Step 2: Home has no Planning & Baselines tile, and the page search finds nothing.
  await page.locator('.sidebar nav button', { hasText: 'Home' }).first().click()
  await page.locator('.home-tile-title').first().waitFor()
  const titles = (await page.locator('.home-tile-title').allInnerTexts()).map((entry) => entry.trim())
  assert.ok(titles.includes('Snapshots & Documents') && !titles.some((title) => /baseline/i.test(title)), `no Baselines tile: ${titles.join(', ')}`)
  await page.getByLabel('Search pages').fill('baselines')
  assert.match(await text(page.locator('.home')), /Nothing matches “baselines”/)
  await page.getByLabel('Search pages').fill('')
  // Step 3: Role rights lists neither the Baselines area nor Edit baselines; the other rights of the old file are kept.
  await navigate(page, 'People & access')
  await page.getByRole('tablist', { name: 'Sections' }).getByRole('tab', { name: 'Role rights' }).click()
  const matrix = page.locator('table.access-matrix')
  await matrix.waitFor()
  assert.doesNotMatch(await text(matrix), /Baselines|Edit baselines/)
  assert.equal(await page.getByLabel('Tool Owner: Edit roles and members (Role rights)').inputValue(), 'allow', 'the rest of the old file is read')
  // Step 4: nothing of the baseline data was written or removed; the files are as an older app saved them.
  assert.equal(gh.writes.filter((entry) => entry.paths.some((path) => /baseline-rules|release-scopes/.test(path))).length, 0)
  assert.equal(gh.read('setup/baseline-rules.json'), planningFiles['setup/baseline-rules.json'])
  assert.equal(gh.read('setup/release-scopes.json'), planningFiles['setup/release-scopes.json'])
  assert.deepEqual(quiet(errors), [])
  await context.close()
})
