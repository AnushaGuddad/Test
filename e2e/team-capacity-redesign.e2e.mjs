import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { loadSample, navigate, openPage, startApp, text } from './helpers.mjs'

let app
before(async () => { app = await startApp() })
after(async () => { await app.stop() })

// CAP-87…CAP-90, OV-17 (TC-CAP-60 UAT): the redesigned Team Capacity with the synthetic sample (SMP-01) — Team overview's
// six tiles on top, the built-in tabs, the period of Year / Quarter / Month starting on the top-bar month, and Team
// overview's notice with its link. E2E_SHOTS=<folder> also saves the screenshots of the pull request. Every step waits on
// what it needs, never on time (CI-12).
const shots = process.env.E2E_SHOTS
const tabNames = ['Team members', 'Workload', 'Streams', 'Plan quality', 'Old Calculation', 'Definitions']
const tileNames = ['utilization', 'overload and headroom', 'plan accuracy', 'plan health', 'delivery', 'forecast']

test('TC-CAP-60: Team Capacity shows the six tiles and the built-in tabs, each tab and tile works, the period starts on the top-bar month, and Team overview points to it', async () => {
  const { page, context, errors } = await openPage(app, { roles: true, scale: shots ? 2 : undefined, width: 1440 })
  if (shots) mkdirSync(shots, { recursive: true })
  await loadSample(page)
  // The top-bar month of the app (from a page that has it), the default of Team Capacity's period.
  await navigate(page, 'Pulse Check')
  const key = await page.locator('header.topbar input[aria-label="Month"]').inputValue()
  const monthName = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${key}-15T00:00:00Z`))
  const short = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' }).format(new Date(`${key}-15T00:00:00Z`))
  const quarter = `Q${Math.ceil(Number(key.slice(5)) / 3)}`

  // Step 1: the tiles, the tabs in their order, Team members first with today's table and its filters; one period
  // control: the period bar, no month in the top bar.
  await navigate(page, 'Team Capacity')
  const content = page.locator('.content')
  const tiles = content.locator('.dash-tile')
  await tiles.first().waitFor()
  assert.deepEqual((await tiles.locator('> span').allInnerTexts()).map((label) => label.trim().toLowerCase()), tileNames)
  const tablist = page.getByRole('tablist', { name: 'Team Capacity tabs' })
  assert.deepEqual((await tablist.getByRole('tab').allInnerTexts()).map((label) => label.trim()), tabNames)
  assert.equal(await tablist.getByRole('tab', { name: 'Team members' }).getAttribute('aria-selected'), 'true')
  await page.getByRole('heading', { name: 'Team workload' }).waitFor()
  await page.getByRole('group', { name: 'Team capacity filters' }).waitFor()
  await page.getByText(`Capacity in ${monthName} after`, { exact: false }).waitFor()
  assert.equal(await page.locator('header.topbar input[aria-label="Month"]').count(), 0, 'no month in the top bar: the period bar is the one period control')
  const bar = page.getByRole('group', { name: 'Team Capacity period and filters' })
  for (const name of [`Year: ${key.slice(0, 4)}`, `Quarter: ${quarter}`, `Month: ${short}`]) assert.equal(await bar.getByRole('button', { name, exact: true }).count(), 1, `the period starts on the top-bar month: ${name}`)
  assert.equal(await bar.getByRole('button', { name: /^Region: / }).count(), 0, 'on Team members the filters are the table’s, as before')
  if (shots) await page.screenshot({ path: `${shots}/team-capacity-tiles-team-members.png` })
  const tileValues = await tiles.locator('> strong').allInnerTexts()

  // Step 2: each tab shows Team overview's analysis; the page's filters join the period bar.
  const expectations = [['Workload', 'Demand against available capacity'], ['Streams', 'Who works on each stream'], ['Plan quality', 'How well do plans predict the hours?'], ['Definitions', 'Definitions, assumptions & source']]
  for (const [name, heading] of expectations) {
    await tablist.getByRole('tab', { name, exact: true }).click()
    await content.getByRole('heading', { name: heading }).first().waitFor()
    assert.equal(await tablist.getByRole('tab', { name, exact: true }).getAttribute('aria-selected'), 'true')
    await bar.getByRole('button', { name: /^Region: / }).waitFor()
    if (name === 'Workload' && shots) await page.screenshot({ path: `${shots}/team-capacity-workload.png` })
  }
  await tablist.getByRole('tab', { name: 'Old Calculation', exact: true }).click()
  const old = content.getByRole('table', { name: 'Old Calculation' })
  await old.waitFor()
  assert.ok(await old.locator('tbody tr').count() > 0, 'Old Calculation lists people')
  // Tool Owner: Standard Hours can be changed, as on Team overview (layout.defaults).
  await content.getByRole('group', { name: 'Standard Hours' }).getByRole('button', { name: 'Edit Standard Hours' }).waitFor()

  // Step 3: the tiles open their tabs; Delivery opens Pulse Check.
  await tiles.filter({ hasText: /^Plan accuracy/i }).getByRole('button').click()
  assert.equal(await tablist.getByRole('tab', { name: 'Plan quality' }).getAttribute('aria-selected'), 'true')
  await tiles.filter({ hasText: /^Utilization/i }).getByRole('button', { name: 'Workload →' }).click()
  assert.equal(await tablist.getByRole('tab', { name: 'Workload' }).getAttribute('aria-selected'), 'true')

  // Step 4: the period — the whole quarter of the top-bar month: the scope line names it; Team members shows one
  // month of it (the top-bar month), chosen with Month shown; Reset filters goes back to the top-bar month.
  const monthButton = bar.getByRole('button', { name: /^Month: / })
  await monthButton.click()
  await page.getByRole('listbox', { name: 'Month', exact: true }).getByRole('button', { name: 'All', exact: true }).click()
  await page.keyboard.press('Escape')
  await bar.getByRole('button', { name: 'Month: All', exact: true }).waitFor()
  await content.locator('.dash-scope', { hasText: `${quarter} ${key.slice(0, 4)}` }).waitFor()
  await tablist.getByRole('tab', { name: 'Team members' }).click()
  const shown = page.getByRole('combobox', { name: 'Month shown' })
  assert.equal(await shown.inputValue(), key, 'the top-bar month, which is in the period')
  assert.equal(await shown.locator('option').count(), 3, 'the three months of the quarter')
  await page.getByText(`Capacity in ${monthName} after`, { exact: false }).waitFor()
  await tablist.getByRole('tab', { name: 'Workload' }).click()
  await bar.getByRole('button', { name: 'Reset filters' }).click()
  await bar.getByRole('button', { name: `Month: ${short}`, exact: true }).waitFor()
  await tablist.getByRole('tab', { name: 'Team members' }).click()
  assert.equal(await page.getByRole('combobox', { name: 'Month shown' }).count(), 0, 'one month: no Month shown')

  // Step 5: the tiles have the same figures as Team overview's for the same month.
  await navigate(page, 'Team overview')
  const notice = content.locator('.team-overview-moving')
  await notice.waitFor()
  assert.match(await text(notice), /^Team overview is moving to Team Capacity/)
  if (shots) await page.screenshot({ path: `${shots}/team-overview-notice.png` })
  const overviewBar = page.getByRole('group', { name: 'Dashboard filters' })
  await overviewBar.getByRole('button', { name: /^Month: / }).click()
  await page.getByRole('listbox', { name: 'Month', exact: true }).getByRole('checkbox', { name: short, exact: true }).check()
  await page.keyboard.press('Escape')
  await overviewBar.getByRole('button', { name: `Month: ${short}`, exact: true }).waitFor()
  await content.locator('.dash-scope', { hasText: monthName }).waitFor()
  assert.deepEqual(await content.locator('.dash-tile > strong').allInnerTexts(), tileValues, 'the six figures of Team overview for the same month')

  // Step 6: the notice's link opens Team Capacity.
  await notice.getByRole('button', { name: 'Open Team Capacity →' }).click()
  await page.locator('header.topbar h1', { hasText: 'Team Capacity' }).waitFor()
  await tablist.waitFor()
  await tiles.filter({ hasText: /^Delivery/i }).getByRole('button', { name: 'Pulse Check →' }).click()
  await page.locator('header.topbar h1', { hasText: 'Pulse Check' }).waitFor()
  assert.deepEqual(errors, [])
  await context.close()
})

// CAP-90: the rights of Team overview — a Scrum Master (Team insights, no "Change defaults for everyone") sees the tabs
// but cannot change Standard Hours or the groups counted; a Team Member (no Team insights) has neither page.
test('TC-CAP-60: Team Capacity keeps Team overview’s rights — a Scrum Master reads Old Calculation, a Team Member has no Team Capacity', async () => {
  for (const role of ['Scrum Master', 'Team Member']) {
    const { page, context, errors } = await openPage(app, { roles: role })
    await loadSample(page)
    const entries = await page.locator('.sidebar nav button').allInnerTexts()
    if (role === 'Team Member') {
      assert.ok(!entries.some((entry) => /Team Capacity/.test(entry)), 'no Team Capacity in the menu')
      assert.ok(!entries.some((entry) => /Team overview/.test(entry)), 'and no Team overview, as before')
    } else {
      await navigate(page, 'Team Capacity')
      await page.getByRole('tablist', { name: 'Team Capacity tabs' }).getByRole('tab', { name: 'Old Calculation', exact: true }).click()
      await page.getByRole('table', { name: 'Old Calculation' }).waitFor()
      const standard = page.getByRole('group', { name: 'Standard Hours' })
      assert.equal(await standard.getByRole('button', { name: 'Edit Standard Hours' }).count(), 0, 'no Edit Standard Hours without the right')
      assert.match(await text(standard), /changed by roles that manage shared settings/)
      for (const box of await page.getByRole('group', { name: 'Shared time counted' }).getByRole('checkbox').all()) assert.equal(await box.isDisabled(), true, 'the groups counted cannot be changed')
    }
    assert.deepEqual(errors, [])
    await context.close()
  }
})
