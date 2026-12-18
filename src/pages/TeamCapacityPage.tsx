import { lazy, Suspense, useContext, useMemo, useState, type ReactNode } from 'react'
import { azureEmailsVersion, capacityContext, normalizeProfiles, profileKeyOf, profileOf, regions, resourceRoles, type Region, type ResourceRole } from '../capacity'
import { DataTable, type DataColumn } from '../components/DataTable'
import { MultiSelect } from '../components/MultiSelect'
import { SamePersonDialog } from '../components/SamePersonDialog'
import { EmptyState, Info, Metric, MetricPair, Metrics, Notice, Page, TablePanel, WriteBlocked } from '../components/ui'
import { Util } from '../components/Util'
import { applyFilter, narrowPeriod, personMonths, streamTotals, type Bands, type DashboardFilter, type Period } from '../dashboard'
import { SectionTabs } from '../components/SectionTabs'
import { FilterBar } from '../components/FilterBar'
import { OverviewTiles } from '../components/OverviewTiles'
import { timeWritingMonth } from '../azureInsights'
import { streamCounts } from '../releaseOverview'
import { utcToday } from '../businessTime'
import { thresholdsOf } from '../insightThresholds'
import { defaultProfile, profileFormula } from '../calculationProfiles'
import { monthOfPeriod, monthPeriod, overviewFigures, periodChoices, samePeriod, shortMonth } from '../teamOverview'
import type { Page as PageId } from './registry'
import { actualTint, adhocCell, teamCapacityColumns } from '../teamCapacityColumns'
import { countedFromText, share, utilOf, type TeamCapacityRow } from '../teamCapacityColumnSpecs'
import { recordJob } from '../backgroundJobs'
import { formatDate, formatHours, monthName } from '../format'
import { linkProfile } from '../people'
import { adhocSums, capacitySums, taskSums, teamCapacity, teamCapacityActualStatuses, teamCapacityPlanStatuses, type CapacitySums, type TeamCapacityActualStatus, type TeamCapacityFilter, type TeamCapacityPlanStatus, type TeamCapacityTask } from '../teamCapacity'
import type { AzureWorkspace } from '../useAzureWorkspace'
import type { GitStorage } from '../useGitStorage'
import { ReadOnlyContext, useWriteBlock } from '../useCan'
import { saveBlocked } from '../peopleLog'
import { viewingAs } from '../viewAs'
import type { PageProps } from './types'
import { usePageSettingsGear, useSettingGear } from '../usePageSettingsGear'
import { teamCapacityDataset } from '../builtinInsights'
import { adhocFigures, adhocHoursText, adhocShareHint, adhocShareText, type AdhocFigures } from '../adhocFigures'
// PGB-39: the page's Insights (charts the team adds over the table's rows), in the page's own chunk (NFR-08).
import { BuiltinInsights } from '../components/BuiltinInsights'
import { ViewActions } from '../components/ViewActions'
import { useBuiltinPageTabs } from '../useBuiltinPageTabs'

// CAP-65…CAP-67: Team Capacity — the month of the top bar (UI-STANDARDS §7: one period control), the people's capacity
// after PTO, regional holidays and the shared monthly deductions, beside their planned and actual work.
// CAP-71: team — the members of the Time Writing connection's team, read once per session by the app (none with the sample).
// CAP-79: azure — the report pages' items (the Historical hours merged in before historyCutoff by HIS-05, once in App);
// historyCutoff — the first month from Azure DevOps when a history file exists.
// CAP-87…CAP-90 (the redesign, release 1 of retiring Team overview): month — the top-bar month, the default of the
// period (CAP-88); navigate — the Delivery tile opens Pulse Check; meName — "(me)" in the Team member list of the
// analysis tabs; canEdit — CAP-90: the right of Team overview’s Old Calculation to change Standard Hours and the groups counted
// (layout.defaults, CAP-36, CAP-37); who — the name in the audit entries of those changes.
type Props = { azure: AzureWorkspace; store: PageProps['store']; month: string; git?: GitStorage; team?: readonly { name: string }[]; historyCutoff?: string; navigate?: (page: PageId) => void; meName?: string; canEdit?: boolean; who?: string }
// CAP-87: the built-in tabs, in this order; Team members is the first, today's Team Capacity table. The tiles open
// Workload and Plan quality (CAP-89). The tabs other than Team members are Team overview's and load with the first of
// them that is opened (NFR-08).
const tabs = [['members', 'Team members'], ['workload', 'Workload'], ['streams', 'Streams'], ['quality', 'Plan quality'], ['old', 'Old Calculation'], ['definitions', 'Definitions']] as const
type Tab = typeof tabs[number][0]
const tabKey = 'demand-planning-team-capacity-tab-v1'
const readTab = (): Tab => { try { const value = localStorage.getItem(tabKey); return tabs.some(([key]) => key === value) ? value as Tab : 'members' } catch { return 'members' } }
const saveTab = (tab: Tab) => { try { localStorage.setItem(tabKey, tab) } catch { /* this visit only */ } }
const TeamTab = lazy(() => import('../components/TeamOverviewTabs').then((module) => ({ default: module.TeamTab })))
const hours = (value: number | undefined) => value == null ? '—' : formatHours(value)
const kindLabel: Record<TeamCapacityTask['kind'], string> = { work: 'Work', pto: 'PTO', holiday: 'Holiday', shared: 'Common activity', other: 'Other (NPRA, training)' }
type Row = TeamCapacityRow
// CAP-84: one Status filter for both statuses (the filters and Group by stay on one line, UI-37): "Plan: …" and "Actual: …"
// options; a row matches when it has one of the chosen Plan statuses (any without) and one of the chosen Actual statuses.
const statusOptions: [string, string][] = [...teamCapacityPlanStatuses.map((status): [string, string] => [`plan:${status}`, `Plan: ${status}`]), ...teamCapacityActualStatuses.map((status): [string, string] => [`actual:${status}`, `Actual: ${status}`])]
const statusFilterOf = (values: string[]) => ({
  planStatuses: values.filter(value => value.startsWith('plan:')).map(value => value.slice(5) as TeamCapacityPlanStatus),
  actualStatuses: values.filter(value => value.startsWith('actual:')).map(value => value.slice(7) as TeamCapacityActualStatus),
})
const datesText = (entry: { joinedOn?: string; leftOn?: string }) => [entry.joinedOn && `from ${formatDate(entry.joinedOn)}`, entry.leftOn && `left on ${formatDate(entry.leftOn)}`].filter(Boolean).join(', ')
export function TeamCapacityPage({ azure, store, month: headerMonth, git, team, historyCutoff, navigate, meName = '', canEdit = false, who = 'Admin' }: Props) {
  // SET-50, SET-52: the page ⚙ and the item ⚙s of the tiles a shared setting drives (null without the right, SET-53).
  const settingsGear = usePageSettingsGear(), gear = useSettingGear()
  // PGB-41: tabs of the page's own after its content (＋ Add tab…, Tabs…, Co-owners… in the page's ⋯).
  const tabsUi = useBuiltinPageTabs('teamcapacity')
  // UI-STANDARDS §6: the page ⚙ stays last in the page actions.
  const actions = <>{tabsUi.items.length > 0 && <ViewActions label="page Team Capacity" items={tabsUi.items} />}{settingsGear}</>
  const [filter, setFilter] = useState<TeamCapacityFilter>({})
  // CAP-88: the period of Team overview's Year / Quarter / Month (OV-15, OV-16), starting on the top-bar month; not
  // kept when the page is left, so the page opens on the top-bar month each time. pickedMonth: the month Team members
  // shows of a period of several months.
  const [period, setPeriodState] = useState<Period>(() => monthPeriod(headerMonth))
  const [pickedMonth, setPickedMonth] = useState('')
  const [tab, setTabState] = useState<Tab>(readTab)
  const setTab = (next: Tab) => { setTabState(next); saveTab(next) }
  const today = utcToday()
  // The years offered: Team overview's (OV-15) and the next year, to plan ahead in December as the top-bar month allowed.
  const choices = periodChoices(period, { dataYears: [...azure.items.map((item) => Number(timeWritingMonth(item.title)?.slice(0, 4))), Number(today.slice(0, 4)) + 1], today, month: headerMonth })
  const months = choices.months
  const month = monthOfPeriod(months, headerMonth, pickedMonth)
  const setPeriod = (next: Period) => setPeriodState(narrowPeriod(next, choices.currentYear))
  const [linking, setLinking] = useState<string | null>(null)
  // CAP-70: linking changes the People profiles, as the People drawer does (Edit people); PAL-04: saved to Git at once,
  // so it is disabled with the reason wherever such a save cannot be made (no writable Git token, sample, View as, the
  // roles not loaded, the planning data still one file).
  const rolesRead = !useContext(ReadOnlyContext)
  const blocked = useWriteBlock().noteFor('in People', 'people.edit') || saveBlocked({ connected: Boolean(git?.connected), isSample: azure.isSample || Boolean(git?.isSample), readOnly: Boolean(git?.readOnly), viewingAs: Boolean(viewingAs()), rolesLoaded: rolesRead, planningMode: git?.planningMode ?? 'none' }, true).replace('choose Move to one file per part (above the list)', 'choose Move to one file per part in Admin → People & access → People')
  // KB-237: recomputed when the Azure DevOps e-mails change (the team's members are read after the start fetch).
  const emailsVersion = azureEmailsVersion()
  const settings = useMemo(() => capacityContext(store.state), [store.state, emailsVersion]) // eslint-disable-line react-hooks/exhaustive-deps
  const people = useMemo(() => team?.map(member => member.name), [team])
  const bands: Bands = { overloadedAt: settings.overloadedAt, availableBelow: settings.availableBelow }
  // CAP-89: the analysis of Team overview over the period, with the insight thresholds of Settings (CAP-47) — the
  // same bands and thresholds as there.
  const overviewBands: Bands = { ...bands, thresholds: thresholdsOf(settings) }
  const monthsKey = months.join()
  const everyone = useMemo(() => personMonths(azure.items, monthsKey.split(','), today, settings), [azure.items, monthsKey, today, settings])
  const streamOptions = streamTotals(everyone)
  // No Product Owner filter on Team Capacity (removed 3 Dec 2026: choose the streams); the Stream filter applies.
  const streams = [...(filter.streams ?? [])]
  const overviewFilter: DashboardFilter = { regions: [...(filter.regions ?? [])], roles: [...(filter.roles ?? [])], people: [...(filter.people ?? [])], streams }
  const rows = applyFilter(everyone, overviewFilter)
  const tiles = overviewFigures({ rows, months, today, bands: overviewBands, delivery: streamCounts(store.state, azure.connectionProfiles, months) })
  const utilCell = (hours: number, capacity: number) => <Util value={utilOf(hours, capacity)} bands={bands} unit={false} />
  // CAP-83: the tint of the actual-hours figures — amber while the actuals are not completed (CAP-82, CAP-85), else the band of the
  // actual utilization (over red, balanced green; spare: blue on the tile, none in a row, so the table stays calm).
  // The figures of the Total / team row and (CAP-80) of a group row: the hour sums, the utilizations recomputed from them
  // (sum of planned or actual ÷ sum of available, in the cells' colours); Status and the text columns stay empty.
  const figures = (sums: CapacitySums) => ({
    gross: sums.grossHours, pto: sums.ptoHours, holiday: sums.holidayHours, deductions: sums.sharedHours,
    available: sums.capacityHours, planned: sums.plannedHours, planUtil: utilCell(sums.plannedHours, sums.capacityHours),
    gap: sums.remainingHours, actual: sums.actualHours, actualUtil: utilCell(sums.actualHours, sums.capacityHours),
    actualFree: sums.capacityHours - sums.actualHours,
  })
  const statusValue = [...(filter.planStatuses ?? []).map(status => `plan:${status}`), ...(filter.actualStatuses ?? []).map(status => `actual:${status}`)]
  const model = useMemo(() => teamCapacity({ items: azure.items, month, settings, people }, filter), [azure.items, month, settings, people, filter])
  const check = model.actualsWindow
  // CAP-86: the ad-hoc planned and actual work of a row, a group or the team, with their share of all planned / actual
  // work ("—" when that total is 0 h, and for a month of imported Historical hours, CAP-79) — highlighted in the ad-hoc colour.
  const adhocOf = (sums: { plannedHours: number; actualHours: number; adhocPlannedHours: number; adhocActualHours: number }): AdhocFigures => adhocFigures({ planned: sums.plannedHours, actual: sums.actualHours, adhocPlanned: sums.adhocPlannedHours, adhocActual: sums.adhocActualHours, history: model.history })
  const adhocValues = (figures: AdhocFigures) => ({ adhocPlanned: adhocCell(adhocHoursText(figures.plannedHours)), adhocPlanShare: adhocCell(adhocShareText(figures.planShare)), adhocActual: adhocCell(adhocHoursText(figures.actualHours)), adhocActualShare: adhocCell(adhocShareText(figures.actualShare)) })
  const adhocExport = (figures: AdhocFigures) => ({ adhocPlanned: figures.plannedHours ?? '—', adhocPlanShare: figures.planShare ?? '—', adhocActual: figures.actualHours ?? '—', adhocActualShare: figures.actualShare ?? '—' })
  // MYD-34: the columns after Team member are the shared ones (the My hours table of My dashboard draws the same).
  // CAP-80: Group by Role, Region, Plan status or Actual status (CAP-84); not by a person, a date or a figure.
  const columns: DataColumn<Row>[] = [
    { id: 'person', label: 'Team member', value: row => row.name, groupable: false },
    ...teamCapacityColumns({ settings, planBelow: model.planBelow, actualsBelow: model.actualsBelow, actualsWindow: check }, bands),
  ]
  const taskColumns: DataColumn<TeamCapacityTask>[] = [
    // CAP-79: an imported row is plain text marked (Historical hours) — it is not in Azure DevOps.
    // CAP-80: Group by Epic ID, Feature ID or Type, with the hours of each group.
    { id: 'task', label: 'Task', groupable: false, value: task => task.title, render: task => task.imported ? <>{task.title} <span className="muted">(Historical hours)</span></> : task.url ? <a href={task.url} target="_blank" rel="noreferrer">{task.title}</a> : task.title,
      exportValue: task => task.imported ? `${task.title} (Historical hours)` : task.title },
    { id: 'epic', label: 'Epic ID', value: task => task.epicId ?? '—', shown: task => task.epicId == null ? '' : String(task.epicId) },
    { id: 'feature', label: 'Feature ID', value: task => task.featureId ?? '—', shown: task => task.featureId == null ? '' : String(task.featureId) },
    { id: 'story', label: 'User Story ID', value: task => task.storyId ?? '—', groupable: false },
    { id: 'type', label: 'Type', value: task => kindLabel[task.kind] },
    { id: 'plan', label: 'Original estimate (h)', value: task => task.originalEstimate ?? '', align: 'right', groupable: false },
    { id: 'actual', label: 'Completed work (h)', value: task => task.completedWork ?? '', align: 'right', groupable: false },
  ]
  if (!azure.items.length) return <Page actions={actions}>{tabsUi.notice}{tabsUi.wrap(<EmptyState title="No work items yet." detail="Fetch the Time Writing data from Azure DevOps to see the team's capacity." />)}{tabsUi.dialogs}</Page>
  const options = (values: readonly string[]): [string, string][] => values.map(value => [value, value])
  const selected = filter.people?.length === 1 ? model.rows.find(row => row.name === filter.people?.[0]) : undefined
  const { totals } = model
  const teamAdhoc = adhocOf(model.adhocTotals)
  // CAP-79: the months before the cut-off of the Historical hours count the imported hours (HIS-05).
  const historicalUntil = historyCutoff && month < historyCutoff ? monthName(historyCutoff) : ''
  const historyInfo = historyCutoff ? ` Hours before ${monthName(historyCutoff)} from Historical hours (Admin → Data & history → Historical hours); from ${monthName(historyCutoff)} on, Azure DevOps — never both for a month.` : ''
  const source = linking ? settings.profiles?.[linking] : undefined
  // CAP-70, PAL-04: the same change of the profiles as Admin's People drawer — one commit to Git at once with its
  // entries of the People and access log (the work email of each name for the entries, CAP-68's emails).
  async function link(from: string, to: string) {
    try {
      if (!git || blocked) throw new Error(blocked || 'Connect Git storage first.')
      const targetKey = profileKeyOf(to, settings) ?? to
      const base = normalizeProfiles(store.state.resourceProfiles)
      const { detail, profiles } = linkProfile(base, from, to, targetKey)
      await git.savePeople({ message: `People & access: Same person as… ${from} → ${to}`, profiles: { base, mine: profiles, link: { from, to } }, emailOf: (name) => settings.azureEmails?.[name] })
      store.update((draft) => { draft.audits.unshift({ id: crypto.randomUUID(), timestamp: new Date().toISOString(), actor: 'u-owner', action: 'Update', entity: 'Resource', entityId: to, detail: detail.slice(0, 2000) }); return draft })
      recordJob('people-profile', `Same person · ${to}`, { text: `${detail} Saved to Git with its change log entries.` })
      setLinking(null)
    } catch (failure) {
      recordJob('people-profile', `Same person · ${to}`, { text: `Not linked: ${failure instanceof Error ? failure.message : String(failure)}`, failed: true })
    }
  }
  // PUB-11: the filters as set, for a published file (Team member: names — PUB-09).
  const publishFilters = [{ label: 'Period', values: [choices.label] }, ...(tab === 'members' && months.length > 1 ? [{ label: 'Month shown', values: [monthName(month)] }] : []), { label: 'Region', values: [...(filter.regions ?? [])] }, { label: 'Role', values: [...(filter.roles ?? [])] }, { label: 'Team member', values: [...(filter.people ?? [])], person: true }, { label: 'Stream', values: [...(filter.streams ?? [])] }, { label: 'Status', values: [...statusValue] }]
  // Reset filters: the table's (Team members, as before: the period stays) or the page's (the analysis tabs: the period
  // goes back to the top-bar month too, as on Team overview).
  const resetFilters = () => setFilter({})
  const resetAll = () => { resetFilters(); setPeriodState(monthPeriod(headerMonth)); setPickedMonth('') }
  const periodChanged = !samePeriod(period, monthPeriod(headerMonth))
  // CAP-88: Team members shows one month: of a period of several months, the one chosen here (the top-bar month while it
  // is in the period, else the period's last month).
  const monthChoice = months.length > 1 ? <label className="inline-select">Month shown<select aria-label="Month shown" value={month} onChange={event => setPickedMonth(event.target.value)}>{months.map(entry => <option key={entry} value={entry}>{monthName(entry)}</option>)}</select></label> : null
  // The analysis tabs (Team overview's): the scope line, then the tab; loaded with the first one opened (NFR-08).
  const chartPeople = new Set(applyFilter(everyone, { ...overviewFilter, streams: [] }).map(row => row.person))
  const filtered = Boolean(overviewFilter.regions.length || overviewFilter.roles.length || overviewFilter.people.length || streams.length)
  const chartItems = filtered ? azure.items.filter(item => item.workItemType !== 'Task' || !item.assignedTo || chartPeople.has(item.assignedTo)) : azure.items
  const notNow = months.filter(entry => entry >= today.slice(0, 7))
  const analysis = (key: Exclude<Tab, 'members'>): ReactNode => <>
    <p className="muted dash-scope">{choices.label} · {tiles.all.people} {tiles.all.people === 1 ? 'person' : 'people'} · {rows.length} person-months{notNow.length > 0 && <> · <span className="warning-text">{notNow.length === 1 ? `${shortMonth(notNow[0])} is` : `${notNow.map(shortMonth).join(', ')} are`} not finished: {notNow.length === 1 ? 'its' : 'their'} ratios are not results</span></>} <Info label="Utilization colours">{profileFormula(defaultProfile(settings), settings)} <span className="util util-over">↑ red</span> above {bands.overloadedAt}% (overloaded), <span className="util util-balanced">green</span> balanced, <span className="util util-spare">↓ blue</span> below {bands.availableBelow}% (spare). The thresholds come from Admin → Capacity & time and apply to every number on this page. Hour differences carry no colour: + and − only say the direction. Partial and future months do not establish spare capacity or results.</Info></p>
    {!rows.length ? <EmptyState title="No Time Writing data for this selection." detail="Change the period or filters, refresh from Azure, or load the synthetic sample." />
      : <Suspense fallback={<p className="muted" role="status">Loading the tab…</p>}><TeamTab tab={key} rows={rows} months={months} today={today} bands={overviewBands} settings={settings} items={azure.items} chartItems={chartItems} filter={overviewFilter} headerMonth={headerMonth} store={store} who={who} canEdit={canEdit} canLock={false} /></Suspense>}
  </>
  const membersTab = <>
    <Metrics people={model.rows.length}>
      <Metric label="Full capacity (h)" setting={gear('fullCapacity')} value={hours(totals.grossHours)} />
      <Metric label="PTO (h)" setting={gear('pto')} value={hours(totals.ptoHours)} hint="Actual when recorded, otherwise planned" />
      <Metric label="Holidays (h)" setting={gear('holidays')} value={hours(totals.holidayHours)} />
      <Metric label="Standard deductions (h)" setting={gear('deductions')} value={hours(totals.sharedHours)} />
      <Metric label="Available (h)" value={hours(totals.capacityHours)} />
      <Metric label="Planned work (h)" value={hours(totals.plannedHours)} hint={<Util value={utilOf(totals.plannedHours, totals.capacityHours)} bands={bands} />} />
      {/* CAP-86: the ad-hoc part of the planned work and its share, in the ad-hoc colour. */}
      <Metric label="Ad-hoc plan (h)" value={adhocCell(adhocHoursText(teamAdhoc.plannedHours))} hint={model.history ? 'Historical hours carry no ad-hoc mark' : adhocShareHint(teamAdhoc.planShare, 'planned work')} />
      {/* CAP-83: the tile tinted by the team's actual side; CAP-82's threshold is behind its ⚙ (with the bands). */}
      <Metric label="Actual work (h)" setting={gear('actual')} value={hours(totals.actualHours)} band={actualTint(model.teamActualsNotCompleted, totals.actualHours, totals.capacityHours, true, bands)}
        hint={<>{model.teamActualsNotCompleted ? 'Actuals not completed · ' : ''}<Util value={utilOf(totals.actualHours, totals.capacityHours)} bands={bands} /></>} />
      <Metric label="Ad-hoc actual (h)" value={adhocCell(adhocHoursText(teamAdhoc.actualHours))} hint={model.history ? 'Historical hours carry no ad-hoc mark' : adhocShareHint(teamAdhoc.actualShare, 'actual work')} />
      {/* CAP-83, CAP-85: one tile, two counts — Planning not completed | Actuals not completed (CAP-82, only in its window). */}
      <MetricPair label="Not completed (people)" parts={[
        { label: 'Planning', value: String(totals.planningNotCompleted), note: `Planning not completed: ${totals.planningNotCompleted} of ${totals.people} people — planned work below ${model.planBelow}% of the available hours, none planned included` },
        { label: 'Actuals', value: check.open ? String(model.actualsNotCompleted) : '—', note: check.open ? `Actuals not completed: ${model.actualsNotCompleted} of ${totals.people} people — actual work below ${model.actualsBelow}% of planned work (checked until ${formatDate(check.until)})` : `Actuals not completed is checked from ${formatDate(check.from)} until ${formatDate(check.until)}` },
      ]} />
    </Metrics>
    <TablePanel title="Team workload" count={`${model.rows.length} of ${model.options.people.length} people`} info={`Everyone in the team for the month: the members of the Time Writing connection's team, the people with Tasks in the month and the people added in People — not those marked Not part of the team, in a role not counted, or not employed in the month (Time tracking started, Left on). PTO uses completed work when recorded, including zero, otherwise the original estimate. The Stream filter narrows work hours; capacity remains the person's own. Planning not completed (highlighted): the person has available hours in the month but their own planned work (Original Estimates on month Tasks of any stream, whatever the Stream filter) is below the set share of them, none planned included; someone with no available hours (e.g. a month of leave) is not flagged.${historyInfo}`}>
      {model.unmatchedProfiles.length > 0 && <Notice tone="warning" className="team-capacity-unmatched">
        <p>Dates saved for names with no work in Azure DevOps: {model.unmatchedProfiles.map(entry => `${entry.name} (${datesText(entry)})`).join(', ')}. They count for no one: a person Azure DevOps lists under another name is counted from the default (see Counted from). Link the saved name to that person with Same person as… (also in Admin → People & access → People, Status Not in Azure DevOps).</p>
        <WriteBlocked reason={blocked} />
        <ul className="team-capacity-unmatched-list">{model.unmatchedProfiles.map(entry => <li key={entry.name}><strong>{entry.name}</strong> ({datesText(entry)}){' '}
          <button type="button" className="ghost" disabled={Boolean(blocked)} title={blocked || undefined} aria-label={`Same person as… ${entry.name}`} onClick={() => setLinking(entry.name)}>Same person as…</button></li>)}</ul>
      </Notice>}
      <DataTable className="team-capacity-striped" id="team-capacity" columns={columns} rows={model.rows} rowKey={row => row.name} exportName="Team capacity" publishPeople={{ kind: 'rows' }}
        rowClassName={row => row.planningNotCompleted ? 'tvl-hl tvl-hl-amber' : undefined}
        // CAP-66, CAP-80, UI-37: the page's one filter (the tiles and the Total / team row follow it) as the table's
        // toolbar, Group by on its line; grouped by Role, then Region until a view says otherwise; group subtotals.
        toolbar={<div className="button-row" role="group" aria-label="Team capacity filters">
          {monthChoice}
          <MultiSelect label="Region" options={options(model.options.regions)} value={[...(filter.regions ?? [])]} onChange={values => setFilter(current => ({ ...current, regions: values as Region[] }))} />
          <MultiSelect label="Role" options={options(model.options.roles)} value={[...(filter.roles ?? [])]} onChange={values => setFilter(current => ({ ...current, roles: values as ResourceRole[] }))} />
          <MultiSelect label="Team member" options={options(model.options.people)} value={[...(filter.people ?? [])]} onChange={values => setFilter(current => ({ ...current, people: values }))} search />
          <MultiSelect label="Stream" options={model.options.streams} value={[...(filter.streams ?? [])]} onChange={values => setFilter(current => ({ ...current, streams: values }))} search />
          <MultiSelect label="Status" options={statusOptions} value={statusValue} onChange={values => setFilter(current => ({ ...current, ...statusFilterOf(values) }))} />
          <button type="button" className="ghost" onClick={resetFilters}>Reset filters</button>
        </div>}
        groupFilter filterByColumn={false} defaultGroupBy={['role', 'region']} groupTotals={rows => ({ ...figures(capacitySums(rows)), ...adhocValues(adhocOf(adhocSums(rows))) })}
        totals={{ label: 'Total / team', values: { ...figures(totals), ...adhocValues(teamAdhoc) }, exportValues: { ...adhocExport(teamAdhoc),
        gross: totals.grossHours, pto: totals.ptoHours, holiday: totals.holidayHours, deductions: totals.sharedHours,
        available: totals.capacityHours, planned: totals.plannedHours, planUtil: share(totals.plannedHours, totals.capacityHours),
        gap: totals.remainingHours, actual: totals.actualHours, actualUtil: share(totals.actualHours, totals.capacityHours),
        actualFree: totals.capacityHours - totals.actualHours,
      } }} empty="No people match the selected filters." />
    </TablePanel>
    {/* PGB-39: the Insights over the rows above (with the table's filters). */}
    <BuiltinInsights page="teamcapacity" dataset={teamCapacityDataset(model.rows, monthName(month))} />
    {selected && <TablePanel title={`${selected.name} · Time Writing`} detail={`Counted from ${countedFromText(selected)}`} count={`${selected.tasks.length} of ${selected.tasks.length} tasks`} info={`Original Estimate and Completed Work from the selected month's Tasks.${historicalUntil ? ` Before ${historicalUntil} these are the rows of the imported Historical hours, marked (Historical hours): no link (they are not in Azure DevOps), and an Epic or Feature ID only where the row names one in the fetched data.` : ''}`}>
      <DataTable className="team-capacity-striped" id="team-capacity-person" columns={taskColumns} rows={selected.tasks} rowKey={task => task.key} exportName="Team member Time Writing" publishPeople={{ kind: 'one' }}
        groupFilter filterByColumn={false} groupTotals={tasks => { const sums = taskSums(tasks); return { plan: sums.originalEstimate ?? '', actual: sums.completedWork ?? '' } }} empty={`No Tasks in ${monthName(month)}.`} />
    </TablePanel>}
  </>
  const peopleOptions = [...new Set(everyone.map(row => row.person))].sort((a, b) => a.localeCompare(b)).map((name): [string, string] => [name, name === meName ? `${name} (me)` : name])
  // CAP-87, UI-33: the period bar on the row of the page actions (⚙ last) — Year, Quarter, Month, then on the analysis
  // tabs the filters of the page (on Team members they are the table's toolbar, as before) and Reset filters.
  const bar = <FilterBar id="page:teamcapacity" label="Team Capacity period and filters">
    <MultiSelect label="Year" options={choices.years.map(year => [String(year), String(year)])} value={period.years.map(String)} onChange={value => setPeriod({ ...period, years: value.map(Number) })} />
    <MultiSelect label="Quarter" options={choices.quarterOptions} value={period.quarters} onChange={value => setPeriod({ ...period, quarters: value })} />
    <MultiSelect label="Month" options={choices.monthOptions} value={period.months} onChange={value => setPeriod({ ...period, months: value })} />
    {tab !== 'members' && <>
      <MultiSelect label="Region" options={options(regions)} value={[...(filter.regions ?? [])]} onChange={values => setFilter(current => ({ ...current, regions: values as Region[] }))} />
      <MultiSelect label="Role" options={options(resourceRoles)} value={[...(filter.roles ?? [])]} onChange={values => setFilter(current => ({ ...current, roles: values as ResourceRole[] }))} />
      <MultiSelect label="Team member" options={peopleOptions} value={[...(filter.people ?? [])]} onChange={values => setFilter(current => ({ ...current, people: values }))} search />
      <MultiSelect label="Stream" options={streamOptions.map((stream): [string, string] => [stream.key, stream.title])} value={streams} onChange={values => setFilter(current => ({ ...current, streams: values }))} search />
    </>}
    {tab !== 'members' && <button type="button" className="ghost" disabled={!filtered && !periodChanged} onClick={resetAll}>Reset filters</button>}
  </FilterBar>
  const sections = tabs.map(([key, label]) => ({ key, label, node: key === 'members' ? membersTab : analysis(key) }))
  const intro = tab === 'members'
    ? `Capacity in ${monthName(month)} after PTO, regional holidays and standard deductions, beside the planned and actual work${historicalUntil ? ` — from Historical hours, as every month before ${historicalUntil}` : ''}.`
    : `The team over ${choices.label}: capacity, workload, streams and plan quality, with one utilization model.`
  // CAP-87, PGB-41: the built-in tabs, then the page's added tabs (＋ Add tab…) in the same row; an added tab chosen is
  // shown until a built-in tab is chosen again.
  const added = tabsUi.sections ?? []
  const shownTab = tabsUi.chosen && added.some(entry => entry.key === tabsUi.chosen) ? tabsUi.chosen : tab
  const chooseTab = (key: string) => { if (tabs.some(([entry]) => entry === key)) { setTab(key as Tab); tabsUi.choose?.('@main') } else tabsUi.choose?.(key) }
  return <Page className="team-capacity-page" publishFilters={publishFilters} intro={intro} bar={bar} actions={actions}>
    {tabsUi.notice}
    {/* CAP-89: Team overview's six headline tiles over the period, each opening its tab (Delivery: Pulse Check). */}
    <OverviewTiles figures={tiles} bands={overviewBands} capacity={{ label: 'Workload', open: () => chooseTab('workload') }} quality={{ label: 'Plan quality', open: () => chooseTab('quality') }} openPulse={() => navigate?.('pulse')} />
    <SectionTabs page="pages:team-capacity" remember={false} label="Team Capacity tabs" chosen={shownTab} onChoose={chooseTab} sections={[...sections, ...added]} />
    {tabsUi.dialogs}
    {linking && source && <SamePersonDialog eyebrow="TEAM CAPACITY · SAME PERSON" from={linking} profile={source} blocked={blocked}
      targets={model.linkTargets.filter(name => name !== linking).map(name => ({ name, profile: profileOf(name, settings) }))}
      onClose={() => setLinking(null)} onLink={to => { void link(linking, to) }} />}
  </Page>
}
