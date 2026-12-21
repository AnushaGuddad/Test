// TEMPORARY DIAGNOSTIC (branch claude/diag-upd-03 only, never merged): the TC-UPD-03 scenario many times, each on a
// fresh server and browser, writing what happened straight to a file (printed by the workflow), every call bounded.
import test from 'node:test'
import { appendFileSync } from 'node:fs'
import { openPage, startApp } from './helpers.mjs'

const N = Number(process.env.DIAG_N ?? 20)
const kept = (process.argv[1] ?? '').includes('-kept')
const out = `${process.env.RUNNER_TEMP ?? '/tmp'}/upd03-diag.log`
const tag = `${process.argv[1]?.replace(/^.*\//, '')} x${process.env.E2E_CPU_SLOWDOWN ?? 1}`
const write = (line) => appendFileSync(out, `${new Date().toISOString()} [${tag}] ${line}\n`)
const bounded = (promise, ms, label) => Promise.race([Promise.resolve(promise).catch((e) => `${label} threw ${String(e?.message ?? e).split('\n')[0]}`), new Promise((r) => setTimeout(() => r(`${label} HUNG ${ms} ms`), ms))])
test('DIAG TC-UPD-03 loop', async () => {
  let ok = 0, bad = 0
  for (let i = 0; i < N; i++) {
    const app = await startApp()
    let context
    try {
      const opened = await openPage(app, { roles: true }); context = opened.context; const page = opened.page
      const t0 = Date.now(); const log = (...a) => write(`it${i} +${Date.now() - t0} ${a.join(' ')}`)
      const short = (u) => u.replace(/^https?:\/\/[^/]+/, '')
      page.on('request', (r) => { const u = r.url(); if (/assets\/.*\.js|_dp_refresh|\/$/.test(u)) log('REQ', r.resourceType(), r.isNavigationRequest() ? 'NAV' : '', short(u)) })
      page.on('requestfailed', (r) => log('REQFAILED', short(r.url()), r.failure()?.errorText))
      page.on('requestfinished', (r) => { if (/SnapshotsPage|_dp_refresh/.test(r.url())) log('REQFINISHED', short(r.url())) })
      page.on('response', (r) => { if (/SnapshotsPage|_dp_refresh/.test(r.url())) log('RESP', r.status(), short(r.url())) })
      page.on('framenavigated', (f) => { if (f === page.mainFrame()) log('FRAMENAV', short(f.url())) })
      page.on('domcontentloaded', () => log('DOMCONTENTLOADED')); page.on('load', () => log('LOAD'))
      page.on('crash', () => log('CRASH')); page.on('close', () => log('PAGE CLOSE'))
      page.on('console', (m) => log('CONSOLE', m.type(), m.text().slice(0, 240)))
      page.on('pageerror', (e) => log('PAGEERROR', e.message.slice(0, 240)))
      page.on('dialog', (d) => { log('DIALOG', d.type()); void d.accept().catch(() => {}) })
      context.on('page', (p) => log('NEW PAGE', p.url()))
      await page.locator('.sidebar nav').waitFor()
      log('nav visible')
      const gone = /\/assets\/SnapshotsPage-[^/]+\.js(\?.*)?$/
      if (kept) {
        // The fix: the mock stays for the whole scenario (request interception never turns off during the reload).
        let served = false
        await page.route(gone, async (route) => { if (served) return route.continue(); served = true; log('ROUTE 404 start'); await route.fulfill({ status: 404, contentType: 'text/html', body: 'Not found' }); log('ROUTE 404 done') })
      } else await page.route(gone, async (route) => { log('ROUTE 404 start'); await route.fulfill({ status: 404, contentType: 'text/html', body: 'Not found' }); log('ROUTE 404 done') }, { times: 1 })
      log('route set')
      const before = new URL(page.url()).searchParams.get('_dp_refresh')
      const waited = page.waitForURL((url) => url.searchParams.has('_dp_refresh') && url.searchParams.get('_dp_refresh') !== before, { timeout: 15000 }).then(() => true, (e) => { log('WAITFORURL', e.message.split('\n')[0]); return false })
      const clicked = page.locator('.sidebar nav button', { hasText: 'Snapshots' }).first().click({ timeout: 15000 }).then(() => log('clicked'), (e) => log('CLICK FAILED', e.message.replace(/\s+/g, ' ').slice(0, 900)))
      const [navigated] = await Promise.all([waited, clicked])
      if (navigated) { ok++; log('OK') }
      else {
        bad++
        log('FAIL url', page.url())
        log('FAIL body', await bounded(page.locator('body').innerText({ timeout: 3000 }).then((t) => t.slice(0, 500).replace(/\s+/g, ' ')), 5000, 'innerText'))
        log('FAIL state', await bounded(page.evaluate(() => JSON.stringify({ ss: { ...sessionStorage }, ready: document.readyState, href: location.href, overlay: (() => { const b = [...document.querySelectorAll('.sidebar nav button')].find((x) => x.textContent.includes('Snapshots')); if (!b) return 'no button'; const r = b.getBoundingClientRect(); const at = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return `${Math.round(r.x)},${Math.round(r.y)} ${r.width}x${r.height} hit=${at?.outerHTML?.slice(0, 160)}` })(), dialogs: [...document.querySelectorAll('[role=dialog],[aria-modal]')].map((d) => d.outerHTML.slice(0, 160)), nav: performance.getEntriesByType('navigation').map((e) => e.name) })), 5000, 'evaluate'))
        log('FAIL frames', JSON.stringify(page.frames().map((f) => f.url())), 'pages', context.pages().length)
      }
    } catch (error) { write(`it${i} THREW ${String(error?.message ?? error).split('\n')[0]}`) } finally {
      write(`it${i} closing: ${await bounded(context?.close(), 10000, 'context.close')}`)
      write(`it${i} stopped: ${await bounded(app.stop(), 10000, 'app.stop')}`)
    }
  }
  write(`DIAG-SUMMARY ${kept ? 'kept' : 'once'} ok=${ok} bad=${bad}`)
  console.log(`DIAG-SUMMARY ${kept ? 'kept' : 'once'} ok=${ok} bad=${bad} slowdown=${process.env.E2E_CPU_SLOWDOWN ?? 1}`)
})
