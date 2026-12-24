import { useState, useSyncExternalStore } from 'react'
import { DataTable, type DataColumn } from './DataTable'
import { GitSyncBar } from './GitStorage'
import { Modal, Notice, Pill, RequiredLegend, RequiredMark, TablePanel, WriteBlocked } from './ui'
import { askConfirm } from '../confirm'
import { useWriteBlock } from '../useCan'
import { connectionPresets, presetsVersion, subscribePresets } from '../connectionPresets'
import { usedServers } from '../setupServers'
import { connectionLimits, moveRow, rowsToSave, setupConnectionProblem, setupRows, typeLabel, type ConnectionType, type SetupConnection, type SetupRow } from '../setupConnections'
import type { AzureConnectionProfileSummary } from '../azureCredentials'
import type { PageProps } from '../pages/types'
import type { GitStorage } from '../useGitStorage'

// CON-258 Admin → Streams → Connections: one table of every place that needs a token — the Git storage and the Azure
// DevOps servers — each with the name the team uses for it, how to get access and where the token is made. Get started
// shows the same rows in the same order, the instructions as the help text. Shared in Git (setup-links.json).
type Editing = { index: number; row: SetupConnection; used: boolean }
export function ConnectionsPanel({ store, git, profiles, viewingAs }: { store: PageProps['store']; git: GitStorage; profiles: AzureConnectionProfileSummary[]; viewingAs: boolean }) {
  useSyncExternalStore(subscribePresets, presetsVersion)
  const { noteFor } = useWriteBlock()
  const [editing, setEditing] = useState<Editing | null>(null)
  const [error, setError] = useState('')
  const [reordered, setReordered] = useState(false)
  const links = store.state.setupLinks, config = git.config
  const rows = setupRows(links?.connections, usedServers(profiles, connectionPresets), { where: config ? `${config.owner}/${config.repo}` : 'Not connected' }, links)
  const blocked = viewingAs ? 'Not while viewing as someone else: View as is read-only.'
    : noteFor('in the connections list', 'layout.defaults') || (!git.connected ? 'Connect Git storage first (My settings → Servers and PATs): the list is shared through it.'
      : git.readOnly ? 'Your Git token is read-only: the list cannot be saved.' : '')
  const write = (next: SetupRow[] | SetupConnection[], detail: string) => store.update((draft) => {
    draft.setupLinks = { ...draft.setupLinks, connections: rowsToSave(next as SetupRow[]) }
    draft.audits.unshift({ id: crypto.randomUUID(), timestamp: new Date().toISOString(), actor: 'u-owner', action: 'Update', entity: 'Connections', entityId: 'setup-links', detail })
    return draft
  })
  const move = (index: number, by: -1 | 1) => write(moveRow(rows, index, by), `${rows[index].name} moved ${by < 0 ? 'up' : 'down'}`)
  async function remove(row: SetupRow) {
    if (!(await askConfirm({ eyebrow: 'SETTINGS · STREAMS', title: 'Remove this connection?', body: `${row.name} leaves the list and Get started, for everyone after Save to Git. Tokens already saved on a computer stay there.`, action: 'Remove connection', danger: true }))) return
    write(rows.filter((entry) => entry.key !== row.key), `${row.name} removed`)
  }
  const edit = (index: number) => { const { type, name, serverUrl, organization, link, help } = rows[index]; setError(''); setEditing({ index, used: rows[index].uses.length > 0, row: { type, name, serverUrl, organization, link: link ?? '', help: help ?? '' } }) }
  function save(event: React.FormEvent) {
    event.preventDefault()
    if (!editing || blocked) return
    const problem = setupConnectionProblem(editing.row, rows.filter((_, index) => index !== editing.index).map((row) => row.key))
    if (problem) { setError(problem); return }
    const next: SetupConnection[] = editing.index < 0 ? [...rows, editing.row] : rows.map((row, index) => index === editing.index ? editing.row : row)
    write(next, `${editing.row.name.trim()} ${editing.index < 0 ? 'added' : 'changed'}`); setEditing(null)
  }
  const change = (part: Partial<SetupConnection>) => setEditing((now) => now && { ...now, row: { ...now.row, ...part } })
  const at = (row: SetupRow) => rows.findIndex((entry) => entry.key === row.key)
  const orderWhy = blocked || (reordered ? 'Clear the sort of the table to change the order.' : '')
  const columns: DataColumn<SetupRow>[] = [
    { id: 'step', label: 'Step', value: (row) => at(row) + 1, align: 'right' },
    { id: 'name', label: 'Name', value: (row) => row.name, render: (row) => <strong>{row.name}</strong>, groupable: false },
    { id: 'type', label: 'Type', value: (row) => typeLabel[row.type], render: (row) => <Pill tone="info">{typeLabel[row.type]}</Pill> },
    { id: 'where', label: 'Address', value: (row) => row.where, groupable: false },
    { id: 'uses', label: 'Used by', value: (row) => row.uses.join(', '), render: (row) => row.uses.join(', ') || '—', defaultHidden: true, groupable: false },
    { id: 'help', label: 'Instructions', value: (row) => row.help ?? '', render: (row) => row.help ? <span className="connection-help">{row.help}</span> : <span className="muted">None yet</span>, groupable: false },
    { id: 'actions', label: 'Actions', sortable: false, export: false, render: (row) => { const index = at(row), keep = row.type === 'git' ? 'The Git storage is always in the list.' : row.uses.length ? 'The shared setup uses this server.' : ''; return <div className="button-row">
      <button type="button" className="ghost" aria-label={`Edit ${row.name}`} disabled={Boolean(blocked)} title={blocked || undefined} onClick={() => edit(index)}>Edit…</button>
      <button type="button" className="ghost" aria-label={`Move ${row.name} up`} disabled={Boolean(orderWhy) || index === 0} title={orderWhy || 'Move up'} onClick={() => move(index, -1)}>↑</button>
      <button type="button" className="ghost" aria-label={`Move ${row.name} down`} disabled={Boolean(orderWhy) || index === rows.length - 1} title={orderWhy || 'Move down'} onClick={() => move(index, 1)}>↓</button>
      <button type="button" className="text-button danger-text" aria-label={`Remove ${row.name}`} disabled={Boolean(blocked || keep)} title={blocked || keep || undefined} onClick={() => void remove(row)}>Remove</button>
    </div> } },
  ]
  const row = editing?.row
  return <TablePanel className="connection-panel" eyebrow="GET STARTED" title="Connections" count={`${rows.length} of ${rows.length} connections`}
    info={<ul><li>One row per place that needs a token: the Git storage (GIT) and each Azure DevOps server (ADO). Streams on the same server share its token.</li><li><strong>Get started</strong> shows these rows in this order, with your names, and the instructions as the help text.</li><li>Every server the shared setup uses is in the list by itself; add others with ＋ Add connection….</li><li>Tokens are never in this list: each person enters their own, kept in their browser or desktop app.</li></ul>}>
    <WriteBlocked reason={blocked} />
    {!blocked && <GitSyncBar git={git} />}
    <DataTable id="setup-connections" columns={columns} rows={rows} rowKey={(entry) => entry.key} exportName="Connections" groupFilter={false} empty="No connections yet."
      onShown={(_, view) => setReordered(view.sorted)}
      actions={<button type="button" className="primary" disabled={Boolean(blocked)} title={blocked || undefined} onClick={() => { setError(''); setEditing({ index: -1, used: false, row: { type: 'ado', name: '', serverUrl: '', organization: '', link: '', help: '' } }) }}>＋ Add connection…</button>} />
    {editing && row && <Modal eyebrow="SETTINGS · STREAMS" title={editing.index < 0 ? 'Add connection' : `Edit ${rows[editing.index]?.name ?? 'connection'}`} onClose={() => setEditing(null)}><form className="connection-editor" onSubmit={save}>
      <RequiredLegend />
      <label>Type<select value={row.type} disabled={editing.index >= 0} onChange={(event) => change({ type: event.target.value as ConnectionType })}><option value="ado">ADO · Azure DevOps server</option><option value="git">GIT · Git storage</option></select></label>
      <label><span className="field-label">Name<RequiredMark /></span><input required maxLength={connectionLimits.name} value={row.name} onChange={(event) => change({ name: event.target.value })} /><small>The name your team uses for it. Get started shows it as the title of the step.</small></label>
      {row.type === 'ado' ? <>
        <label>Server URL (on-prem only)<input type="url" value={row.serverUrl ?? ''} disabled={editing.used} onChange={(event) => change({ serverUrl: event.target.value })} /><small>{editing.used ? 'Used by the shared setup: change the address in My settings → Servers and PATs → Edit….' : 'Leave empty for Azure DevOps Services (dev.azure.com).'}</small></label>
        <label><span className="field-label">Organization / collection<RequiredMark /></span><input required value={row.organization ?? ''} disabled={editing.used} onChange={(event) => change({ organization: event.target.value })} /></label>
      </> : <>
        <label>Repository<input value={config ? `${config.owner}/${config.repo}` : ''} disabled /><small>The Git storage in use, which keeps this list. Change it in My settings → Servers and PATs → Git storage.</small></label>
        <label>Branch<input value={config?.branch ?? ''} disabled /></label>
        <label>Data file<input value={config?.path ?? ''} disabled /></label>
      </>}
      <label>Token page<input type="url" value={row.link ?? ''} placeholder="https://…" onChange={(event) => change({ link: event.target.value })} /><small>Where the token is created. Get started links to it as “Create a token”.</small></label>
      <label>Instructions<textarea rows={4} maxLength={connectionLimits.help} value={row.help ?? ''} onChange={(event) => change({ help: event.target.value })} /><small>How to get access and the token, in a few lines. Shown as the help text in Get started. Never write a token here.</small></label>
      {error && <Notice tone="error">{error}</Notice>}
      <div className="modal-actions"><button type="button" className="ghost" onClick={() => setEditing(null)}>Cancel</button><button className="primary">{editing.index < 0 ? 'Add connection' : 'Save connection'}</button></div>
    </form></Modal>}
  </TablePanel>
}
