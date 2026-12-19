import test, { after, before } from 'node:test'
import { loadSample, navigate, openPage, startApp } from './helpers.mjs'
let app
before(async () => { app = await startApp() })
after(async () => { await app.stop() })
test('probe', async () => {
  const { page } = await openPage(app, { roles: true, width: 1400 })
  await loadSample(page)
  const names = await page.locator('.sidebar nav button').allInnerTexts()
  for (const name of names.map((n) => n.trim()).filter(Boolean).slice(0, 40)) {
    try { await navigate(page, name); await page.waitForTimeout(800) } catch { continue }
    const g = page.getByRole('group', { name: 'Group the table' })
    const n = await g.count()
    if (!n) continue
    for (let i = 0; i < n; i++) {
      const panel = await g.nth(i).evaluate((el) => el.closest('.panel')?.querySelector('h2')?.textContent?.trim() ?? '?')
      const opts = await g.nth(i).getByRole('combobox', { name: 'Group by' }).locator('option').allInnerTexts()
      console.log('PROBE', name, '|', panel, '|', opts.join(', '))
    }
  }
})
