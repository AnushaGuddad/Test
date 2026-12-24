import { useCallback, useEffect, useRef, useState } from 'react'
import { DataTable, type DataColumn } from '../components/DataTable'
import { EmptyState, Notice, Page, TablePanel } from '../components/ui'
import { formatDateTime } from '../format'
import { commitUrl, historyFiles, type GitChange } from '../gitHistory'
import type { GitStorage } from '../useGitStorage'

// GIT-67: Data & governance → Git history — who changed what in Git storage, and when. Read only.
export function GitHistoryPage({ git }: { git: GitStorage }) {
  const { config, readGitHistory } = git
  const connected = git.connected && !git.isSample
  const [file, setFile] = useState('')
  const [search, setSearch] = useState('')
  const [rows, setRows] = useState<GitChange[]>([])
  const [pages, setPages] = useState(0)
  const [more, setMore] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  // Only the newest read counts: changing the file while one runs drops the older answer.
  const run = useRef(0)
  const read = useCallback(async (path: string, page: number) => {
    const mine = ++run.current
    setBusy(true); setError('')
    if (page === 1) { setRows([]); setPages(0); setMore(false) }
    try {
      const found = await readGitHistory(path, page)
      if (mine !== run.current) return
      setRows((current) => page === 1 ? found.changes : [...current, ...found.changes.filter((entry) => !current.some((known) => known.sha === entry.sha))])
      setPages(page); setMore(found.more)
    } catch (failure) { if (mine === run.current) setError(failure instanceof Error ? failure.message : String(failure)) }
    finally { if (mine === run.current) setBusy(false) }
  }, [readGitHistory])
  useEffect(() => { if (connected) void read(file, 1) }, [connected, file, read])
  if (!connected || !config) return <Page><EmptyState title="No Git history to show." detail={git.isSample ? 'The synthetic sample is loaded: Git storage is not read.' : 'Connect Git storage in My settings → Servers and PATs.'} /></Page>
  const words = search.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const shown = rows.filter((row) => words.every((word) => `${row.text} ${row.owner} ${row.email} ${row.sha}`.toLowerCase().includes(word)))
  const columns: DataColumn<GitChange>[] = [
    { id: 'date', label: 'Date', value: (row) => row.date, render: (row) => formatDateTime(row.date), firstSortDesc: true },
    { id: 'change', label: 'Change', value: (row) => row.text, groupable: false },
    { id: 'owner', label: 'Owner', value: (row) => row.owner, render: (row) => row.owner || '—' },
    { id: 'email', label: 'Email', value: (row) => row.email, render: (row) => row.email || '—' },
    { id: 'saved', label: 'Saved', value: (row) => row.inApp ? 'In the app' : 'By the Git account', hint: 'In the app: the app wrote who saved it (the name and work email of My settings; not verified). By the Git account: made outside the app, or before the app wrote it, so the commit’s own author is shown.' },
    { id: 'commit', label: 'Commit', value: (row) => row.sha.slice(0, 7), render: (row) => <a href={commitUrl(config, row.sha)} target="_blank" rel="noreferrer">{row.sha.slice(0, 7)}</a>, groupable: false },
  ]
  return <Page>
    <TablePanel title="Git history" info="Every save to the Git data repository, newest first: when, what, who and the email. Read from GitHub when the page opens; nothing is changed or kept here." count={`${shown.length} of ${rows.length} changes read`}
      action={<button type="button" className="ghost" disabled={busy} onClick={() => void read(file, 1)}>↻ Refresh</button>}>
      <div className="button-row" role="group" aria-label="Git history filters">
        <label>File <select aria-label="File" value={file} onChange={(event) => setFile(event.target.value)}>{historyFiles.map(([path, label]) => <option key={path} value={path}>{label}</option>)}</select></label>
        <input type="search" placeholder="Search…" aria-label="Search the Git history" value={search} onChange={(event) => setSearch(event.target.value)} />
        <button type="button" className="ghost" onClick={() => { setFile(''); setSearch('') }}>Reset filters</button>
      </div>
      {error && <Notice tone="error">{error}</Notice>}
      <DataTable id="git-history" columns={columns} rows={shown} rowKey={(row) => row.sha} exportName="Git history" defaultSort={{ id: 'date', desc: true }} limit={1000} empty={busy ? 'Reading the Git history…' : rows.length ? 'No change matches the search.' : 'No changes found.'} />
      {(more || (busy && pages > 0)) && <div className="button-row"><button type="button" className="ghost" disabled={busy} onClick={() => void read(file, pages + 1)}>{busy ? 'Reading…' : 'Read 100 older changes'}</button></div>}
    </TablePanel>
  </Page>
}
