import test from 'node:test'
import assert from 'node:assert/strict'
import { applyFilter, narrowPeriod, periodMonths, personMonths, plannedOverload, totals } from '../src/dashboard.ts'
import { healthScore, monthForecast, planAccuracy } from '../src/insights.ts'
import { defaultInsightThresholds } from '../src/insightThresholds.ts'
import { monthOfPeriod, monthPeriod, overviewFigures, overviewPeriod, periodChoices, samePeriod } from '../src/teamOverview.ts'

// CAP-88, CAP-89 (TC-CAP-58, TC-CAP-59): Team Capacity's period and headline tiles, shared with Team overview.
const base = { organization: 'o', project: 'p', state: 'Active', assignedTo: '', areaPath: 'p', iterationPath: 'p', tags: '', url: '', syncedAt: '' }
let next = 1
const item = (workItemType, title, extra = {}) => { const id = next++; return { ...base, key: `o/p/${id}`, id, workItemType, title, ...extra } }
const settings = { absenceEpicId: 999, hoursPerDay: 8, overloadedAt: 100, availableBelow: 80, npraHoursPerMonth: 0, profiles: { Ana: { region: 'India', role: 'QE' }, Ben: { region: 'India', role: 'QE' }, Cy: { region: 'US', role: 'QMS' } } }
const cp = item('Epic', 'CP'), dp = item('Epic', 'DP')
const f1 = item('Feature', 'CP | A | v1', { parentId: cp.id }), f2 = item('Feature', 'DP | B | v2', { parentId: dp.id })
const s1 = item('User Story', 'CP | A | v1 - Time Writing', { parentId: f1.id }), s2 = item('User Story', 'DP | B | v2 - Time Writing', { parentId: f2.id })
const task = (month, who, story, plan, actual) => item('Task', `${month} | x`, { parentId: story.id, assignedTo: who, originalEstimate: plan, ...(actual == null ? {} : { completedWork: actual }) })
const items = [cp, dp, f1, f2, s1, s2,
  task('July 2026', 'Ana', s1, 200, 190), task('August 2026', 'Ana', s1, 180, 170), task('September 2026', 'Ana', s1, 200, 180),
  task('July 2026', 'Ben', s1, 100, 90), task('August 2026', 'Ben', s2, 60, 60), task('September 2026', 'Ben', s2, 80, 40),
  task('September 2026', 'Cy', s2, 100), task('October 2026', 'Ana', s1, 150, 20), task('October 2026', 'Ben', s2, 20, 5)]
const today = '2026-10-22'
const bands = { overloadedAt: 100, availableBelow: 80, thresholds: defaultInsightThresholds }

test('TC-CAP-58: Team Capacity’s period starts on the top-bar month — one month — and Team overview’s on its year and quarter', () => {
  const period = monthPeriod('2026-11')
  assert.deepEqual(period, { years: [2026], quarters: ['2026-Q4'], months: ['2026-11'] }, 'the year, the quarter and the month of the top-bar month')
  assert.deepEqual(periodMonths(period, 2026), ['2026-11'], 'one month: the view of Team Capacity before the redesign')
  assert.deepEqual(overviewPeriod('2026-11'), { years: [2026], quarters: ['2026-Q4'], months: [] }, 'OV-15: Team overview keeps its default')
  assert.deepEqual(periodMonths(overviewPeriod('2026-11'), 2026), ['2026-10', '2026-11', '2026-12'])
  assert.ok(samePeriod(monthPeriod('2026-02'), { years: [2026], quarters: ['2026-Q1'], months: ['2026-02'] }))
  assert.ok(!samePeriod(monthPeriod('2026-02'), overviewPeriod('2026-02')))
  // The choices of the three drop-downs, and the scope line.
  const choices = periodChoices(period, { dataYears: [2025, 0, NaN], today, month: '2026-11' })
  assert.deepEqual(choices.years, [2025, 2026], 'the years with data, this year and the top-bar month’s year')
  assert.deepEqual(choices.months, ['2026-11'])
  assert.equal(choices.label, 'November 2026')
  assert.deepEqual(choices.quarterOptions.map(([key]) => key), ['2026-Q1', '2026-Q2', '2026-Q3', '2026-Q4'])
  assert.deepEqual(choices.monthOptions, [['2026-10', 'Oct'], ['2026-11', 'Nov'], ['2026-12', 'Dec']], 'the months of the chosen quarter')
  // OV-16 on Team Capacity: another quarter drops the month that no longer fits; the quarter's months then count.
  const moved = narrowPeriod({ ...period, quarters: ['2026-Q2'] }, 2026)
  assert.deepEqual(moved, { years: [2026], quarters: ['2026-Q2'], months: [] })
  assert.deepEqual(periodChoices(moved, { dataYears: [], today, month: '2026-11' }).label, 'Q2 2026')
  assert.equal(periodChoices({ years: [2026], quarters: [], months: [] }, { dataYears: [], today, month: '2026-11' }).label, '2026 (whole year)')
  // CAP-88: the month Team members shows of a period.
  assert.equal(monthOfPeriod(['2026-11'], '2026-11'), '2026-11')
  assert.equal(monthOfPeriod(['2026-10', '2026-11', '2026-12'], '2026-11'), '2026-11', 'the top-bar month while it is in the period')
  assert.equal(monthOfPeriod(['2026-04', '2026-05', '2026-06'], '2026-11'), '2026-06', 'else the period’s last month')
  assert.equal(monthOfPeriod(['2026-04', '2026-05', '2026-06'], '2026-11', '2026-05'), '2026-05', 'the month chosen, when in the period')
  assert.equal(monthOfPeriod(['2026-04', '2026-05', '2026-06'], '2026-11', '2026-09'), '2026-06', 'a chosen month outside the period is not shown')
})

test('TC-CAP-59: the six headline tiles give the same figures as Team overview’s calculation for the same data and filters', () => {
  const months = ['2026-07', '2026-08', '2026-09', '2026-10']
  const delivery = [{ key: 'cp', name: 'CP', releases: 3, notSetUp: false }, { key: 'dp', name: 'DP', releases: 2, notSetUp: false }, { key: 'x', name: 'X', releases: 0, notSetUp: true }]
  for (const filter of [{ regions: [], roles: [], people: [], streams: [] }, { regions: ['India'], roles: [], people: [], streams: [] }]) {
    const rows = applyFilter(personMonths(items, months, today, settings), filter)
    const figures = overviewFigures({ rows, months, today, bands, delivery })
    // Team overview's calculation before the move (pages/DashboardPage.tsx, OverviewTiles): the same functions.
    assert.deepEqual(figures.all, totals(rows))
    assert.deepEqual(figures.overload, plannedOverload(rows, bands))
    assert.deepEqual(figures.forecast, monthForecast(rows, '2026-10', today, bands), 'the current month is in the period')
    const accuracy = planAccuracy(rows, bands)
    assert.deepEqual(figures.accuracy, { error: accuracy.team.error, bias: accuracy.team.bias, months: accuracy.months })
    assert.equal(figures.health.score, healthScore(rows, months, bands).overall.score)
    assert.equal(figures.releases, 5, 'Delivery: the releases of the streams in the period')
    assert.equal(figures.streamsCounted, 2, 'a stream not set up is not counted')
    assert.equal(figures.attention, figures.forecast.people.filter((entry) => entry.status === 'behind' || entry.status === 'over-capacity').length)
  }
  const all = overviewFigures({ rows: personMonths(items, months, today, settings), months, today, bands, delivery })
  assert.equal(all.all.people, 3)
  assert.equal(all.all.plan, 1090, 'Σ planned over July–October')
  assert.deepEqual(all.overload.over, ['Ana'], 'Ana is planned above 100 % over the period')
  assert.ok(['ok', 'warning', 'danger'].includes(all.health.tone), 'the health tile is tinted by its score')
  // No forecast for a period without the current month.
  const past = ['2026-07', '2026-08']
  const earlier = overviewFigures({ rows: personMonths(items, past, today, settings), months: past, today, bands, delivery: [] })
  assert.equal(earlier.forecast, null)
  assert.equal(earlier.attention, 0)
  assert.equal(earlier.releases, 0)
})
