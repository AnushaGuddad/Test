// TEMPORARY DIAGNOSTIC (branch claude/diag-upd-03 only, never merged): the TC-UPD-03 scenario many times, each on a
// fresh server and browser as the first test of a file, recording what happened when the reload does not come.
import test from 'node:test'
import { openPage, startApp } from './helpers.mjs'

const N = Number(process.env.DIAG_N ?? 25)
test('DIAG TC-UPD-03 loop', async () => {
  let ok = 0, bad = 0
  for (let i = 0; i < N; i++) {
    const app = await startApp()
    try {
      const { page, context } = await openPage(app, { roles: true })
      const t0 = Date.now(); const diag = []; const log = (...a) => diag.push(`${Date.now() - t0} ${a.join(' ')}`)
      page.on('request', (r) => { const u = r.url(); if (/assets\/.*\.js|_dp_refresh|\/$/.test(u)) log('REQ', r.resourceType(), r.isNavigationRequest() ? 'NAV' : '', u.replace(/^.*\//, '/')) })
      page.on('requestfailed', (r) => log('REQFAILED', r.url().replace(/^.*\//, '/'), r.failure()?.errorText))
      page.on('response', (r) => { if (/SnapshotsPage|_dp_refresh/.test(r.url())) log('RESP', r.status(), r.url().replace(/^.*\//, '/')) })
      page.on('framenavigated', (f) => { if (f === page.mainFrame()) log('FRAMENAV', f.url()) })
      page.on('console', (m) => log('CONSOLE', m.type(), m.text().slice(0, 240)))
      page.on('pageerror', (e) => log('PAGEERROR', e.message.slice(0, 240)))
      page.on('dialog', (d) => { log('DIALOG', d.type()); void d.accept() })
      await page.locator('.sidebar nav').waitFor()
      log('nav visible')
      const gone = /\/assets\/SnapshotsPage-[^/]+\.js(\?.*)?$/
      await page.route(gone, (route) => { log('ROUTE 404', route.request().url().replace(/^.*\//, '/')); return route.fulfill({ status: 404, contentType: 'text/html', body: 'Not found' }) }, { times: 1 })
      log('route set')
      const before = new URL(page.url()).searchParams.get('_dp_refresh')
      const waited = page.waitForURL((url) => url.searchParams.has('_dp_refresh') && url.searchParams.get('_dp_refresh') !== before, { timeout: 15000 }).then(() => true, (e) => { log('WAITFORURL', e.message.split('\n')[0]); return false })
      const clicked = page.locator('.sidebar nav button', { hasText: 'Snapshots' }).first().click({ timeout: 15000 }).then(() => log('clicked'), (e) => log('CLICK FAILED', e.message.replace(/\s+/g, ' ').slice(0, 900)))
      const [navigated] = await Promise.all([waited, clicked])
      if (navigated) ok++
      else {
        bad++
        log('URL', page.url())
        log('MAIN', await page.locator('body').innerText({ timeout: 2000 }).then((t) => t.slice(0, 500).replace(/\s+/g, ' '), () => '?'))
        log('STATE', await page.evaluate(() => JSON.stringify({ ss: { ...sessionStorage }, ready: document.readyState, links: [...document.querySelectorAll('link[rel=modulepreload]')].map((l) => l.href.replace(/^.*\//, '')).filter((h) => h.includes('Snapshots')), active: document.activeElement?.outerHTML?.slice(0, 160), overlay: (() => { const b = [...document.querySelectorAll('.sidebar nav button')].find((x) => x.textContent.includes('Snapshots')); if (!b) return 'no button'; const r = b.getBoundingClientRect(); const at = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return `${Math.round(r.x)},${Math.round(r.y)} ${r.width}x${r.height} hit=${at?.outerHTML?.slice(0, 160)}` })(), dialogs: [...document.querySelectorAll('[role=dialog],[aria-modal]')].map((d) => d.outerHTML.slice(0, 160)) })).catch((e) => 'eval failed ' + e.message))
        console.log(`DIAG-FAIL iteration ${i}\n` + diag.join('\n'))
      }
      await context.close()
    } finally { await app.stop() }
  }
  console.log(`DIAG-SUMMARY ok=${ok} bad=${bad} slowdown=${process.env.E2E_CPU_SLOWDOWN ?? 1}`)
})
