import type { AzureWorkItem } from './domain'
import { approvalMonthOf } from './releaseSource.ts'
import { inDays, utcDateOf, type DayRange } from './businessTime.ts'
import { approverSlotReader, defaultCpReportingSettings, fieldReader, isReleaseContainer, qualifyingRoles, qualifyingSlots, releaseAncestry, signatureDate, type CpContainer, type CpIssue, type CpReportingSettings, type FieldColumns } from './cpReporting.ts'

// QV-90…QV-94: Interoperability (IOCC) counted from a release tree query (FROM WorkItemLinks), almost as Clinical
// Platform (cpReporting) — the owner's rule of 17 Dec 2026. Each work item belongs to its nearest Release container
// (CP's release-container finder); a qualifying signature is CP's (a role on the QA/QE allow-list, a name and a valid
// date in the same approver slot; the month in UTC). The one change: instead of one document (CP's main Release Notes),
// **every document** under the release must be signed. A document is every work item under the Release container except
// folders (a work item type containing "Folder") and nested Release containers (their items belong to them).
// - Supported(M): the release has at least one qualifying signature in M.
// - Completed(M): every document under it has a qualifying signature, and the last of those first signatures (the
//   moment the release became fully approved) falls in M. A release without documents is never Completed.
// Shared containers use CP's exclusion mechanism (settings.excluded), with none excluded by default.

export const ioccTreeSettings: CpReportingSettings = { ...defaultCpReportingSettings, excluded: {} }
const isFolder = (item: AzureWorkItem) => /folder/i.test(item.workItemType)

export interface IoccTreeSignature { documentId: number; documentTitle: string; url: string; slot: number; name: string; role: string; date: string; month: string }
export interface IoccTreeDocument { id: number; title: string; workItemType: string; state: string; url: string; path: string[]; signatures: IoccTreeSignature[]; first?: IoccTreeSignature }

// The tree as read: containers, the documents of each, their qualifying signatures, the data issues.
export function ioccTreeSignatures(items: AzureWorkItem[], columns: FieldColumns, settings: CpReportingSettings = ioccTreeSettings, timeZone?: string) {
  const field = fieldReader(columns)
  const byId = new Map(items.map((item) => [item.id, item]))
  const roles = qualifyingRoles(settings.roles)
  const slotsOf = approverSlotReader(columns, field)
  const ancestry = releaseAncestry(byId)
  const containers = new Map<number, CpContainer>()
  const documents = new Map<number, IoccTreeDocument[]>()
  const issues: CpIssue[] = []
  for (const item of items) if (isReleaseContainer(item)) { containers.set(item.id, { id: item.id, title: item.title, url: item.url, ...(settings.excluded[String(item.id)] ? { excluded: settings.excluded[String(item.id)] } : {}) }); documents.set(item.id, []) }
  const missing: number[] = [], cycles: number[] = [], orphans: number[] = []
  for (const item of items) {
    if (isReleaseContainer(item) || isFolder(item)) continue
    const { release, path, problem } = ancestry(item)
    if (problem === 'missing-parent') { missing.push(item.id); continue }
    if (problem === 'cycle') { cycles.push(item.id); continue }
    if (!release) { orphans.push(item.id); continue }
    const slots = slotsOf(item).filter((entry) => entry.rawDate)
    for (const entry of slots) if (!entry.name || !entry.role || !signatureDate(entry)) issues.push({ kind: 'slot-incomplete', ids: [item.id], text: `${item.workItemType} ${item.id} “${item.title}”: approver slot ${entry.slot} has a date but ${!signatureDate(entry) ? 'the date cannot be read' : !entry.name ? 'no name' : 'no role'}.` })
    const signatures = qualifyingSlots(slots, roles).map((entry) => { const date = signatureDate(entry)!; return { documentId: item.id, documentTitle: item.title, url: item.url, slot: entry.slot, name: entry.name, role: entry.role, date, month: approvalMonthOf(date, timeZone) ?? date.slice(0, 7) } })
      .sort((a, b) => Date.parse(a.date) - Date.parse(b.date) || a.slot - b.slot)
    documents.get(release.id)!.push({ id: item.id, title: item.title, workItemType: item.workItemType, state: item.state, url: item.url, path: path.map((step) => step.title), signatures, ...(signatures[0] ? { first: signatures[0] } : {}) })
  }
  if (missing.length) issues.push({ kind: 'missing-parent', ids: missing, text: `${missing.length} document${missing.length === 1 ? '' : 's'} with a Parent that is not in the data set; not counted: ${missing.slice(0, 20).join(', ')}${missing.length > 20 ? ', …' : ''}.` })
  if (cycles.length) issues.push({ kind: 'cycle', ids: cycles, text: `${cycles.length} document${cycles.length === 1 ? '' : 's'} in a Parent loop; not counted: ${cycles.slice(0, 20).join(', ')}.` })
  if (orphans.length) issues.push({ kind: 'no-release', ids: orphans, text: `${orphans.length} document${orphans.length === 1 ? '' : 's'} without a Release container above them; not counted: ${orphans.slice(0, 20).join(', ')}${orphans.length > 20 ? ', …' : ''}.` })
  return { containers, documents, issues }
}
export type IoccTree = ReturnType<typeof ioccTreeSignatures>

// Name and release number from the container's title: the last version in it (outside brackets) is the release number,
// the rest without the word "Release" the name ("Mobile Release 2.3.1" → Mobile, 2.3.1); else the whole title.
export function ioccTreeName(title: string) {
  const text = title.replace(/\s+/g, ' ').trim()
  const versions = [...text.replace(/\([^)]*\)/g, (found) => ' '.repeat(found.length)).matchAll(/(?<![\d.])v?(\d+(?:\.\d+){1,3})(?![\d.])/gi)]
  const last = versions[versions.length - 1]
  if (!last || last.index === undefined) return { name: text, release: '', label: text }
  const name = `${text.slice(0, last.index)} ${text.slice(last.index + last[0].length)}`.replace(/\brelease\b/gi, ' ').replace(/\s+/g, ' ').replace(/^[\s\-–—_|:]+|[\s\-–—_|:]+$/g, '').trim()
  return { name: name || text, release: last[1], label: name ? `${name} ${last[1]}` : text }
}

export interface IoccTreeRow { container: CpContainer; name: string; release: string; label: string; completed: boolean; documents: number; signedByMonth: number; signedInMonth: number; completedDate?: string; completedMonth?: string; firstDate?: string; signatures: IoccTreeSignature[]; unsigned: IoccTreeDocument[] }
export const ioccTreeAllMonths = 'all'
// The month's report: one row per release with a qualifying signature in the month (all: in any month), shared apart.
// days (QV-96, Pulse Check's Date range and a PI's own dates, as CP's cpMonthReport): only the signatures on a day of
// the range, each by its own UTC date — a release without one is left out; Completed only when the last first signature
// is on a day of the range; "n of m" and the unsigned documents are those by the range's last day.
export function ioccTreeReport(tree: IoccTree, month: string, days?: DayRange) {
  const all = month === ioccTreeAllMonths
  const by = (first: { month: string; date: string } | undefined) => Boolean(first && (all || first.month < month || (first.month === month && (!days || (utcDateOf(first.date) ?? '') <= days.to))))
  const rows: IoccTreeRow[] = []
  for (const [releaseId, documents] of tree.documents) {
    const signatures = documents.flatMap((document) => document.signatures).filter((entry) => (all || entry.month === month) && inDays(entry.date, days))
    if (!signatures.length) continue
    const container = tree.containers.get(releaseId)!
    // The moment the release became fully approved: the last of its documents' first signatures.
    const full = documents.length > 0 && documents.every((document) => document.first)
    const last = full ? documents.map((document) => document.first!).sort((a, b) => Date.parse(a.date) - Date.parse(b.date)).at(-1) : undefined
    const completed = Boolean(last && (all || last.month === month) && inDays(last.date, days))
    const signedByMonth = documents.filter((document) => by(document.first)).length
    const unsigned = documents.filter((document) => !by(document.first))
    rows.push({ container, ...ioccTreeName(container.title), completed, documents: documents.length, signedByMonth, signedInMonth: new Set(signatures.map((entry) => entry.documentId)).size, ...(last ? { completedDate: last.date, completedMonth: last.month } : {}), firstDate: signatures.map((entry) => entry.date).sort((a, b) => Date.parse(a) - Date.parse(b))[0], signatures, unsigned })
  }
  rows.sort((a, b) => Number(b.completed) - Number(a.completed) || b.signedInMonth - a.signedInMonth || b.container.id - a.container.id)
  const counted = rows.filter((row) => !row.container.excluded), shared = rows.filter((row) => row.container.excluded)
  return { month, rows: counted, shared, supported: counted.length, completed: counted.filter((row) => row.completed).length, signedDocuments: counted.reduce((sum, row) => sum + row.signedInMonth, 0), issues: tree.issues }
}
export type IoccTreeReport = ReturnType<typeof ioccTreeReport>
// QV-93: the Details text of a counted release ("4 of 5 documents QA/QE-signed").
export const ioccTreeSignedText = (row: Pick<IoccTreeRow, 'signedByMonth' | 'documents'>) => `${row.signedByMonth} of ${row.documents} document${row.documents === 1 ? '' : 's'} QA/QE-signed`
