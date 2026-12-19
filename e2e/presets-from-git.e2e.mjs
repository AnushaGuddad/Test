import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { cachedRoles, navigate, openPage, startApp, text } from './helpers.mjs'
import { fakeGitHub } from './fakeGitHub.mjs'
import { connectionPresetsFile, exampleCollection } from '../tests/fixtures/connectionPresets.mjs'

// TC-CON-160: the team's connection presets are company-internal, so they are not in the source code: the app reads
// them at start from the private Git storage (connection-presets.json, next to custom-streams.json). With the file,
// Admin → Streams → Stream mapping offers Set up for the preset of each built-in stream; without it there are no
// presets and the app still works. GitHub is mocked; Azure DevOps answers nothing. Synthetic data only; every step
// waits for what it needs, never for a time.
let app
before(async () => { app = await startApp() })
after(async () => { await app.stop() })

const until = async (check, what) => { for (const end = Date.now() + 60000; Date.now() < end;) { const value = await check(); if (value) return value; await new Promise((resolve) => setTimeout(resolve, 50)) } throw new Error(`Timed out waiting for ${what}`) }
const mappingPanel = (page) => page.locator('.connection-panel', { hasText: 'STEP 2' })
const streamRow = (page, name) => mappingPanel(page).locator('tbody tr').filter({ has: page.locator('td:first-child', { hasText: new RegExp(`^${name}\\b`) }) }).first()

async function open(files) {
  const gh = fakeGitHub({ files: { 'access.json': cachedRoles('Tool Owner'), ...files } })
  const { page, context, errors } = await openPage(app, { width: 1440, height: 1000, roles: true, init: () => {
    localStorage.setItem('demand-planning-git-storage-v1', JSON.stringify({ owner: 'example', repo: 'storage', branch: 'main', path: 'planning-data.json' }))
    localStorage.setItem('demand-planning-git-token-v1', 'test-token')
    localStorage.setItem('demand-planning-work-email-v1', 'owner@example.com')
  } })
  // The reads of connection-presets.json that GitHub has answered.
  const presetReads = { count: 0 }
  await context.route('https://api.github.com/**', async (route) => {
    const read = /\/contents\/connection-presets\.json$/.test(new URL(route.request().url()).pathname) && route.request().method() === 'GET'
    await gh.route(route)
    if (read) presetReads.count += 1
  })
  await context.route('https://dev.azure.com/**', (route) => route.fulfill({ status: 401, contentType: 'application/json', body: '{}' }))
  for (const title of ['Get started', 'Could not fetch from Azure DevOps']) {
    const dialog = page.getByRole('dialog').filter({ hasText: title })
    await page.addLocatorHandler(dialog, () => dialog.getByRole('button', { name: 'Close', exact: true }).last().click())
  }
  await page.reload()
  await page.locator('.sidebar nav').waitFor()
  await until(() => presetReads.count > 0, 'the read of connection-presets.json at start')
  return { page, errors, presetReads }
}

test('TC-CON-160: the connection presets come from connection-presets.json in Git storage — Admin → Streams → Stream mapping offers Set up for a preset', async () => {
  const { page, errors } = await open({ 'connection-presets.json': connectionPresetsFile() })
  await navigate(page, /Streams$/)
  await mappingPanel(page).locator('thead').waitFor()
  // DP has no connection here: its row offers Set up for the DP preset read from Git, on the preset's (synthetic) server.
  const dp = streamRow(page, 'DP')
  await dp.getByRole('button', { name: 'Set up', exact: true }).waitFor()
  assert.match(await text(dp), new RegExp(exampleCollection), 'the row names where the preset reads')
  for (const name of ['CP', 'IOCC', 'Content']) await streamRow(page, name).getByRole('button', { name: 'Set up', exact: true }).waitFor()
  assert.deepEqual(errors, [])
})

test('TC-CON-160: without the file the app has no presets and still works', async () => {
  const { page, errors, presetReads } = await open({})
  assert.ok(presetReads.count > 0, 'the file was looked for')
  await navigate(page, /Streams$/)
  await mappingPanel(page).locator('thead').waitFor()
  // The built-in streams are listed, with nothing to set up from a preset.
  await streamRow(page, 'DP').waitFor()
  assert.equal(await mappingPanel(page).getByRole('button', { name: 'Set up', exact: true }).count(), 0, 'no preset to set up')
  assert.doesNotMatch(await text(mappingPanel(page)), new RegExp(exampleCollection))
  assert.deepEqual(errors, [])
})
