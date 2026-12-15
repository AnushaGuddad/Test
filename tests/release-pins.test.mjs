import test from 'node:test'
import assert from 'node:assert/strict'
import { releasePins, streamPinId, isReleasePinId } from '../src/releasePins.ts'
import { parseViews, serializeViews, emptyViews } from '../src/personalViews.ts'
import { defaultStreams } from '../src/streams.ts'

const valid = /^[\w:.-]{1,80}$/
const profiles = [{ id: 'a1', reason: 'Dose planning (DP)', viewName: 'DP', role: 'reference' }]
const base = { windchillViews: [], profiles, views: [{ id: 'a1' }], others: { azure: [], windchill: [] }, sees: () => true }
const byId = (pins) => Object.fromEntries(pins.map((pin) => [pin.id, pin]))

test('MYD-36: pin id of a stream is its lower-case name, valid for the personal-views file and stable', () => {
  assert.equal(streamPinId({ name: 'DP' }), 'release:dp')
  assert.equal(streamPinId({ name: 'S&S IT' }), 'release:s-s-it')
  assert.equal(streamPinId({ name: 'Tool Validations' }), 'release:tool-validations')
  assert.ok(valid.test(streamPinId({ name: 'Ünï / ½ ' + 'x'.repeat(200) })), 'odd and long names stay valid')
  assert.ok(valid.test(streamPinId({ name: '' })))
  for (const stream of defaultStreams) assert.ok(valid.test(streamPinId(stream)))
  assert.equal(new Set(defaultStreams.map(streamPinId)).size, defaultStreams.length, 'built-in streams do not collide')
  assert.ok(isReleasePinId('release:dp') && isReleasePinId('view:ab') && isReleasePinId('windchill:ab') && !isReleasePinId('brite'))
})

test('MYD-36: parseViews keeps release:, view: and windchill: pin ids', () => {
  const mine = { ...emptyViews(), menu: { pinned: ['release:dp', 'view:0123456789abcdef0123456789abcdef', 'windchill:abc', 'brite'], hidden: [] } }
  assert.deepEqual(parseViews(serializeViews(mine)).menu.pinned, mine.menu.pinned)
  assert.deepEqual(parseViews(JSON.stringify({ schema: 1, kind: 'personal-views', menu: { pinned: ['release:' + 'x'.repeat(80), 'release:ok'] } })).menu.pinned, ['release:ok'], 'a too long id is dropped')
})

test('MYD-36: pins resolve for a stream that is set up, are not set up otherwise, and follow the person\'s access', () => {
  const pins = byId(releasePins(base))
  assert.deepEqual(pins['release:dp'].target, { page: 'board', viewId: 'a1' })
  assert.equal(pins['release:dp'].label, 'DP')
  assert.equal(pins['release:cp'].target, undefined, 'CP has no connection: listed, not set up')
  assert.equal(pins['release:s-s-it'].target, undefined, 'S&S IT has no export')
  assert.equal(Object.keys(pins).some((id) => id.startsWith('release:ecp')), false, 'a project stream without export has no entry')
  assert.ok(Object.values(pins).every((pin) => valid.test(pin.id)))
  // Not allowed: nothing is offered or resolved.
  assert.deepEqual(releasePins({ ...base, sees: () => false }), [])
  assert.equal(releasePins({ ...base, sees: (area) => area !== 'release' }).some((pin) => pin.group === 'Release Details'), false)
})

test('MYD-36: Windchill exports and Other views', () => {
  const sit = { id: 'w1', name: 'S&S IT', exportFile: 'sit.csv', showInMenu: true }
  const ecp = { id: 'w2', name: 'ECP - Type 1', exportFile: 'e.csv', logic: 'ecp', projectLevel: 2 }
  const pins = byId(releasePins({ ...base, windchillViews: [sit, ecp], others: { azure: [{ id: 'o1', name: 'Mine', onPrem: false }, { id: 'o2', name: 'Server', onPrem: true }], windchill: [{ id: 'w9', name: 'Misc' }] }, sees: (area) => area === 'release' }))
  assert.deepEqual(pins['release:s-s-it'].target, { page: 'windchill', viewId: 'w1' })
  assert.deepEqual(pins['windchill:w2'].target, { page: 'windchill', viewId: 'w2' })
  assert.equal(pins['windchill:w2'].label, 'ECP - Type 1')
  assert.equal(pins['view:o1'], undefined, 'a cloud view needs the board area')
  assert.deepEqual(pins['view:o2'].target, { page: 'board', viewId: 'o2' })
  assert.equal(pins['view:o2'].group, 'Other views')
  assert.deepEqual(pins['windchill:w9'].target, { page: 'windchill', viewId: 'w9' })
})
