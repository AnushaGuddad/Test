import { useEffect, useState } from 'react'
import { appBuild } from '../buildInfo'

// DSK-12, DSK-15: the top-bar button that opens or closes the ChatGPT panel — only in the desktop app (its bridge
// desktopChatGpt) and only when this build allows it (repository variable ALLOW_CHATGPT_PANEL, on unless false). The web
// app shows nothing: chatgpt.com refuses to be shown inside another page. The panel itself is a separate window of the
// desktop app (electron/chatgpt-panel.cjs); nothing of the app is passed to it.
type ChatGptBridge = { toggle: () => Promise<{ open: boolean }>; onClosed: (listener: () => void) => () => void }
declare global { interface Window { desktopChatGpt?: ChatGptBridge } }
export const chatGptPanelAllowed = (build: unknown = appBuild) => !(build && typeof build === 'object' && (build as { allowChatGptPanel?: unknown }).allowChatGptPanel === false)

export function ChatGptButton() {
  const bridge = typeof window === 'undefined' ? undefined : window.desktopChatGpt
  const [open, setOpen] = useState(false)
  useEffect(() => bridge?.onClosed(() => setOpen(false)), [bridge])
  if (!bridge || !chatGptPanelAllowed()) return null
  return <button type="button" className="ghost chatgpt-button" aria-pressed={open} title={open ? 'Close the ChatGPT panel' : 'Open ChatGPT in a panel on the right; sign in with your own account'} onClick={() => { void bridge.toggle().then((result) => setOpen(result.open), () => setOpen(false)) }}>ChatGPT</button>
}
