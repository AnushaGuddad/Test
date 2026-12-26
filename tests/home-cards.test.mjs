import assert from 'node:assert/strict'
import test from 'node:test'
import { roles } from '../src/access.ts'
import { cardPages, cardTexts, maxCards, rolePages } from '../src/homeCards.ts'
import { homeFigures } from '../src/homeFigures.ts'
import { featuresWithoutDoD, unassignedItems } from '../src/backlogHealth.ts'
import { splitCounted } from '../src/azureInsights.ts'
import { capacityContext } from '../src/capacity.ts'
import { teamCapacity } from '../src/teamCapacity.ts'
import { pages } from '../src/pages/registry.ts'
import { sampleDataset, sampleProfiles } from '../src/sampleData.ts'

const month = '2026-12', now = new Date('2026-12-15T09:00:00Z')
const { items } = sampleDataset({ organization: 'example', project: 'Example', team: '', query: '' }, month)
const state = { resourceProfiles: sampleProfiles }

const every = () => true

test("NAV-106: the cards follow the roles, most important first; only pages the person may open, at most five (TC-NAV-72)", () => {
  for (const role of roles) assert.deepEqual(cardPages([role], every), rolePages[role], role)
  assert.deepEqual(cardPages([], every), rolePages['Team Member'], 'no role: the Team Member cards')
  const both = cardPages(['Team Member', 'People Manager'], every)
  assert.deepEqual(both.slice(0, 2), ['teamcapacity', 'activities'], 'the first page of each role comes first')
  assert.equal(both.length, maxCards); assert.equal(new Set(both).size, both.length)
  const few = cardPages(['Product Owner'], (page) => ['board', 'mydash', 'risks', 'docs'].includes(page))
  assert.deepEqual(few, ['board', 'mydash', 'risks', 'docs'], 'only pages the person may open')
  assert.deepEqual(cardPages(['Admin'], () => false), [])
})

test("NAV-106: each role's cards have words and an icon, and name a page of the app (TC-NAV-72)", () => {
  const ids = new Set(pages.map((page) => page.id))
  for (const role of roles) for (const page of rolePages[role]) {
    assert.ok(ids.has(page), page)
    assert.ok(cardTexts[page]?.lead && cardTexts[page].detail && /^M[\d.a-zA-Z -]+$/.test(cardTexts[page].icon), page)
  }
})

test("NAV-107: a card's figure is the figure of its page; no loaded data, no figure (TC-NAV-72)", () => {
  const settings = capacityContext(state), team = teamCapacity({ items, month, settings, now })
  const person = team.rows.find((row) => row.actualHours > 0).name
  const input = { pages: Object.keys(cardTexts), items, reportItems: items, month, state, me: { name: person }, known: true, pending: 3, now }
  const figures = homeFigures(input)
  assert.equal(figures.teamcapacity.chip, `${Math.round(team.totals.plannedHours / team.totals.capacityHours * 100)} % planned`)
  assert.ok(figures.teamcapacity.line.startsWith(`${team.rows.filter((row) => row.planStatus === 'Overloaded').length} pe`))
  const mine = team.rows.find((row) => row.name === person)
  assert.equal(figures.activities.of, mine.capacityHours); assert.equal(figures.activities.done, Math.min(mine.actualHours, mine.capacityHours))
  assert.match(figures.activities.line, / h booked for December 2026$/)
  assert.equal(figures.mywork.chip, '3 open')
  const dod = splitCounted(featuresWithoutDoD(items)).counted.length, nobody = splitCounted(unassignedItems(items)).counted.length
  assert.ok(figures.health.line.startsWith(`${dod} Feature`)); assert.ok(figures.health.line.includes(`${nobody} item`))
  assert.equal(figures.pulse, undefined, 'a page without a figure shows its description')
  assert.deepEqual(homeFigures({ ...input, items: [], reportItems: [] }), {}, 'nothing loaded: never a zero')
  const unknown = homeFigures({ ...input, me: {}, known: false, pending: 0 })
  assert.deepEqual([unknown.activities, unknown.mywork, unknown.bulk], [undefined, undefined, undefined], 'nobody known: no personal figures')
})
