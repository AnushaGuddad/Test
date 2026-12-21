import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { seedState } from '../src/seed.ts'
import { connectionPresetsFixture as connectionPresets } from '../tests/fixtures/connectionPresets.mjs'
import { infoText, navigate, openPage, startApp } from './helpers.mjs'

// CAP-91…CAP-93 (TC-CAP-62): Team Capacity → Show: Date range — the figures of the range are the sums of its months, a
// partial month counts its working days in the range, the month view stays as before. Synthetic data only. Every step
// waits for what it needs, never for a time (CI-12). E2E_SHOTS=<folder>: a screenshot of the page in a Date range.
let app
before(async () => { app = await startApp() })
after(async () => { await app.stop() })

const shots = process.env.E2E_SHOTS || ''
const preset = connectionPresets.find((entry) => entry.key === 'time-writing-cloud')
const scope = { organization: preset.organization, project: preset.project, team: preset.team }
const year = new Date().getFullYear()
const stamp = new Date(year, 0, 1).toISOString()
const item = (id, workItemType, title, parentId, assignedTo = '', originalEstimate, completedWork) => ({
  ...scope, id, key: String(id), title, workItemType, parentId, assignedTo, originalEstimate, completedWork,
  state: 'Active', areaPath: '', iterationPath: '', tags: '', url: '', syncedAt: stamp,
})
const ada = 'Ada Example', sam = 'Sam Example'
const items = [
  item(100, 'Epic', 'Platform'), item(101, 'Feature', 'Core', 100), item(102, 'User Story', 'Core - Time Writing', 101),
  item(103, 'Task', `April ${year} | Core`, 102, ada, 120, 90), item(104, 'Task', `May ${year} | Core`, 102, ada, 60, 30),
  item(203, 'Task', `April ${year} | Core`, 102, sam, 80, 40), item(204, 'Task', `May ${year} | Core`, 102, sam, 40, 40),
]
const data = { ...seedState, azureWorkItems: items, azureBacklogScope: { ...scope, itemKeys: items.map((entry) => entry.key), areaPaths: [], fetchedAt: stamp, sample: true },
  resourceProfiles: { [ada]: { listed: true, region: 'India', role: 'QE' }, [sam]: { listed: true, region: 'US', role: 'QMS' } },
  capacitySettings: { defaultJoinedOn: '2020-01-01' } }
const initial = { init: (state) => { if (!sessionStorage.getItem('cap-period-fixture')) { localStorage.setItem('demand-planning-mvp-v1', JSON.stringify(state)); sessionStorage.setItem('cap-period-fixture', 'loaded') } }, initArg: data }
const tile = (page, label) => page.locator('.metric-grid article').filter({ has: page.getByText(label, { exact: true }) })
const tileValue = async (page, label) => Number((await tile(page, label).locator('strong').innerText()).replace(/,/g, ''))
const labels = ['Full capacity (h)', 'Standard deductions (h)', 'Available (h)', 'Planned work (h)', 'Actual work (h)']
const readTiles = async (page) => Object.fromEntries(await Promise.all(labels.map(async (label) => [label, await tileValue(page, label)])))
const chooseMonth = async (page, key, name) => { await page.locator('header.topbar input[aria-label="Month"]').fill(key); await page.getByText(`Capacity in ${name} ${year} after`, { exact: false }).waitFor() }
// Mon–Fri days of a span (both included), UTC.
const weekdays = (from, to) => { let days = 0; for (let at = new Date(`${from}T00:00:00Z`); at.toISOString().slice(0, 10) <= to; at.setUTCDate(at.getUTCDate() + 1)) if (at.getUTCDay() % 6) days += 1; return days }

test('TC-CAP-62: Team Capacity → Date range — the figures are the sums of the months; a partial month counts its working days; Selected month as before', async () => {
  const { page, context, errors } = await openPage(app, { roles: true, ...initial, scale: shots ? 2 : undefined, width: 1440 })
  // A day after May's Actuals not completed window, so the statuses do not depend on the real date.
  await page.clock.setFixedTime(new Date(Date.UTC(year, 6, 15, 12)))
  await navigate(page, 'Team Capacity')
  await page.getByRole('heading', { name: 'Team workload' }).waitFor()
  const show = page.getByRole('radiogroup', { name: 'Show' })
  // CAP-91: the Release pages' control without All months; Selected month first and chosen.
  assert.deepEqual(await show.getByRole('radio').allInnerTexts(), ['Selected month', 'PI', 'Date range'])
  await show.getByRole('radio', { name: 'Selected month', checked: true }).waitFor()
  await chooseMonth(page, `${year}-05`, 'May')
  const may = await readTiles(page)
  await chooseMonth(page, `${year}-04`, 'April')
  const april = await readTiles(page)
  assert.equal(april['Planned work (h)'], 200)
  assert.equal(may['Planned work (h)'], 100)
  // Date range: starts as the header month (April), then 1 April – 31 May.
  await show.getByRole('radio', { name: 'Date range' }).click()
  await page.getByLabel('To', { exact: true }).fill(`${year}-05-31`)
  await page.getByText(`Capacity in 1 Apr ${year} – 31 May ${year} after`, { exact: false }).waitFor()
  await tile(page, 'Planned work (h)').getByText('300', { exact: true }).waitFor()
  const range = await readTiles(page)
  for (const label of labels) assert.ok(Math.abs(range[label] - april[label] - may[label]) <= 1, `${label}: ${range[label]} is April ${april[label]} + May ${may[label]}`)
  // ⓘ says how a range is counted.
  assert.match(await infoText(page, page.locator('.panel').filter({ has: page.getByRole('heading', { name: 'Team workload' }) })), /Every figure is the sum of the months of the period/)
  if (shots) await page.screenshot({ path: `${shots}/cap-range.png`, fullPage: false })
  // A partial month: 1–15 April counts its working days — full capacity = 2 people × weekdays × 8 h.
  await page.getByLabel('To', { exact: true }).fill(`${year}-04-15`)
  const full = 2 * weekdays(`${year}-04-01`, `${year}-04-15`) * 8
  await tile(page, 'Full capacity (h)').getByText(full.toLocaleString('en'), { exact: true }).waitFor()
  const share = weekdays(`${year}-04-01`, `${year}-04-15`) / weekdays(`${year}-04-01`, `${year}-04-30`)
  assert.ok(Math.abs(await tileValue(page, 'Planned work (h)') - 200 * share) <= 0.5, 'planned hours by the share of the working days')
  // Remembered; back to Selected month the page is the month as before.
  await page.reload()
  await page.locator('.sidebar nav').waitFor()
  await navigate(page, 'Team Capacity')
  await page.getByRole('heading', { name: 'Team workload' }).waitFor()
  await page.getByRole('radiogroup', { name: 'Show' }).getByRole('radio', { name: 'Date range', checked: true }).waitFor()
  await page.getByRole('radiogroup', { name: 'Show' }).getByRole('radio', { name: 'Selected month' }).click()
  await chooseMonth(page, `${year}-04`, 'April')
  assert.deepEqual(await readTiles(page), april)
  // Team overview's tabs keep their own period: no Show control there (one period control per tab).
  await page.getByRole('tablist', { name: 'Team Capacity tabs' }).getByRole('tab', { name: 'Workload' }).click()
  await page.getByRole('radiogroup', { name: 'Show' }).waitFor({ state: 'detached' })
  assert.deepEqual(errors, [])
  await context.close()
})
