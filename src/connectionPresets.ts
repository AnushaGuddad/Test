import { azureConnectionRoles, collectionUrlFrom, composeAzureUrl, type AzureConnectionProfileSummary } from './azureCredentials.ts'
import type { ConnectionInput } from './useAzureWorkspace'

// Connections the team uses, pre-filled from the team's shared connection setup (azure-views.json) so only the PAT has
// to be entered: the Time Writing backlog (QMS-0025) and the completed-release views of the default streams (DP, CP,
// IOCC, Content). STR-24: the presets of the retired data sets Pedestal and DHFI are gone; a connection saved from one
// stays an ordinary connection (an Other view). The Feature creator email is personal and left empty. Each keeps the ID
// it has in the shared setup, so setting it up here and loading the setup from Git give the same connection, never a
// second copy. A preset disappears once a saved connection has the same collection, project and query (or the same
// name), or when it is dismissed in this browser.
// The presets are company-internal (servers, organizations, projects, queries): they are not in the source code but
// read at start from the team's private Git storage, connection-presets.json next to the other shared files
// (useStartupSync). Without the file (or without Git storage) there are no presets. A PAT is never read from the file.
export type Preset = Omit<ConnectionInput, 'pat'> & { key: string }
export const connectionPresetsFile = 'connection-presets.json'
// ES live binding: importers read the list set last.
export let connectionPresets: Preset[] = []

let version = 0
const listeners = new Set<() => void>()
export function setConnectionPresets(list: Preset[]) { connectionPresets = list; version += 1; for (const listener of listeners) listener() }
export const presetsVersion = () => version
export function subscribePresets(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener) } }

const textFields = ['id', 'name', 'viewName', 'serverUrl', 'organization', 'project', 'team', 'query', 'apiVersion'] as const
// The file read from Git: { schema: 1, kind: 'connection-presets', presets: [...] }. Only entries with the expected
// fields and types are kept, built field by field, so a PAT, token or password in the file is never read or kept;
// an entry with an unknown role or a key used before is dropped; the creator email is personal and always empty.
// A file that is not JSON or not a presets file gives no presets.
export function parseConnectionPresets(text: string): Preset[] {
  let raw: unknown
  try { raw = JSON.parse(text) } catch { return [] }
  if (!raw || typeof raw !== 'object') return []
  const file = raw as { schema?: unknown; kind?: unknown; presets?: unknown }
  if (file.schema !== 1 || file.kind !== 'connection-presets' || !Array.isArray(file.presets)) return []
  const keys = new Set<string>(), list: Preset[] = []
  for (const entry of file.presets as unknown[]) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue
    const item = entry as Record<string, unknown>
    const key = typeof item.key === 'string' ? item.key.trim() : ''
    if (!key || keys.has(key) || key in Object.prototype) continue
    if (typeof item.role !== 'string' || !(azureConnectionRoles as string[]).includes(item.role)) continue
    if (textFields.some((field) => item[field] !== undefined && typeof item[field] !== 'string')) continue
    if (item.showInMenu !== undefined && typeof item.showInMenu !== 'boolean') continue
    const field = (name: typeof textFields[number]) => typeof item[name] === 'string' ? item[name] as string : ''
    const preset: Preset = { key, id: field('id'), name: field('name'), viewName: field('viewName'), showInMenu: item.showInMenu !== false, role: item.role as Preset['role'], serverUrl: field('serverUrl'), organization: field('organization'), project: field('project'), team: field('team'), query: field('query'), creatorEmail: '', apiVersion: field('apiVersion') }
    if (!preset.id) delete preset.id
    if (!preset.name.trim() || !preset.project.trim() || (!preset.serverUrl.trim() && !preset.organization.trim())) continue
    keys.add(key); list.push(preset)
  }
  return list
}

const projectKey = (url: string) => { try { const parsed = new URL(url); return `${parsed.origin}${parsed.pathname.split('/_backlogs/')[0]}`.replace(/\/+$/, '').toLowerCase() } catch { return url.toLowerCase() } }
export function presetProjectUrl(preset: Pick<ConnectionInput, 'serverUrl' | 'organization' | 'project'>) { return composeAzureUrl(collectionUrlFrom(preset.serverUrl, preset.organization), preset.project) }

const sameQuery = (a: string | undefined, b: string | undefined) => (a ?? '').replace(/\s+/g, ' ').trim().toLowerCase() === (b ?? '').replace(/\s+/g, ' ').trim().toLowerCase()
const sameName = (a: string | undefined, b: string | undefined) => Boolean(a?.trim()) && a!.trim().toLowerCase() === b?.trim().toLowerCase()
export function pendingPresets(saved: (Pick<AzureConnectionProfileSummary, 'url' | 'query' | 'reason' | 'viewName'> & { id?: string })[], dismissed: string[]) {
  return connectionPresets.filter((preset) => !dismissed.includes(preset.key) && !saved.some((profile) => {
    if (preset.id && 'id' in profile && profile.id === preset.id) return true
    if (projectKey(profile.url) !== projectKey(presetProjectUrl(preset))) return false
    // Several presets share a project (DHP.Vault): with a query, the query or the name tells them apart.
    return !preset.query || sameQuery(profile.query, preset.query) || sameName(profile.reason, preset.name) || sameName(profile.viewName, preset.viewName)
  }))
}

const dismissedKey = 'demand-planning-dismissed-presets-v1'
export function loadDismissedPresets(storage: Pick<Storage, 'getItem'> = localStorage): string[] { try { const raw = JSON.parse(storage.getItem(dismissedKey) ?? '[]'); return Array.isArray(raw) ? raw.filter((item): item is string => typeof item === 'string') : [] } catch { return [] } }
export function saveDismissedPresets(keys: string[], storage: Pick<Storage, 'setItem'> = localStorage) { try { storage.setItem(dismissedKey, JSON.stringify(keys)) } catch { /* kept for this session */ } }
