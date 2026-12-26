import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { loadSample, navigate, openPage, openTeamMembers, startApp, text } from './helpers.mjs'

let app
before(async () => { app = await startApp() })
after(async () => { await app.stop() })

// CAP-87, CAP-90, CAP-121 (TC-CAP-60 UAT): Team Capacity's tabs — Overview first, Team members with the top-bar month,
// the others with one shared period and filters — and no Team overview in the menu. Synthetic
// sample (SMP-01). E2E_SHOTS=<folder> also saves the screenshots of the pull request. Every step waits on what it needs.
const shots = process.env.E2E_SHOTS
const tabNames = ['Overview', 'Team members', 'Workload', 'Streams', 'Plan quality', 'Utilization', 'Old Calculation', 'Definitions']

test('TC-CAP-60: Team Capacity opens on Overview and has all its tabs, each with its period; Team overview is not in the menu', async () => {
  const { page, context, errors } = await openPage(app, { roles: true, scale: shots ? 2 : undefined, width: 1440 })
  if (shots) mkdirSync(shots, { recursive: true })
  await loadSample(page)
  // Step 1: Overview first, with its six tiles; a tile opens the tab that explains it. Then Team members: the top-bar month.
  await navigate(page, 'Team Capacity')
  const content = page.locator('.content')
  const tablist = page.getByRole('tablist', { name: 'Team Capacity tabs' })
  await tablist.waitFor()
  assert.equal(await tablist.getByRole('tab', { name: 'Overview' }).getAttribute('aria-selected'), 'true')
  await content.locator('.dash-tile').nth(5).waitFor()
  assert.equal(await content.locator('.dash-tile').count(), 6)
  if (shots) await page.screenshot({ path: `${shots}/team-capacity-overview.png` })
  await content.locator('.dash-tile').first().getByRole('button').click()
  await page.locator('[role="tab"][aria-selected="true"]', { hasText: 'Workload' }).waitFor()
  await openTeamMembers(page)
  assert.deepEqual((await tablist.getByRole('tab').allInnerTexts()).map((label) => label.trim()), tabNames)
  assert.equal(await tablist.getByRole('tab', { name: 'Team members' }).getAttribute('aria-selected'), 'true')
  await page.getByRole('heading', { name: 'Team workload' }).waitFor()
  await page.getByRole('group', { name: 'Team capacity filters' }).waitFor()
  const key = await page.locator('header.topbar input[aria-label="Month"]').inputValue()
  const monthName = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${key}-15T00:00:00Z`))
  await page.getByText(`Capacity in ${monthName} beside`, { exact: false }).waitFor()
  assert.equal(await content.locator('.dash-tile').count(), 0, 'no headline tiles')
  if (shots) await page.screenshot({ path: `${shots}/team-capacity-tab-row.png` })

  // Step 2: each other tab, with the shared filter row (Year, Quarter, Month …) inside the tab.
  const expectations = [['Workload', 'Repeated overload & concentration'], ['Streams', 'Who works on each stream'], ['Plan quality', 'How well do plans predict the hours?'], ['Definitions', 'Definitions, assumptions & source']]
  for (const [name, heading] of expectations) {
    await tablist.getByRole('tab', { name, exact: true }).click()
    await content.getByRole('heading', { name: heading }).first().waitFor()
    const bar = content.getByRole('group', { name: 'Dashboard filters' })
    for (const label of ['Year', 'Quarter', 'Month']) await bar.getByRole('button', { name: new RegExp(`^${label}: `) }).waitFor()
    if (name === 'Workload' && shots) await page.screenshot({ path: `${shots}/team-capacity-workload.png` })
  }
  // The period of these tabs: the quarter of the top-bar month (OV-15).
  await tablist.getByRole('tab', { name: 'Workload', exact: true }).click()
  const quarter = `Q${Math.ceil(Number(key.slice(5)) / 3)}`
  await content.locator('.dash-scope', { hasText: `${quarter} ${key.slice(0, 4)}` }).waitFor()
  await tablist.getByRole('tab', { name: 'Old Calculation', exact: true }).click()
  const old = content.getByRole('table', { name: 'Old Calculation' })
  await old.waitFor()
  assert.ok(await old.locator('tbody tr').count() > 0, 'Old Calculation lists people')
  await content.getByRole('group', { name: 'Standard Hours' }).getByRole('button', { name: 'Edit Standard Hours' }).waitFor()
  // Team members again: the page as before.
  await tablist.getByRole('tab', { name: 'Team members' }).click()
  await page.getByRole('heading', { name: 'Team workload' }).waitFor()

  const retired = await page.locator('.sidebar nav button').allInnerTexts()
  await context.close()

  // Step 3: the page Team overview is not in the menu (its id opens Team Capacity: pi-meeting-actions.test).
  assert.ok(!retired.some((entry) => /Team overview/.test(entry)), 'no Team overview in the menu')
  assert.deepEqual(errors, [])
})

// CAP-90: the rights of Team Capacity — a Scrum Master (Team insights, no "Change defaults for everyone") sees the tabs
// but cannot change Standard Hours or the groups counted; a Team Member (no Team insights) does not have the page.
test('TC-CAP-60: the rights of Team Capacity’s tabs — a Scrum Master reads Old Calculation, a Team Member has no Team Capacity', async () => {
  for (const role of ['Scrum Master', 'Team Member']) {
    const { page, context, errors } = await openPage(app, { roles: role })
    await loadSample(page)
    const entries = await page.locator('.sidebar nav button').allInnerTexts()
    if (role === 'Team Member') {
      assert.ok(!entries.some((entry) => /Team Capacity/.test(entry)), 'no Team Capacity in the menu')
    } else {
      await openTeamMembers(page)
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
