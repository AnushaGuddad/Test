import { csvSafe } from './csv.ts'
import { asDate } from './tableDefaults.ts'
import type { XlsxCell, XlsxSheet } from './xlsx.ts'
import type { DayRange } from './businessTime.ts'
import type { AzureWorkItem } from './domain'
import type { ReleaseStream } from './releaseOverview.ts'
import { closedOn } from './pulseCheck.ts'
import { periodComparison, periodStreams, periodWorkFlow } from './pulsePeriods.ts'
import { periodReleaseRows, type CountedReleaseRow, type SourceProfile, type WindchillData } from './pulseReleaseRows.ts'
import { windchillLinesOf } from './cumulativeReleases.ts'
import { streamLabel } from './streams.ts'
import { monthName, pad2 } from './format.ts'

// QV-105 Pulse Check → Download (Excel): one workbook of a Quarter / Half-year / Year, PI or Date range view — the
// Summary (the tiles, the period table and the Work closed and opened table, as the page shows them, with the period's
// dates and when the file was made) and the rows behind every count: Releases data (periodReleaseRows, the rows of the
// page's Counted releases table, for this period and the period compared with) and Work items data (the Features and
// User Stories periodWorkFlow counted). Every figure comes from the page's own functions (periodComparison over
// periodStreams, periodReleaseRows, periodWorkFlow) with the page's inputs, so nothing is counted a second way. Plain
// cells: numbers as numbers, dates as real Excel dates, text as text with formula-like values neutralised as in the CSV
// exports (csvSafe, CON-69). Built only when the person asks for it; nothing is read or written.

export interface PulsePeriodSlices { label: string; months: string[]; days: (DayRange | undefined)[]; perMonth: ReleaseStream[][] }
export interface PulseWorkbookInput {
  current: PulsePeriodSlices
  // The period compared with; previousWhy: why there is none (its counts are "—" and it has no rows).
  previous: PulsePeriodSlices
  previousWhy?: string
  running?: string
  windchill: WindchillData
  profiles?: readonly SourceProfile[]
  items: AzureWorkItem[]
  absenceEpicId?: number
  counted: (stream: string) => boolean
  // The streams the Streams filter leaves out, as their labels.
  notCounted?: string[]
  made: Date
}

const text = (value: unknown): XlsxCell => { const shown = value == null ? '' : String(value); return shown ? csvSafe(shown) : '' }
const dateCell = (value: string | undefined): XlsxCell => (value ? asDate(value) : undefined) ?? ''
const day = (iso: string): XlsxCell => { const [y, m, d] = iso.split('-').map(Number); return { date: new Date(y, m - 1, d), time: false } }
const lastDay = (month: string) => { const [y, m] = month.split('-').map(Number); return `${month}-${pad2(new Date(Date.UTC(y, m, 0)).getUTCDate())}` }
// The first and last day a period counts: a Date range's days, else its months from the 1st to the last day.
export function periodBounds(period: Pick<PulsePeriodSlices, 'months' | 'days'>) {
  if (!period.months.length) return undefined
  const last = period.months.length - 1
  return { from: period.days[0]?.from ?? `${period.months[0]}-01`, to: period.days[last]?.to ?? lastDay(period.months[last]) }
}

// The page's own counts for a period (`of` in PulseCheckPage): periodStreams over the month's streams and Windchill lines.
type WithWindchill = PulsePeriodSlices & { windchill: WindchillData }
const streamsOf = (period: WithWindchill) => periodStreams(period.perMonth, period.months.map((month, index) => windchillLinesOf(period.windchill, month, period.days[index])))

export const releaseDataHeadings = ['Period', 'Stream', 'Counted as', 'Release', 'Release type', 'Counted on', 'Months', 'Source', 'Data from', 'State', 'ID', 'Link', 'Documents', 'Details', 'Counted']
export const workDataHeadings = ['Counted as', 'Month', 'ID', 'Title', 'Type', 'State', 'Stream (Epic)', 'Epic ID', 'Assigned to', 'Created', 'Closed Date', 'Closed date from', 'Changed', 'Counted on', 'Link']
const closedFrom: Record<NonNullable<AzureWorkItem['closedDateFrom']>, string> = { 'state-change': 'State Change Date', resolved: 'Resolved Date', history: 'History' }

// Everything the workbook holds, worked out once: the table's rows, the tiles, the release rows and the work items.
export function pulseWorkbookData(input: PulseWorkbookInput) {
  const current: WithWindchill = { ...input.current, windchill: input.windchill }, previous: WithWindchill = { ...input.previous, windchill: input.windchill }
  const rows = periodComparison(streamsOf(current), streamsOf(previous))
  const countedRows = rows.filter((row) => input.counted(row.name))
  const total = countedRows.reduce((sum, row) => sum + row.releases, 0), totalBefore = countedRows.reduce((sum, row) => sum + row.previousReleases, 0)
  const releaseRows = (period: PulsePeriodSlices) => periodReleaseRows(period.months, period.perMonth, input.windchill, input.profiles ?? [], period.days)
  const flow = periodWorkFlow(input.items, input.current.months, input.absenceEpicId, undefined, input.current.days)
  return { rows, total, totalBefore, current: releaseRows(input.current), previous: input.previousWhy ? [] : releaseRows(input.previous), flow }
}

// data: pulseWorkbookData(input) when the caller already has it (counted once per click).
export function pulseWorkbookSheets(input: PulseWorkbookInput, data = pulseWorkbookData(input)): XlsxSheet[] {
  const { label } = input.current, previous = input.previous.label, why = input.previousWhy
  const bounds = periodBounds(input.current), before = why ? undefined : periodBounds(input.previous)
  const none: XlsxCell[] = []
  const flow = data.flow
  const summary: XlsxCell[][] = [
    [text('Pulse Check'), text(label)],
    [text('Period'), text(label)],
    [text('From'), bounds ? day(bounds.from) : ''],
    [text('To'), bounds ? day(bounds.to) : ''],
    [text('Months'), text(input.current.months.map(monthName).join(', '))],
    [text('Compared with'), text(why ? `${previous} (${why})` : previous)],
    [text('Compared from'), before ? day(before.from) : ''],
    [text('Compared to'), before ? day(before.to) : ''],
    [text('Streams not counted'), text(input.notCounted?.length ? input.notCounted.join(', ') : 'None — every stream counts')],
    [text('Made on'), { date: input.made, time: true }],
    ...(input.running ? [[text('Note'), text(input.running)]] : []),
    none,
    [text('Tile'), text('Value'), text('Comparison')],
    [text(`Releases · ${label}`), data.total, text(why ?? `${previous}: ${data.totalBefore}`)],
    [text('Change'), why ? text('—') : data.total - data.totalBefore, text(why ?? `against ${previous}`)],
    [text('Features closed'), flow.totals.Feature.closed, text(`${flow.totals.Feature.created} opened`)],
    [text('User Stories closed'), flow.totals['User Story'].closed, text(`${flow.totals['User Story'].created} opened`)],
    none,
    [text(`Releases · ${label} vs ${previous}`)],
    [text('Stream'), text(`Releases ${label}`), text(`Releases ${previous}`), text('Change'), text(`Documents / supported ${label}`), text('Documents or supported'), text('Counted')],
    ...data.rows.map((row): XlsxCell[] => [text(streamLabel(row.name)), row.releases, why ? text('—') : row.previousReleases, why ? text('—') : row.releases - row.previousReleases, row.supported ?? row.documents, text(row.supported != null ? 'Supported' : 'Documents'), text(input.counted(row.name) ? 'Counted' : 'Not counted')]),
    [text('Total'), data.total, why ? text('—') : data.totalBefore, why ? text('—') : data.total - data.totalBefore],
    none,
    [text(`Work closed and opened · ${label}`)],
    [text('Stream (Epic)'), text('Epic ID'), text('Features opened'), text('Features closed'), text('Stories opened'), text('Stories closed')],
    ...flow.streams.map((stream): XlsxCell[] => [text(stream.title), stream.epic?.id ?? '', stream.counts.Feature.created, stream.counts.Feature.closed, stream.counts['User Story'].created, stream.counts['User Story'].closed]),
    [text('Total'), '', flow.totals.Feature.created, flow.totals.Feature.closed, flow.totals['User Story'].created, flow.totals['User Story'].closed],
  ]
  const releaseLine = (period: string) => (row: CountedReleaseRow): XlsxCell[] => [text(period), text(streamLabel(row.stream)), text(row.kind), text(row.release), text(row.type), dateCell(row.date), text(row.months.map(monthName).join(', ')), text(row.source), dateCell(row.fetchedAt), text(row.state), row.id ?? '', text(row.url), row.documents ?? '', text(row.details), text(input.counted(row.stream) ? 'Counted' : 'Not counted')]
  const releases: XlsxCell[][] = [releaseDataHeadings.map(text), ...data.current.map(releaseLine(label)), ...data.previous.map(releaseLine(previous))]
  const epicOf = new Map(flow.streams.map((stream) => [stream.key, stream.epic?.id]))
  const work: XlsxCell[][] = [workDataHeadings.map(text), ...flow.items.map(({ item, stream, streamKey, change, month }): XlsxCell[] => {
    const closed = closedOn(item)
    return [text(change === 'closed' ? 'Closed' : 'Opened'), text(monthName(month)), item.id, text(item.title), text(item.workItemType), text(item.state), text(stream), (streamKey ? epicOf.get(streamKey) : undefined) ?? '', text(item.assignedTo), dateCell(item.createdDate), dateCell(item.closedDate), text(item.closedDate ? item.closedDateFrom ? closedFrom[item.closedDateFrom] : 'Closed Date' : closed ? 'Changed Date' : ''), dateCell(item.changedDate), dateCell(change === 'closed' ? closed : item.createdDate), text(/^https:\/\//i.test(item.url ?? '') ? item.url : '')]
  })]
  return [
    { name: 'Summary', rows: summary, widths: [34, 22, 22, 12, 24, 22, 14] },
    { name: 'Releases data', rows: releases, freeze: true, widths: [16, 24, 12, 32, 16, 18, 22, 22, 18, 12, 10, 30, 11, 40, 12] },
    { name: 'Work items data', rows: work, freeze: true, widths: [11, 16, 9, 44, 12, 12, 28, 9, 22, 18, 18, 18, 18, 18, 30] },
  ]
}

// The file's name: Pulse-Check-<the period as its Export names it>.xlsx ("Pulse-Check-Q4-2026.xlsx").
export const pulseWorkbookName = (exportLabel: string) => `Pulse-Check-${exportLabel}`.replace(/[^\w.-]+/g, '-') + '.xlsx'
