import { FilterBar } from '../components/FilterBar'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { collectPage, registerPublishParts, type CollectedPart, type PublishParts } from '../publishCollect'
import { EmptyState, Info, Metric, Metrics, Notice, Page } from '../components/ui'
import { capacityContext, regions, resourceRoles, type Region, type ResourceRole } from '../capacity'
import { applyFilter, noFilter, narrowPeriod, periodOf, personMonths, streamTotals, totals, type Bands, type Period, type DashboardFilter } from '../dashboard'
import { MultiSelect } from '../components/MultiSelect'
import { ProductOwnerFilter } from '../components/ProductOwnerFilter'
import { useOwnerFilter } from '../useOwnerFilter'
import { ownerStreamKeys } from '../epicOwners'
import { timeWritingMonth } from '../azureInsights'
import { streamCounts } from '../releaseOverview'
import { formatDateTime, formatHours, formatPercent } from '../format'
import { utcToday } from '../businessTime'
import type { AzureWorkspace } from '../useAzureWorkspace'
import type { MyWork } from '../useMyWork'
import type { Page as PageId } from './registry'
import type { PageProps } from './types'
import type { PersonalViewsStore } from '../usePersonalViews'
import { PageViewForEveryone } from '../components/ViewForEveryone'
import { CustomizableSections } from '../components/PersonalLayout'
import { Util } from '../components/Util'
import { thresholdsOf } from '../insightThresholds'
import { activeFigureLock, defaultProfile, profileFormula, withViewedProfile } from '../calculationProfiles'
import { ProfilePicker } from '../components/CalculationProfilesPanel'
import { usePageSettingsGear, useSettingGear } from '../usePageSettingsGear'
import { OverviewTiles, signed } from '../components/OverviewTiles'
import { SummaryTab, TeamTab } from '../components/TeamOverviewTabs'
import { overviewFigures, overviewPeriod as defaultPeriod, periodChoices, samePeriod, shortMonth as short } from '../teamOverview'

// Team overview (MYD-10…MYD-12): demand, recorded hours and capacity per person and month over a period; the six tiles
// each open the tab that explains them; delivery counts live on Pulse Check only. The tiles and tabs are shared with
// Team Capacity (CAP-89: components/OverviewTiles.tsx, components/TeamOverviewTabs.tsx, teamOverview.ts), which takes
// over this page (OV-17: the notice at the top until the page is removed).
const tabs = [['overview', 'Overview'], ['capacity', 'Capacity and workload'], ['streams', 'Streams'], ['quality', 'Plan quality'], ['utilization', 'Utilization'], ['old', 'Old Calculation'], ['definitions', 'Definitions']] as const
type Tab = typeof tabs[number][0]
interface Saved { tab: Tab; period: Period; filter: DashboardFilter }
const storageKey = 'demand-planning-dashboard-v3'
const list = <T extends string>(value: unknown, allowed?: readonly T[]) => Array.isArray(value) ? value.filter((entry): entry is T => typeof entry === 'string' && (!allowed || allowed.includes(entry as T))) : []
// The choice is remembered in this browser; a period saved in the earlier format ({ year, … }) still loads (periodOf).
// MYD-08: with personal views the choice follows the person (Git), else this browser keeps it.
const load = (month: string, stored?: unknown): Saved => {
  const fallback: Saved = { tab: 'overview', period: defaultPeriod(month), filter: noFilter }
  try {
    const saved = (stored && typeof stored === 'object' ? stored : JSON.parse(localStorage.getItem(storageKey) ?? 'null')) as Partial<Saved> | null
    if (!saved) return fallback
    return {
      tab: tabs.some(([key]) => key === saved.tab) ? saved.tab! : 'overview',
      period: periodOf(saved.period, fallback.period),
      filter: { regions: list(saved.filter?.regions, regions), roles: list(saved.filter?.roles, resourceRoles), people: list(saved.filter?.people), streams: list(saved.filter?.streams) },
    }
  } catch { return fallback }
}

export function DashboardPage({ month, azure, store, my, views, navigate, canSetDefault = false, canLock = false }: { month: string; azure: AzureWorkspace; navigate: (page: PageId) => void; store: PageProps['store']; setMonth?: (month: string) => void; my: MyWork; views?: PersonalViewsStore; canSetDefault?: boolean; canLock?: boolean }) {
  // SET-32: ⚙ Settings for this page (page actions, last), for the people who may change one of its settings.
  const settingsGear = usePageSettingsGear()
  // SET-49: the item ⚙ of a tile whose figure a shared setting drives (null without the right, SET-53).
  const gear = useSettingGear()
  const shared = capacityContext(store.state)
  // CAP-44: an Admin can view this page with another calculation profile (this page, this person only; not saved).
  const [viewProfile, setViewProfile] = useState('')
  const settings = canLock ? withViewedProfile(shared, viewProfile) : shared
  const who = my.me.name || 'Admin'
  const bands: Bands = { overloadedAt: settings.overloadedAt, availableBelow: settings.availableBelow, thresholds: thresholdsOf(settings) }
  const [saved, setSaved] = useState(() => load(month, views?.filter('dashboard', (value) => value)))
  const update = (next: Partial<Saved>) => setSaved((current) => { const value = { ...current, ...next }; try { localStorage.setItem(storageKey, JSON.stringify(value)) } catch { /* convenience only */ } views?.setFilter('dashboard', value); return value })
  const setFilter = (change: Partial<DashboardFilter>) => update({ filter: { ...saved.filter, ...change } })
  const today = utcToday()
  // OV-15, OV-16: Year → Quarter → Month (teamOverview.ts periodChoices). Nothing ticked in Year = the current year;
  // Quarter offers the quarters of the years that count, Month the months of the quarters that count; changing a level
  // drops what no longer fits below it.
  const choices = periodChoices(saved.period, { dataYears: azure.items.map((item) => Number(timeWritingMonth(item.title)?.slice(0, 4))), today, month })
  const { months, label: periodLabel } = choices
  const setPeriod = (period: Period) => update({ period: narrowPeriod(period, choices.currentYear) })
  const setYears = (value: string[]) => setPeriod({ ...saved.period, years: value.map(Number) })
  const setQuarters = (value: string[]) => setPeriod({ ...saved.period, quarters: value })
  const setMonths = (value: string[]) => setPeriod({ ...saved.period, months: value })
  const periodChanged = !samePeriod(saved.period, defaultPeriod(month))
  const everyone = personMonths(azure.items, months, today, settings)
  // PIR-69: the Product Owner filter narrows the streams (Epics) to those whose Product Owner is chosen, with the
  // Stream filter (both: the streams in both); remembered in this browser.
  const owners = useOwnerFilter('dashboard')
  const streamOptions = streamTotals(everyone)
  const ownerStreams = ownerStreamKeys(owners.file, azure.items, streamOptions.map((stream) => stream.key), owners.value)
  const streamsChosen = ownerStreams ? (saved.filter.streams.length ? saved.filter.streams.filter((key) => ownerStreams.includes(key)) : ownerStreams) : saved.filter.streams
  const effective = { ...saved.filter, streams: ownerStreams && !streamsChosen.length ? ['@no-stream'] : streamsChosen }
  const rows = applyFilter(everyone, effective)
  const figures = overviewFigures({ rows, months, today, bands, delivery: streamCounts(store.state, azure.connectionProfiles, months) })
  const { all, overload, forecast, thisMonth } = figures
  const elapsed = totals(rows.filter((row) => row.status === 'elapsed'))
  const people = [...new Set(everyone.map((row) => row.person))].sort((a, b) => a.localeCompare(b))
  const notNow = months.filter((entry) => entry >= thisMonth)
  const filtered = Boolean(saved.filter.regions.length || saved.filter.roles.length || saved.filter.people.length || saved.filter.streams.length || owners.active)
  const meName = my.me.name
  // Streams tab charts: the work items with only the Tasks of the people left by the region, role and person filters
  // (unassigned Tasks such as regional holidays stay); the stream filter does not apply there and the tab says so.
  const chartPeople = new Set(applyFilter(everyone, { ...effective, streams: [] }).map((row) => row.person))
  const chartItems = filtered ? azure.items.filter((item) => item.workItemType !== 'Task' || !item.assignedTo || chartPeople.has(item.assignedTo)) : azure.items
  const filterNote = filtered ? `Filters: ${[saved.filter.regions.length && 'region', saved.filter.roles.length && 'role', saved.filter.people.length && 'team member', saved.filter.streams.length && 'stream', owners.active && 'Product Owner'].filter(Boolean).join(', ')}` : 'No filters'

  // PUB-16: a tab's content, also drawn out of view for Publish (offscreen: nothing to change there).
  const tabBody = (key: Tab, offscreen = false): ReactNode => key === 'overview'
    ? <CustomizableSections page="team" views={views ?? noViews} canSetDefault={canSetDefault} sections={[
      { id: 'tiles', label: 'Headline tiles', node: <OverviewTiles figures={figures} bands={bands} capacity={{ label: 'Capacity and workload', open: () => update({ tab: 'capacity' }) }} quality={{ label: 'Plan quality', open: () => update({ tab: 'quality' }) }} openPulse={() => navigate('pulse')} /> },
      { id: 'demand', label: 'Demand against capacity and findings', node: <SummaryTab rows={rows} months={months} bands={bands} parts={['demand']} /> },
    ]} />
    : <TeamTab tab={key} rows={rows} months={months} today={today} bands={bands} settings={settings} items={azure.items} chartItems={chartItems} filter={effective} headerMonth={month} store={store} who={who} viewProfile={viewProfile} canEdit={canSetDefault} canLock={canLock} offscreen={offscreen} />
  // PUB-16: Publish reads every chosen tab: they are drawn out of view once, read, and removed.
  const offBox = useRef<HTMLDivElement>(null), tabBox = useRef<Element | null>(null)
  // The open tab is read as it is shown (its month, its switches); the others as they open.
  const [drawing, setDrawing] = useState<{ keys: Tab[]; open: Tab; done: (parts: CollectedPart[]) => void } | null>(null)
  useEffect(() => {
    if (!drawing) return
    const frame = requestAnimationFrame(() => {
      const box = offBox.current
      drawing.done(drawing.keys.map((key) => ({ key, label: tabs.find(([entry]) => entry === key)![1], page: collectPage(key === drawing.open ? tabBox.current : box?.querySelector(`[data-publish-part="${key}"]`) ?? null) })))
      setDrawing(null)
    })
    return () => cancelAnimationFrame(frame)
  }, [drawing])
  const publishParts: PublishParts = { parts: tabs.map(([key, label]) => ({ key, label })), collect: (keys) => new Promise((resolve) => setDrawing({ keys: tabs.map(([key]) => key).filter((key) => keys.includes(key)), open: saved.tab, done: resolve })) }
  // PUB-09: the period and the filters, written in the published file (the team member names only with names).
  const streamTitle = new Map(streamOptions.map((stream) => [stream.key, stream.title]))
  const publishFilters = [{ label: 'Period', values: [periodLabel] }, { label: 'Region', values: [...saved.filter.regions] }, { label: 'Role', values: [...saved.filter.roles] }, { label: 'Team member', values: [...saved.filter.people], person: true }, { label: 'Stream', values: saved.filter.streams.map((key) => streamTitle.get(key) ?? key) }, { label: 'Product Owner', values: owners.active ? ['filtered'] : [] }]
  // UI-33: the filter row shares the row of the page actions (⚙ last).
  return <Page publishFilters={publishFilters} actions={settingsGear ?? undefined} bar={<FilterBar id="page:dashboard" className="dash-filters" label="Dashboard filters">
      <MultiSelect label="Year" options={choices.years.map((year) => [String(year), String(year)])} value={saved.period.years.map(String)} onChange={setYears} />
      <MultiSelect label="Quarter" options={choices.quarterOptions} value={saved.period.quarters} onChange={setQuarters} />
      <MultiSelect label="Month" options={choices.monthOptions} value={saved.period.months} onChange={setMonths} />
      <MultiSelect label="Region" options={regions.map((region) => [region, region])} value={saved.filter.regions} onChange={(value) => setFilter({ regions: value as Region[] })} />
      <MultiSelect label="Role" options={resourceRoles.map((role) => [role, role])} value={saved.filter.roles} onChange={(value) => setFilter({ roles: value as ResourceRole[] })} />
      <MultiSelect label="Team member" options={people.map((name) => [name, name === meName ? `${name} (me)` : name])} value={saved.filter.people} onChange={(value) => setFilter({ people: value })} />
      <MultiSelect label="Stream" options={streamOptions.map((stream) => [stream.key, stream.title])} value={saved.filter.streams} onChange={(value) => setFilter({ streams: value })} />
      <ProductOwnerFilter filter={owners} />
      <button type="button" className="ghost" disabled={!filtered && !periodChanged} onClick={() => { update({ filter: noFilter, period: defaultPeriod(month) }); owners.change([]) }}>Reset filters</button>
      {canLock && <ProfilePicker settings={shared} value={viewProfile} onChange={setViewProfile} />}
    </FilterBar>}>
    {/* OV-17: release 1 of retiring this page — Team Capacity has its tiles and tabs now; the page is removed later. */}
    <Notice className="team-overview-moving">Team overview is moving to <strong>Team Capacity</strong>. Its six tiles and the tabs Capacity and workload (there: Workload), Streams, Plan quality, Old Calculation and Definitions are on Team Capacity now; the Utilization tab stays here for now. A later version removes this page. <button type="button" className="text-button" onClick={() => navigate('teamcapacity')}>Open Team Capacity →</button></Notice>
    <PageViewForEveryone entryKey="dashboard" what="Team overview period, filters and tab" value={saved} onUse={(value) => setSaved(load(month, value))} />
    <p className="muted dash-scope">{periodLabel} · {all.people} {all.people === 1 ? 'person' : 'people'} · {rows.length} person-months · {filterNote}{months.some((entry) => activeFigureLock(settings, entry)) && <> · <span role="note">🔒 Locked figures: {months.filter((entry) => activeFigureLock(settings, entry)).map((entry) => { const lock = activeFigureLock(settings, entry)!; return `${short(entry)} (${lock.profileName}, ${formatDateTime(lock.lockedOn)} by ${lock.lockedBy})` }).join(', ')}</span></>}{notNow.length > 0 && <> · <span className="warning-text">{notNow.length === 1 ? `${short(notNow[0])} is` : `${notNow.map(short).join(', ')} are`} not finished: {notNow.length === 1 ? 'its' : 'their'} ratios are not results</span></>} <Info label="Utilization colours">{profileFormula(defaultProfile(settings), settings)} Locked months keep the figures they were locked with. <span className="util util-over">↑ red</span> above {bands.overloadedAt}% (overloaded), <span className="util util-balanced">green</span> balanced, <span className="util util-spare">↓ blue</span> below {bands.availableBelow}% (spare). The thresholds come from Admin → Capacity & time and apply to every number on this page. Hour differences carry no colour: + and − only say the direction. Partial and future months do not establish spare capacity or results.</Info></p>
    {!rows.length ? <EmptyState title="No Time Writing data for this selection." detail="Change the period or filters, refresh from Azure, or load the synthetic sample." /> : <>
      <Metrics people={all.people}>
        <Metric label="Planned utilization" setting={gear('plannedUtilization')} value={<Util value={all.planUtil} bands={bands} />} hint={`${formatHours(all.plan)}h plan / ${formatHours(all.capacity)}h capacity`} />
        <Metric label="Actual utilization" value={<Util value={all.actualUtil} bands={bands} />} hint={`${formatHours(all.actual)}h recorded`} />
        <Metric label="Elapsed months: recorded vs planned" value={elapsed.ratio == null ? '—' : formatPercent(elapsed.ratio)} hint={elapsed.plan ? <>{signed(Math.round((elapsed.actual - elapsed.plan) * 100) / 100)} · {formatHours(elapsed.actual)}h of {formatHours(elapsed.plan)}h</> : 'No elapsed month with a plan in the period'} />
        <Metric label={forecast ? `${short(thisMonth)}: projected vs plan` : 'This month: projected vs plan'} value={forecast && forecast.people.length ? signed(forecast.vsPlan) : '—'} hint={forecast && forecast.people.length ? `${formatHours(forecast.projected)}h projected · ${forecast.share}% of the month gone · ${forecast.counts['over-capacity']} heading over capacity` : 'The current month is not in the period'} tone={forecast && forecast.counts['over-capacity'] ? 'negative' : undefined} />
        <Metric label="Planned overload" value={`${overload.over.length} / ${overload.people}`} hint={`People planned above ${bands.overloadedAt}% of capacity over the period`} tone={overload.over.length ? 'negative' : undefined} />
        <Metric label="Unplanned capacity" setting={gear('unplannedCapacity')} value={signed(all.gap)} hint={all.gap >= 0 ? 'Capacity − plan over the period: not yet allocated' : 'Capacity − plan: the plan is above capacity'} />
      </Metrics>
      <div className="overview-tabs dash-tabs" role="tablist" aria-label="Dashboard sections">{tabs.map(([key, label]) => <button key={key} type="button" role="tab" aria-selected={saved.tab === key} className={`backlog-tab ${saved.tab === key ? 'backlog-tab-active' : ''}`} onClick={() => update({ tab: key })}>{label}</button>)}</div>
      {saved.tab !== 'overview' && <nav className="dash-trail" aria-label="Where you are"><button type="button" className="text-button" onClick={() => update({ tab: 'overview' })}>Team overview</button> › <span>{tabs.find(([key]) => key === saved.tab)?.[1]}</span></nav>}
      <div className="publish-tab-body" data-publish-tab-body ref={(element) => { tabBox.current = element; registerPublishParts(element, publishParts); return () => registerPublishParts(element, null) }}>{tabBody(saved.tab)}</div>
      {drawing && <div className="publish-offscreen" ref={offBox} inert>{drawing.keys.filter((key) => key !== drawing.open).map((key) => <div key={key} data-publish-part={key}>{tabBody(key, true)}</div>)}</div>}
    </>}
  </Page>
}


const noViews = { views: { schema: 1, kind: 'personal-views', sections: {}, menu: { pinned: [], hidden: [] }, filters: {} }, note: '', inGit: false, sections: () => undefined, setSections: () => {}, resetSections: () => {}, menu: { pinned: [], hidden: [] }, setMenu: () => {}, filter: () => undefined, setFilter: () => {}, saveAsDefault: async () => ({ merged: false }), defaultsQueue: { waiting: 0, failed: 0, error: '' }, retryDefaults: async () => [] } as unknown as PersonalViewsStore
