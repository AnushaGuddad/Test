// STR-39, STR-40 (TC-STR-39, TC-STR-40): Service Platform [Pedestal] is a built-in stream read like Digital Platform,
// keyed "Pedestal"; its name is reserved, an added stream of that name in custom-streams.json is ignored, its connection
// keeps mapping to it and a setting saved under the earlier copy's name is used. Synthetic data only.
import assert from 'node:assert/strict'
import test from 'node:test'
import { allStreams, defaultStreams, labelOf, profileForStream, readsLikeDp, setCustomStreams, streamLabel, streamNamedBy, streamOfProfile } from '../src/streams.ts'
import { customStreamDefs, customStreamProblem, parseCustomStreams, serializeCustomStreams } from '../src/customStreams.ts'
import { bulkEpicFor, bulkStreamNames, dpCopyNames } from '../src/bulkEpics.ts'
import { dpBulkDatesSaved, dpMilestoneSprintsSaved, epicMatchStreams, normalizeReleaseSourceSettings, streamEpics } from '../src/releaseSettings.ts'
import { defaultStreamReleases, streamCounts } from '../src/releaseOverview.ts'

const pedestal = () => defaultStreams.find((stream) => stream.name === 'Pedestal')

test('STR-39: Service Platform [Pedestal] is built in, keyed "Pedestal", and read like Digital Platform with settings of its own (TC-STR-39)', () => {
  const stream = pedestal()
  assert.deepEqual(stream, { name: 'Pedestal', label: 'Service Platform [Pedestal]', labelClaims: true, source: 'azure', rule: 'dp', fuzzy: true })
  assert.equal(labelOf(stream), 'Service Platform [Pedestal]')
  assert.equal(streamLabel('Pedestal'), 'Service Platform [Pedestal]')
  assert.ok(readsLikeDp(stream), 'counted by the milestone dates, as Digital Platform')
  assert.equal(defaultStreams.find((entry) => entry.rule === 'dp').name, 'DP', 'Digital Platform stays the first DP stream')
  assert.deepEqual(dpCopyNames(), ['Pedestal'], 'its own bulk creation dates and milestone Sprints (Admin → Streams → Bulk creation)')
  assert.deepEqual(bulkStreamNames(), ['DP', 'IOCC', 'Content', 'Pedestal'], 'its own bulk creation Epic')
  assert.ok(epicMatchStreams.includes('Pedestal'), 'its own Epics to match')
  const settings = normalizeReleaseSourceSettings({ featureEpics: { DP: [1], pedestal: [2, 3] }, bulkEpics: { DP: 100, Pedestal: 300 }, dpBulkDatesByStream: { Pedestal: { start: 'DRPE', target: 'DDT' } } })
  assert.deepEqual(streamEpics(settings, 'Pedestal'), [2, 3])
  assert.deepEqual(streamEpics(settings, 'DP'), [1])
  assert.deepEqual(bulkEpicFor('Pedestal', settings.bulkEpics, {}), { epicId: 300, source: 'shared' })
  assert.deepEqual(dpBulkDatesSaved(settings, 'Pedestal'), settings.dpBulkDatesByStream.Pedestal)
  assert.equal(dpBulkDatesSaved(settings, 'DP'), settings.dpBulkDates)
})

test('STR-39: its connection is the one named "Pedestal…" or "Service Platform [Pedestal]…"; Pulse Check counts it like Digital Platform (TC-STR-39)', () => {
  const profiles = [{ id: 'dp', reason: 'DP', role: 'release-source' }, { id: 'ped', reason: 'x', viewName: 'Service Platform [Pedestal]', role: 'release-source' }, { id: 'other', reason: 'Releases (Pedestal)', role: 'release-source' }]
  assert.equal(streamOfProfile(profiles[1])?.name, 'Pedestal', 'the name of the earlier copy of DP')
  assert.equal(streamOfProfile({ reason: 'Pedestal [Completed]', role: 'release-source' })?.name, 'Pedestal', 'the key, as for the other built-in streams')
  assert.equal(streamOfProfile(profiles[2]), undefined, 'a name only mentioning Pedestal is an Other view')
  assert.equal(streamNamedBy(['Service Platform export']), undefined, 'Service Platform alone (S&S IT\'s shown name, STR-15) is not Pedestal\'s')
  assert.equal(profileForStream(pedestal(), profiles).id, 'ped')
  assert.equal(profileForStream(defaultStreams[0], profiles).id, 'dp', 'Digital Platform keeps its own')
  const release = { key: 'p/1', id: 1, title: 'DoseNav 2.1.0', workItemType: 'Release', state: 'Active', organization: 'o', project: 'p', fields: { PsName: 'DoseNav', Release: '2.1.0', DDTDate: '2026-10-05T00:00:00Z', DDTStatus: 'Done', DRfHDate: '2026-10-02T00:00:00Z', DRfHStatus: 'Done' } }
  const state = { azureSources: [{ connectionId: 'ped', name: 'ped', role: 'release-source', organization: 'o', project: 'p', query: 'q', fetchedAt: '2026-10-20T00:00:00Z', items: [release] }] }
  const line = defaultStreamReleases(state, profiles, '2026-10', 'UTC').find((stream) => stream.name === 'Pedestal')
  assert.deepEqual([line.notSetUp, line.releases.length, line.supported], [undefined, 1, 1], 'Completed: DDT Done in the month; Supported: the release once')
  // The same counts feed the Dashboard's delivery table (and Pulse Check's period views, the cumulative charts, the workbook).
  const counts = streamCounts(state, profiles, ['2026-09', '2026-10'], 'UTC').find((entry) => entry.name === 'Pedestal')
  assert.deepEqual([counts.releases, counts.supported], [1, 1])
})

test('STR-40: the name is reserved; an added stream of that name is ignored and its settings under that name still apply (TC-STR-40)', () => {
  for (const name of ['Pedestal', 'pedestal', 'Service Platform [Pedestal]']) assert.match(customStreamProblem({ name, rule: 'dp' }), /is the name of the built-in stream or page “Service Platform \[Pedestal\]”/, name)
  const file = serializeCustomStreams([{ name: 'Service Platform [Pedestal]', rule: 'dp', fuzzy: true, epics: [300], copyOf: 'DP' }, { name: 'Lab Platform', rule: 'dp', fuzzy: true, copyOf: 'DP' }])
  const parsed = parseCustomStreams(file)
  assert.deepEqual(parsed.streams.map((entry) => entry.name), ['Lab Platform'], 'the built-in wins: the added one is not read')
  assert.match(parsed.refused[0].reason, /built-in stream or page “Service Platform \[Pedestal\]”/, 'and the Tool Owner is told why')
  setCustomStreams(customStreamDefs(parsed.streams))
  try {
    assert.deepEqual(allStreams().filter((stream) => readsLikeDp(stream)).map((stream) => stream.name), ['DP', 'Pedestal', 'Lab Platform'])
    assert.deepEqual(dpCopyNames(), ['Pedestal', 'Lab Platform'])
  } finally { setCustomStreams([]) }
  // Settings saved for the earlier copy under its name are used until one is saved under the key.
  const earlier = normalizeReleaseSourceSettings({ bulkEpics: { 'Service Platform [Pedestal]': 300 }, dpBulkDatesByStream: { 'Service Platform [Pedestal]': { start: 'DRPE', target: 'DDT' } }, dpMilestoneSprintsByStream: { 'Service Platform [Pedestal]': { on: true } } })
  assert.deepEqual(bulkEpicFor('Pedestal', earlier.bulkEpics, {}), { epicId: 300, source: 'shared' })
  assert.deepEqual(bulkEpicFor('Pedestal', earlier.bulkEpics, { Pedestal: 7 }), { epicId: 7, source: 'mine' })
  assert.deepEqual(dpBulkDatesSaved(earlier, 'Pedestal'), earlier.dpBulkDatesByStream['Service Platform [Pedestal]'])
  assert.deepEqual(dpMilestoneSprintsSaved(earlier, 'Pedestal'), { on: true })
  const both = normalizeReleaseSourceSettings({ dpMilestoneSprintsByStream: { Pedestal: { on: false, from: '2026-12-01' }, 'Service Platform [Pedestal]': { on: true } } })
  assert.deepEqual(dpMilestoneSprintsSaved(both, 'Pedestal'), { on: false, from: '2026-12-01' }, 'the key wins')
  assert.equal(dpMilestoneSprintsSaved(earlier, 'Lab Platform'), undefined, 'no other stream reads it')
})
