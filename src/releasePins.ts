import { profileForStream, releaseMenuEntries, type StreamDef } from './streams.ts'

// MYD-36: the entries of Release Details (and Other views) the Customize menu offers a Pinned box for, and what a pin
// of one opens. One list for the Customize menu (App) and the Pinned section of the menu (AppSidebar), so the two cannot
// drift. Pin ids stay inside the personal-views id pattern (/^[\w:.-]{1,80}$/) and hold no URL or secret:
//   release:<stream key>   a stream's Azure DevOps view or its Windchill export (survives a reconnect or a re-import)
//   view:<view id>         an Azure DevOps view under Other views
//   windchill:<view id>    a Windchill export of its own name (ECP, CON-87) or under Other views
export type ReleasePinTarget = { page: 'board' | 'windchill'; viewId: string }
export interface ReleasePin { id: string; label: string; group: 'Release Details' | 'Other views'; target?: ReleasePinTarget }

export const streamKey = (stream: Pick<StreamDef, 'name'>) => stream.name.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 70) || 'stream'
export const streamPinId = (stream: Pick<StreamDef, 'name'>) => `release:${streamKey(stream)}`
export const isReleasePinId = (id: string) => /^(release|view|windchill):/.test(id)

type Profiles = Parameters<typeof profileForStream>[1]
type WindchillSetup = { id: string; name: string; exportFile?: string; logic?: 'standard' | 'ecp'; projectLevel?: number }
export interface ReleasePinInput<W extends WindchillSetup> {
  windchillViews: W[]
  profiles: Profiles
  views: { id: string }[]
  others: { azure: { id: string; name: string; onPrem: boolean }[]; windchill: { id: string; name: string }[] }
  sees: (area: 'release' | 'board') => boolean
}

// target is undefined for an entry that is not set up (a stream without connection or export): shown "not set up".
export function releasePins<W extends WindchillSetup>({ windchillViews, profiles, views, others, sees }: ReleasePinInput<W>): ReleasePin[] {
  const out: ReleasePin[] = []
  if (sees('release')) for (const entry of releaseMenuEntries(windchillViews)) {
    if (entry.kind === 'azure') {
      const profile = profileForStream(entry.stream, profiles), found = profile && views.find((item) => item.id === profile.id)
      out.push({ id: streamPinId(entry.stream), label: entry.label, group: 'Release Details', target: found ? { page: 'board', viewId: found.id } : undefined })
    } else if (entry.kind === 'windchill') {
      if (entry.stream.project) { if (entry.view) out.push({ id: `windchill:${entry.view.id}`, label: entry.label, group: 'Release Details', target: { page: 'windchill', viewId: entry.view.id } }) }
      else out.push({ id: streamPinId(entry.stream), label: entry.label, group: 'Release Details', target: entry.view ? { page: 'windchill', viewId: entry.view.id } : undefined })
    }
  }
  for (const entry of others.azure) if (sees(entry.onPrem ? 'release' : 'board')) out.push({ id: `view:${entry.id}`, label: entry.name, group: 'Other views', target: { page: 'board', viewId: entry.id } })
  if (sees('release')) for (const entry of others.windchill) out.push({ id: `windchill:${entry.id}`, label: entry.name, group: 'Other views', target: { page: 'windchill', viewId: entry.id } })
  return out
}
