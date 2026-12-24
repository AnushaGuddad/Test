import test from 'node:test'
import assert from 'node:assert/strict'
import { moveRow, normalizeSetupConnections, rowsToSave, setupConnectionKey, setupConnectionProblem, setupRows } from '../src/setupConnections.ts'
import { usedServers } from '../src/setupServers.ts'
import { normalizeSetupLinks, parsePlanning, planningData, serializePlanning } from '../src/gitStorage.ts'

// CON-258: the shared list of connections (Admin → Streams → Connections).
const ado = (name, organization, more = {}) => ({ type: 'ado', name, serverUrl: '', organization, ...more })
const pat = 'abcdefghijklmnopqrstuvwxyz234567abcdefghijklmnopqrst'
const profiles = [
  { id: 'dp', url: 'https://tfs.example.com/tfs/APAC/Vault', baseUrl: 'https://tfs.example.com/tfs/APAC', reason: 'DP [Completed Releases]', role: 'release-source' },
  { id: 'tw', url: 'https://dev.azure.com/org/Quality/_backlogs/backlog/T/Epics', reason: 'Time Writing', role: 'time-tracking' },
  { id: 'mine', url: 'https://dev.azure.com/private/Own', reason: 'My own view', role: 'backlog-view', mine: true },
]

test('TC-CON-166: the rows are the saved list in its order, then what it lacks: Git storage, the Time Writing server, the other servers', () => {
  const servers = usedServers(profiles, [])
  assert.deepEqual(servers.map((entry) => entry.organization), ['APAC', 'org'], 'a person’s own view is not offered to everyone')
  const first = setupRows(undefined, servers, { where: 'org/data' }, { github: 'https://github.com/x', azure: 'https://dev.azure.com/org/_usersSettings/tokens', tfs: 'https://tfs.example.com/token' })
  assert.deepEqual(first.map((row) => [row.type, row.where, row.link]), [['git', 'org/data', 'https://github.com/x'], ['ado', 'dev.azure.com/org', 'https://dev.azure.com/org/_usersSettings/tokens'], ['ado', 'tfs.example.com/tfs/APAC', 'https://tfs.example.com/token']])
  const saved = rowsToSave(moveRow(first, 2, -1)).map((row) => ({ ...row, name: `Our ${row.organization ?? 'storage'}` }))
  const next = setupRows(saved, servers, { where: 'org/data' })
  assert.deepEqual(next.map((row) => row.name), ['Our storage', 'Our APAC', 'Our org'])
  assert.deepEqual(next.map((row) => row.timeWriting), [false, false, true])
  assert.deepEqual(moveRow([1, 2], 0, -1), [1, 2], 'the first row stays first')
})

test('TC-CON-166: the list is shared with the setup links and read field by field; a token is refused and never kept', () => {
  const list = [{ type: 'git', name: 'Team storage', help: 'Ask Ana.\nThen create a token.' }, ado('Backlog', 'org', { link: 'https://dev.azure.com/org/_usersSettings/tokens' })]
  const data = planningData({ baselineRules: [], releaseScopes: [], resourceProfiles: {}, setupLinks: { connections: list } })
  assert.deepEqual(parsePlanning(serializePlanning(data)).setupLinks, { connections: list })
  assert.deepEqual(normalizeSetupLinks({ github: 'https://github.com/x' }), { github: 'https://github.com/x' }, 'a file without a list is read as before')
  const read = normalizeSetupConnections([ado('A', 'org', { help: `use ${pat}`, link: 'http://x.example', token: pat }), ado('Again', 'ORG'), ado('No place', ''), { type: 'sql', name: 'x' }, 'x'])
  assert.deepEqual(read, [ado('A', 'org')])
  assert.equal(JSON.stringify(read).includes(pat), false)
})

test('TC-CON-166: a connection needs a name and a valid place that is not in the list yet', () => {
  assert.match(setupConnectionProblem(ado(' ', 'org'), []), /name/)
  assert.match(setupConnectionProblem(ado('A', ' '), []), /organization/)
  assert.match(setupConnectionProblem(ado('A', 'org'), [setupConnectionKey(ado('B', 'Org'))]), /already in the list/)
  assert.match(setupConnectionProblem({ type: 'git', name: 'Second' }, ['git']), /one Git storage/)
  assert.match(setupConnectionProblem(ado('A', 'org', { help: `token ${pat}` }), []), /Never write a token here/)
  assert.match(setupConnectionProblem(ado('A', 'org', { link: 'http://x.example' }), []), /https/)
  assert.equal(setupConnectionProblem(ado('A', 'org', { link: 'https://x.example', help: 'Ask Ana.' }), ['git']), '')
})
