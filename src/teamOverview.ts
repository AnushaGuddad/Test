import { offeredMonths, offeredQuarters, periodMonths, periodQuarters, periodYears, plannedOverload, quarterOf, totals, type Bands, type Period, type PersonMonth } from './dashboard.ts'
import { healthScore, monthForecast, planAccuracy } from './insights.ts'
import { defaultInsightThresholds } from './insightThresholds.ts'
import { monthName } from './format.ts'
import type { StreamCounts } from './releaseOverview.ts'

// The parts of Team overview that Team Capacity shares (CAP-87…CAP-89): the period of the Year / Quarter / Month filter
// (OV-15, OV-16) and the figures of the six headline tiles (MYD-10). Kept free of React so both pages and the tests
// (tests/team-overview.test.mjs) use one calculation: the tiles show the same numbers on both pages for the same data.

// OV-15: Team overview's period starts on the year and quarter of the top-bar month (Reset filters goes back to it).
export const overviewPeriod = (month: string): Period => ({ years: [Number(month.slice(0, 4))], quarters: [`${month.slice(0, 4)}-Q${quarterOf(month)}`], months: [] })
// CAP-88: Team Capacity's period starts on the top-bar month itself — its year, its quarter and the month — so the page
// shows one month, as before the redesign, until the viewer chooses more.
export const monthPeriod = (month: string): Period => ({ years: [Number(month.slice(0, 4))], quarters: [`${month.slice(0, 4)}-Q${quarterOf(month)}`], months: [month] })
export const samePeriod = (a: Period, b: Period) => JSON.stringify(a) === JSON.stringify(b)

export const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
// "Apr 26": a month in the short form of the charts and lists.
export const shortMonth = (month: string) => new Intl.DateTimeFormat('en', { month: 'short', year: '2-digit' }).format(new Date(`${month}-01T00:00:00`))

// OV-15, OV-16: what the three drop-downs offer for a period and what it counts. years: the years with Time Writing data
// (dataYears), this year, the top-bar month's year and any chosen; quarters: those of the years that count; months:
// those of the quarters that count. label: one month by name; whole years as "2026 (whole year)"; several years as the
// months; else the quarters or months.
export function periodChoices(period: Period, { dataYears, today, month }: { dataYears: number[]; today: string; month: string }) {
  const currentYear = Number(today.slice(0, 4))
  const years = [...new Set([...dataYears.filter((year) => year > 2000), ...period.years, currentYear, Number(month.slice(0, 4))])].sort((a, b) => a - b)
  const months = periodMonths(period, currentYear)
  const countingYears = periodYears(period, currentYear)
  const quarters = periodQuarters(period, currentYear)
  const several = countingYears.length > 1
  const wholeYears = months.length === countingYears.length * 12
  const label = months.length === 1 ? monthName(months[0])
    : wholeYears ? `${countingYears.join(', ')} (whole ${several ? 'years' : 'year'})`
      : period.months.length || !period.quarters.length ? months.map(shortMonth).join(', ')
        : quarters.map((quarter) => `Q${quarter.slice(6)} ${quarter.slice(0, 4)}`).join(', ')
  return {
    currentYear, years, months, several, label,
    quarterOptions: offeredQuarters(countingYears).map((quarter): [string, string] => [quarter, several ? `Q${quarter.slice(6)} ${quarter.slice(0, 4)}` : `Q${quarter.slice(6)}`]),
    monthOptions: offeredMonths(quarters).map((entry): [string, string] => [entry, several ? `${monthLabels[Number(entry.slice(5)) - 1]} ${entry.slice(0, 4)}` : monthLabels[Number(entry.slice(5)) - 1]]),
  }
}

// CAP-88: the one month a one-month view (Team members, Old Calculation, Utilization) shows of a period: the chosen
// month when it is in the period, else the top-bar month when it is, else the period's last month.
export const monthOfPeriod = (months: string[], headerMonth: string, picked?: string) => picked && months.includes(picked) ? picked : months.includes(headerMonth) ? headerMonth : months[months.length - 1] ?? headerMonth

// MYD-10, CAP-89: the figures of the six headline tiles over the period's person-months (filters applied) — Utilization,
// Overload and headroom, Plan accuracy, Plan health, Delivery and Forecast. today: UTC (NAV-51); the forecast is only for
// the current month, when the period holds it.
export function overviewFigures({ rows, months, today, bands, delivery }: { rows: PersonMonth[]; months: string[]; today: string; bands: Bands; delivery: StreamCounts[] }) {
  const all = totals(rows)
  const overload = plannedOverload(rows, bands)
  const thisMonth = today.slice(0, 7)
  const forecast = months.includes(thisMonth) ? monthForecast(rows, thisMonth, today, bands) : null
  const accuracy = planAccuracy(rows, bands)
  const health = healthScore(rows, months, bands)
  const thresholds = bands.thresholds ?? defaultInsightThresholds
  const healthTone = health.overall.score == null ? undefined : health.overall.score >= thresholds.healthGreen ? 'ok' as const : health.overall.score >= thresholds.healthAmber ? 'warning' as const : 'danger' as const
  return {
    all, overload, forecast, thisMonth,
    accuracy: { error: accuracy.team.error, bias: accuracy.team.bias, months: accuracy.months },
    health: { score: health.overall.score, tone: healthTone },
    releases: delivery.reduce((sum, stream) => sum + stream.releases, 0),
    streamsCounted: delivery.filter((stream) => !stream.notSetUp).length,
    attention: forecast ? forecast.people.filter((entry) => entry.status === 'behind' || entry.status === 'over-capacity').length : 0,
  }
}
export type OverviewFigures = ReturnType<typeof overviewFigures>
