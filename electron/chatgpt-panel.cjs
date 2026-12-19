// DSK-12…DSK-15: the ChatGPT panel of the desktop app (POC). A separate window, never a frame of the app, showing
// https://chatgpt.com/ where the person signs in with their own account. It is kept apart from the app: its own
// session partition (cookies never mix), no preload, no IPC, no Node, sandboxed; top-level navigation only to the
// OpenAI / ChatGPT hosts and the sign-in pages they hand over to; other https links open in the system browser;
// downloads and permission requests are refused. Pure functions only, so they are tested without Electron.
const partition = 'persist:chatgpt'
const startUrl = 'https://chatgpt.com/'
// Exact hosts the panel may show at the top level. Subresources (scripts, images, the challenge frames) are not filtered.
const exactHosts = ['chatgpt.com', 'auth.openai.com', 'openai.com',
  // The sign-in pages ChatGPT hands over to ("Continue with Microsoft / Google"); Google may refuse an embedded browser.
  'login.microsoftonline.com', 'login.live.com', 'accounts.google.com']
// Hosts allowed with any subdomain.
const domainHosts = ['oaistatic.com']

function urlOf(value) {
  if (typeof value !== 'string') return null
  try { return new URL(value) } catch { return null }
}
// An https address of an allowed host, without a user name or password in it.
function isChatGptUrl(value) {
  const url = urlOf(value)
  if (!url || url.protocol !== 'https:' || url.username || url.password || url.port) return false
  const host = url.hostname.toLowerCase()
  return exactHosts.includes(host) || domainHosts.some((domain) => host === domain || host.endsWith(`.${domain}`))
}
// What the panel does with a navigation or a new window: show it in the panel, open it in the system browser
// (https only), or drop it.
function routeNavigation(value) {
  if (isChatGptUrl(value)) return 'allow'
  return urlOf(value)?.protocol === 'https:' ? 'external' : 'block'
}
// The panel window's webPreferences: no preload key at all.
function chatGptWebPreferences() {
  return { partition, contextIsolation: true, nodeIntegration: false, sandbox: true, webSecurity: true, allowRunningInsecureContent: false, webviewTag: false, navigateOnDragDrop: false, spellcheck: false }
}
// Docked on the right of the app window, as high as it; width kept between 360 px and two thirds of the window.
function panelBounds(parent, width = 440) {
  const w = Math.max(360, Math.min(Math.round(width), Math.round(parent.width * 2 / 3)))
  return { x: parent.x + parent.width - w, y: parent.y, width: w, height: parent.height }
}
// DSK-15: the switch baked into this build (build-info.json, repository variable ALLOW_CHATGPT_PANEL): on unless false.
function chatGptPanelAllowed(buildInfo) {
  return !(buildInfo && typeof buildInfo === 'object' && buildInfo.allowChatGptPanel === false)
}
module.exports = { partition, startUrl, exactHosts, domainHosts, isChatGptUrl, routeNavigation, chatGptWebPreferences, panelBounds, chatGptPanelAllowed }
