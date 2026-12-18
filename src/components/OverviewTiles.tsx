import type { ReactNode } from 'react'
import { Util } from './Util'
import { formatHours } from '../format'
import type { Bands } from '../dashboard'
import type { OverviewFigures } from '../teamOverview'

// Shared by Team overview and Team Capacity (CAP-89): the formats of the headline tiles and the tabs.
export const h = (value: number | undefined) => value == null ? '—' : formatHours(value)
// A difference in hours or percent: direction and size, no colour (colour is for utilization only).
export const signed = (value: number | undefined, unit = 'h') => value == null ? <span className="muted">—</span> : <span className="delta">{value > 0 ? '+' : value < 0 ? '−' : ''}{formatHours(Math.abs(value))}{unit}</span>
export const pctText = (value: number | null | undefined) => value == null ? '—' : `${value}%`
export const signedPct = (value: number | null | undefined) => value == null ? '—' : `${value > 0 ? '+' : ''}${value}%`

// The six headline tiles (MYD-10, MYD-11; on Team Capacity CAP-89): one figure each with what it means, opening the tab
// that explains it (Delivery opens Pulse Check). The figures are overviewFigures (teamOverview.ts), the calculations of
// the tabs. targets: the name and the opening of the tab behind the capacity tiles (Utilization, Overload and headroom,
// Forecast) and the quality tiles (Plan accuracy, Plan health) — Team overview's "Capacity and workload" and "Plan
// quality", Team Capacity's "Workload" and "Plan quality".
export type TileTarget = { label: string; open: () => void }
export function OverviewTiles({ figures, bands, capacity, quality, openPulse }: { figures: OverviewFigures; bands: Bands; capacity: TileTarget; quality: TileTarget; openPulse: () => void }) {
  const { all, overload, forecast, accuracy, health, releases, streamsCounted, attention } = figures
  const tile = (label: string, value: ReactNode, hint: ReactNode, action: string, go: () => void, tone?: 'danger' | 'warning' | 'ok') => <article className={`dash-tile${tone ? ` dash-tile-${tone}` : ''}`}>
    <span>{label}</span><strong>{value}</strong><small>{hint}</small><button type="button" className="text-button" onClick={go}>{action} →</button>
  </article>
  return <div className="dash-tiles" role="list" aria-label="Headline tiles">
    {tile('Utilization', <><Util value={all.planUtil} bands={bands} /> planned</>, <>Recorded <Util value={all.actualUtil} bands={bands} /> · {formatHours(all.capacity)}h capacity · {all.people} {all.people === 1 ? 'person' : 'people'}</>, capacity.label, capacity.open)}
    {tile('Overload and headroom', `${overload.over.length} / ${overload.people}`, <>planned above {bands.overloadedAt}% · {signed(all.gap)} unplanned capacity</>, 'Who and when', capacity.open, overload.over.length ? 'danger' : undefined)}
    {tile('Plan accuracy', pctText(accuracy.error), accuracy.months ? <>team error over {accuracy.months} elapsed month{accuracy.months === 1 ? '' : 's'} · bias {signedPct(accuracy.bias)}</> : 'No elapsed month with a plan yet', quality.label, quality.open)}
    {tile('Plan health', health.score ?? '—', 'score 0–100: balance, recording, resilience', quality.label, quality.open, health.tone)}
    {tile('Delivery', releases, `releases in the period · ${streamsCounted} streams counted`, 'Pulse Check', openPulse)}
    {tile('Forecast', forecast && forecast.people.length ? signed(forecast.vsPlan) : '—', forecast && forecast.people.length ? <>{formatHours(forecast.projected)}h projected this month · {attention} need attention</> : 'The period does not include this month', capacity.label, capacity.open, attention ? 'warning' : undefined)}
  </div>
}
