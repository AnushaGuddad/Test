import { useState } from 'react'
import { cleanIgnoredTypes, ignoredTypeLimits, streamIgnoredTypes, withIgnoredReleaseTypes } from '../releaseSource'
import { streamLabel } from '../streams'
import type { PageProps } from '../pages/types'
import { Modal, Notice } from './ui'

// Admin → Streams → Stream mapping, the Rule cell of Interoperability (and of a custom stream "Like IOCC"): the Types of
// release to ignore — supporting documents filed under their own Type of Release, not releases. Their documents are left
// out of the Releases list, Completed, Supported, Pulse Check, the Monthly pack and the PI Review. Shared setting, saved
// to Git with the other stream settings; the same right as the folder filter and the naming patterns (streams.manage).
export function IgnoredTypesDialog({ store, stream, onClose }: { store: PageProps['store']; stream: string; onClose: () => void }) {
  const [names, setNames] = useState(streamIgnoredTypes(store.state.releaseSourceSettings, stream).join('\n'))
  const lines = names.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
  const tooLong = lines.find((line) => line.length > ignoredTypeLimits.length)
  const error = tooLong ? `“${tooLong.slice(0, 40)}…” is longer than ${ignoredTypeLimits.length} characters.` : lines.length > ignoredTypeLimits.names ? `${lines.length} names: at most ${ignoredTypeLimits.names}. Remove ${lines.length - ignoredTypeLimits.names}.` : ''
  const save = () => {
    if (error) return
    store.update((state) => withIgnoredReleaseTypes(state, stream, cleanIgnoredTypes(lines)))
    onClose()
  }
  return <Modal eyebrow="STREAM MAPPING · TYPES OF RELEASE" title={`Types of release to ignore — ${streamLabel(stream)}`} onClose={onClose}>
    <form onSubmit={(event) => { event.preventDefault(); save() }}>
      <p className="muted">Documents whose Type of Release (the Area Path segment after the stream's folder, or the group of its naming pattern) is one of these names are supporting documents, not releases: they are left out of the Releases list, Completed and Supported, Pulse Check, the Monthly pack and the PI Review.</p>
      <label>Types of release to ignore<textarea aria-label="Types of release to ignore" rows={5} value={names} onChange={(event) => setNames(event.target.value)} placeholder="TestTools" /></label>
      <small>One per line, the exact name: letter case and spaces count, so “TestTools” does not ignore “Test Tools”. Empty: every Type of Release counts.</small>
      {error && <Notice tone="error">{error}</Notice>}
      <div className="modal-actions">
        <button type="button" className="ghost" onClick={onClose}>Cancel</button>
        <button className="primary" disabled={Boolean(error)}>Save</button>
      </div>
    </form>
  </Modal>
}
