import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
// The Windows runner checks files out with CRLF: patterns below expect \n.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const panel = require('../electron/chatgpt-panel.cjs')

test('DSK-13: the ChatGPT panel shows only the OpenAI / ChatGPT hosts and their sign-in pages; other https links go to the system browser (TC-DSK-05)', () => {
  for (const url of ['https://chatgpt.com/', 'https://chatgpt.com/c/123?x=1', 'https://auth.openai.com/log-in', 'https://openai.com/policies', 'https://cdn.oaistatic.com/assets/a.js', 'https://oaistatic.com/', 'https://login.microsoftonline.com/common/oauth2', 'https://login.live.com/', 'https://accounts.google.com/o/oauth2', 'https://CHATGPT.com/'])
    assert.equal(panel.routeNavigation(url), 'allow', url)
  for (const url of ['https://chatgpt.com.evil.com/', 'https://evilopenai.com/', 'https://evil.com/?u=https://chatgpt.com/', 'https://chatgpt.com@evil.com/', 'https://user:pw@chatgpt.com/', 'https://dev.azure.com/org', 'https://github.com/ponkritz/Test', 'https://api.openai.com/v1', 'https://www.chatgpt.com/', 'https://oaistatic.com.evil.com/', 'https://chatgpt.com:8443/'])
    assert.equal(panel.routeNavigation(url), 'external', url)
  for (const url of ['http://chatgpt.com/', 'javascript:alert(1)', 'data:text/html,hi', 'file:///etc/passwd', 'chatgpt.com', '', null, undefined, 42])
    assert.equal(panel.routeNavigation(url), 'block', String(url))
  assert.equal(panel.isChatGptUrl(panel.startUrl), true)
})

test('DSK-14: the ChatGPT panel runs in its own session, sandboxed, with no preload and no Node (TC-DSK-04)', () => {
  const prefs = panel.chatGptWebPreferences()
  assert.equal(prefs.partition, 'persist:chatgpt')
  assert.equal(prefs.contextIsolation, true)
  assert.equal(prefs.nodeIntegration, false)
  assert.equal(prefs.sandbox, true)
  assert.equal(prefs.webSecurity, true)
  assert.equal(prefs.webviewTag, false)
  assert.equal('preload' in prefs, false, 'no preload')
  assert.equal('session' in prefs, false, 'never the app window\'s session')
  const main = read('electron/main.cjs')
  const block = main.slice(main.indexOf('let chatGptWindow'), main.indexOf('function createWindow'))
  assert.match(block, /setPermissionRequestHandler\(\(_webContents, _permission, callback\) => callback\(false\)\)/, 'permissions denied')
  assert.match(block, /setPermissionCheckHandler\(\(\) => false\)/)
  assert.match(block, /on\('will-download', \(event\) => event\.preventDefault\(\)\)/, 'downloads refused')
  assert.match(block, /will-attach-webview/)
  assert.match(block, /return \{ action: 'deny' \}/, 'no new windows')
  assert.match(block, /will-redirect/)
  assert.match(block, /if \(!trustedSender\(event\)\) throw/, 'only the app\'s own frame opens it (DSK-03)')
  assert.doesNotMatch(block, /preload|requestAzureDevOps|exposeInMainWorld/, 'nothing of the app reaches the panel')
  assert.deepEqual(panel.panelBounds({ x: 100, y: 50, width: 1440, height: 900 }), { x: 1100, y: 50, width: 440, height: 900 })
  assert.deepEqual(panel.panelBounds({ x: 0, y: 0, width: 300, height: 600 }), { x: -60, y: 0, width: 360, height: 600 })
})

test('DSK-12, DSK-15: the ChatGPT button is desktop-only and the build switch ALLOW_CHATGPT_PANEL is on unless false (TC-DSK-06)', async () => {
  assert.equal(panel.chatGptPanelAllowed({}), true)
  assert.equal(panel.chatGptPanelAllowed(null), true)
  assert.equal(panel.chatGptPanelAllowed({ allowChatGptPanel: true }), true)
  assert.equal(panel.chatGptPanelAllowed({ allowChatGptPanel: false }), false)
  assert.match(read('vite.config.ts'), /allowChatGptPanel: process\.env\.ALLOW_CHATGPT_PANEL !== 'false'/)
  assert.equal((read('.github/workflows/build-and-deploy.yml').match(/ALLOW_CHATGPT_PANEL: \$\{\{ vars\.ALLOW_CHATGPT_PANEL \}\}/g) ?? []).length, 4, 'every build step')
  assert.match(read('electron/main.cjs'), /if \(!chatGptPanelAllowed\(\)\) throw new Error\('The ChatGPT panel is turned off in this build\.'\)/, 'the main process refuses it, not only the button')
  const button = read('src/components/ChatGptButton.tsx')
  assert.match(button, /if \(!bridge \|\| !chatGptPanelAllowed\(\)\) return null/, 'no button in the web app')
  assert.match(read('electron/preload.cjs'), /exposeInMainWorld\('desktopChatGpt', \{\n {2}toggle: \(\) => ipcRenderer\.invoke\('chatgpt-panel:toggle'\)/)
})
