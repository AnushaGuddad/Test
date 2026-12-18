import { useMemo, useRef, useState } from 'react'
import { Drawer, EmptyState } from './ui'
import { projectDocs } from '../docs'
import readme from '../../README.md?raw'
import { answer, askSourceWeights, buildIndex, whereFrom, type AskAnswer, type AskHit, type AskSource, type AskTarget } from '../askTheApp'

// HLP-01…HLP-10: Ask the app — a drawer that answers "how do I…", "where do I find…" and "what can the app do?" from
// the documents of this build, searched in the browser (src/askTheApp.ts). Loaded on demand with its index (NFR-08).
// Answers are the documents' own passages as plain text; nothing is sent anywhere.
export interface AskNav {
  canOpen: (target: AskTarget) => boolean
  open: (target: AskTarget) => void
  // Absent when the person cannot open the Documentation page.
  openDoc?: (file: string, anchor: string) => void
}
interface Turn { id: number; question: string; reply: AskAnswer }

const askSources = (): AskSource[] => {
  const doc = (file: string) => projectDocs.find((entry) => entry.file === file)
  const guide = doc('USER-GUIDE.md'), requirements = doc('REQUIREMENTS-SPECIFICATION.md')
  return [
    ...(guide ? [{ file: guide.file, label: guide.label, source: guide.source, weight: askSourceWeights[guide.file], inDocs: true }] : []),
    { file: 'README.md', label: 'README', source: readme, weight: askSourceWeights['README.md'], inDocs: false },
    ...(requirements ? [{ file: requirements.file, label: requirements.label, source: requirements.source, weight: askSourceWeights[requirements.file], inDocs: true }] : []),
  ]
}

export function AskTheApp({ nav, onClose }: { nav: AskNav; onClose: () => void }) {
  const index = useMemo(() => buildIndex(askSources()), [])
  const [question, setQuestion] = useState('')
  const [turns, setTurns] = useState<Turn[]>([])
  const next = useRef(1)
  const input = useRef<HTMLInputElement>(null)
  const ask = () => {
    const text = question.trim()
    if (!text) { input.current?.focus(); return }
    const id = next.current++
    setTurns((list) => [{ id, question: text, reply: answer(index, text) }, ...list])
    setQuestion('')
    input.current?.focus()
  }
  const go = (target: AskTarget) => { onClose(); nav.open(target) }
  const openDoc = nav.openDoc
  const hit = (entry: AskHit, key: string) => {
    const places = entry.targets.filter(nav.canOpen)
    const inDocs = entry.passage.inDocs && openDoc
    return <article key={key} className="ask-passage">
      <p className="ask-source">{whereFrom(entry.passage)}</p>
      <p className="ask-text">{entry.text}</p>
      {(places.length > 0 || inDocs) && <div className="button-row ask-links">
        {places.map((target) => <button key={target.label} type="button" className="text-button" onClick={() => go(target)}>Go to {target.label} →</button>)}
        {inDocs && <button type="button" className="text-button" onClick={() => { onClose(); openDoc(entry.passage.file, entry.passage.anchor) }}>Open in Documentation →</button>}
      </div>}
    </article>
  }
  return <Drawer eyebrow="HELP · DOCUMENTS OF THIS BUILD" title="Ask the app" onClose={onClose} guard={false} className="ask-drawer">
    <form className="ask-form" onSubmit={(event) => { event.preventDefault(); ask() }}>
      <label><span className="field-label">Your question</span><input ref={input} type="text" autoFocus autoComplete="off" maxLength={300} value={question} placeholder="How do I add a broadcast?" onChange={(event) => setQuestion(event.target.value)} /></label>
      <div className="button-row"><button type="submit" className="primary">Ask</button></div>
    </form>
    <p className="muted">The answers are passages of the User guide, the README and the requirements of this build, found by the words of your question. Nothing leaves this computer.</p>
    <div className="ask-turns" aria-live="polite">
      {!turns.length && <EmptyState title="Ask how to do something, where to find it or what the app can do." detail={'For example "How do I add a broadcast?", "Where do I find Backlog Health?" or "What can the app do?".'} />}
      {turns.map((turn) => <section key={turn.id} className="ask-turn" aria-label={`Answer to: ${turn.question}`}>
        <p className="ask-question"><strong>You asked:</strong> {turn.question}</p>
        {turn.reply.kind === 'passages' && turn.reply.hits.map((entry, at) => hit(entry, `${turn.id}-${at}`))}
        {turn.reply.kind === 'capabilities' && <>
          {turn.reply.intro && hit(turn.reply.intro, `${turn.id}-intro`)}
          <article className="ask-passage">
            <p className="ask-source">README › what the app does, area by area</p>
            <ul className="ask-features">{turn.reply.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <p className="muted">Ask about any of them by its name for the steps.</p>
          </article>
        </>}
        {turn.reply.kind === 'none' && <EmptyState title="Nothing in the documents of this build matches your question." detail={openDoc ? 'Try other words, e.g. the name of the page or the button, or read the User guide and find the words on the Documentation page (Ctrl F).' : 'Try other words, e.g. the name of the page or the button.'} />}
        {turn.reply.kind === 'none' && openDoc && <div className="button-row ask-links"><button type="button" className="text-button" onClick={() => { onClose(); openDoc('USER-GUIDE.md', '') }}>Open the User guide →</button></div>}
      </section>)}
    </div>
  </Drawer>
}
