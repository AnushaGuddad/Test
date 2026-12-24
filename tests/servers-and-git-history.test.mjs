import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { notReached, onPremAtStart, onPremResult } from '../src/fetchOrder.ts'
import { planServerMove } from '../src/serverEdit.ts'
import { changeText, commitUrl, gitChanges, historyFiles, historyPageSize, readGitHistory } from '../src/gitHistory.ts'
import { byAuthor, withEntry } from '../scripts/release-changes.mjs'
import { versionHistory, versionReleases } from '../src/versionHistory.ts'

// On-premises streams at start (FET-29), Edit server (CON-257), the Git history page (GIT-67) and the author in the
// Version history (DOC-15). Synthetic hosts, names and data only.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const now = Date.parse('2026-12-24T12:00:00Z')

test('FET-29: at start only on-premises streams with a PAT and data older than an hour are fetched, by server (TC-FET-16)', () => {
  const entry = (id, server, extra = {}) => ({ id, server, stream: true, hasPat: true, ...extra })
  const plan = onPremAtStart([
    entry('dp', 'a'), entry('other', 'a', { stream: false }), entry('no-pat', 'a', { hasPat: false }), entry('old', 'b', { fetchedAt: '2026-12-24T11:00:00Z' }),
    entry('fresh', 'b', { fetchedAt: '2026-12-24T11:00:01Z' }), entry('cp', 'a', { fetchedAt: 'not a date' }),
  ], now)
  assert.deepEqual(plan, [{ server: 'a', ids: ['dp', 'cp'] }, { server: 'b', ids: ['old'] }])
  assert.deepEqual(onPremAtStart([], now), [])
})

test('FET-29: a server that does not answer is no failure; a refused fetch is, by name (TC-FET-16)', () => {
  assert.ok(notReached('The browser could not reach tfs.example.invalid. Check that you are on VPN.'))
  assert.ok(notReached('Azure DevOps could not be reached. Check your network/VPN.'))
  assert.equal(notReached('Azure DevOps request failed (HTTP 401).'), false)
  assert.deepEqual(onPremResult(0, 0, [], ['tfs.example.invalid']), { text: 'Not reached: tfs.example.invalid (VPN?). The data already here or saved in Git is shown.', failed: false })
  const some = onPremResult(1, 2, ['CP'], [])
  assert.equal(some.failed, true); assert.match(some.text, /^1 of 2 connections fetched and saved\. Not fetched: CP/)
  const startup = read('src/useStartupSync.ts')
  assert.match(startup, /!startFetchOver \|\| \(git\.connected && !window\.azureDevOps && !snapshotsOver\)\) return/, 'after the cloud fetch and the data in Git')
})

const onPrem = (id, base, project, extra = {}) => ({ id, url: `${base}/${project}`, baseUrl: base, reason: id, role: 'release-source', query: 'SELECT [System.Id] FROM WorkItems', ...extra })
const oldBase = 'https://old.example.invalid/tfs/Coll', oldKey = oldBase.toLowerCase()

test('CON-257: a new server address is put on every connection of the server; the others are untouched (TC-CON-165)', () => {
  const all = [onPrem('one', oldBase, 'My%20Project', { viewName: 'One', apiVersion: '6.0' }), onPrem('two', oldBase, 'Second'), onPrem('else', 'https://else.example.invalid/tfs/Coll', 'Second')]
  const plan = planServerMove(oldKey, { serverUrl: 'https://new.example.invalid/tfs/', organization: 'Coll' }, all)
  assert.equal(plan.base, 'https://new.example.invalid/tfs/Coll'); assert.equal(plan.same, false)
  assert.deepEqual(plan.profiles.map((profile) => [profile.id, profile.url, profile.baseUrl]), [['one', `${plan.base}/My%20Project`, plan.base], ['two', `${plan.base}/Second`, plan.base]])
  assert.deepEqual([plan.profiles[0].viewName, plan.profiles[0].apiVersion, plan.profiles[0].query], ['One', '6.0', all[0].query], 'the rest of the connection stays')
  assert.equal(planServerMove(oldKey, { serverUrl: 'https://OLD.example.invalid/tfs', organization: 'coll' }, all).same, true, 'only the letter case differs')
  const cloud = planServerMove(oldKey, { serverUrl: '', organization: 'example-org' }, all)
  assert.deepEqual([cloud.profiles[0].url, 'baseUrl' in cloud.profiles[0]], ['https://dev.azure.com/example-org/My%20Project', false])
})

test('CON-257: nothing changes for http, a Time Writing connection moved on-premises, or a query already read there (TC-CON-165)', () => {
  const all = [onPrem('one', oldBase, 'Project')]
  assert.throws(() => planServerMove(oldKey, { serverUrl: 'http://new.example.invalid/tfs', organization: 'Coll' }, all), /https/i)
  assert.throws(() => planServerMove(oldKey, { serverUrl: 'https://new.example.invalid', organization: '' }, all), /collection/)
  const writing = [{ id: 'tw', url: 'https://dev.azure.com/example-org/Project/_backlogs/backlog/Team%20A/Epics', reason: 'Time Writing', role: 'time-tracking' }]
  assert.throws(() => planServerMove('https://dev.azure.com/example-org', { serverUrl: 'https://new.example.invalid', organization: 'Coll' }, writing), /dev\.azure\.com\) only/)
  assert.equal(planServerMove('https://dev.azure.com/example-org', { serverUrl: '', organization: 'other-org' }, writing).profiles[0].url, 'https://dev.azure.com/other-org/Project/_backlogs/backlog/Team%20A/Epics')
  assert.throws(() => planServerMove(oldKey, { serverUrl: 'https://new.example.invalid/tfs', organization: 'Coll' }, [...all, onPrem('twin', 'https://new.example.invalid/tfs/Coll', 'Project')]), /“twin” already reads the same project and query/)
})

test('CON-257: the PAT of the old address is never carried to the new one (TC-CON-165)', () => {
  const hook = read('src/useAzureWorkspace.ts'), move = hook.slice(hook.indexOf('function moveServer('), hook.indexOf('// Writes a fetched Time Writing result'))
  assert.match(move, /if \(!plan\.same && !newPat\.trim\(\)\) throw/)
  assert.match(move, /token: tokenOnServer\(loadAzureConnectionProfile\(profile\.id\), plan\.key\)/, 'a token only while the server is the same')
  assert.ok(move.indexOf('throw') < move.indexOf('saveAzureConnectionProfile('), 'refused before anything is saved')
})

const sha = (digit) => digit.repeat(40)
const commit = (digit, message, author) => ({ sha: sha(digit), commit: { message, author: { date: '2026-12-01T08:00:00Z', ...author }, committer: { date: '2026-12-01T09:00:00Z' } } })

test('GIT-67: a change shows its app user and email, else the commit’s own author; the app’s stamps are left out of the text (TC-GIT-62)', () => {
  const rows = gitChanges([
    commit('a', 'Broadcast added [saved 2026-12-01T09:00:00Z] [by Ana Costa <ana@example.com>]\n\nmore', { name: 'token-owner', email: 'token@example.com' }),
    commit('b', 'Edited in GitHub', { name: 'Ben Ode', email: 'ben@example.com' }),
    commit('c', 'Name only [by Ana Costa]', { name: 'token-owner', email: 'token@example.com' }),
    { sha: 'nonsense' }, null,
  ])
  assert.deepEqual(rows.map((row) => [row.text, row.owner, row.email, row.inApp]), [
    ['Broadcast added', 'Ana Costa', 'ana@example.com', true], ['Edited in GitHub', 'Ben Ode', 'ben@example.com', false],
    ['Name only', 'Ana Costa', '', true],
  ], 'never the token owner’s email next to another person’s name')
  assert.equal(rows[0].date, '2026-12-01T09:00:00Z')
  assert.equal(changeText('Stream mapping: [DP] saved'), 'Stream mapping: [DP] saved', 'other brackets stay')
  assert.deepEqual(gitChanges({ message: 'Not Found' }), [])
})

test('GIT-67: read only, 100 at a time, everything or one file beside the planning data (TC-GIT-62)', async () => {
  const calls = [], config = { owner: 'example', repo: 'storage', branch: 'main', path: 'data/planning-data.json' }
  const answer = (count) => async (url, init) => { calls.push([url, init?.method ?? 'GET']); return new Response(JSON.stringify(Array.from({ length: count }, (_, at) => commit((at % 10).toString(), 'x', {}))), { status: 200 }) }
  assert.equal((await readGitHistory(config, 't', '', 1, answer(historyPageSize))).more, true)
  assert.equal((await readGitHistory(config, 't', 'access.json', 2, answer(3))).more, false)
  await readGitHistory({ ...config, path: 'planning-data.json' }, 't', '', 1, answer(0))
  const at = (url) => { const { searchParams } = new URL(url); return [searchParams.get('path'), searchParams.get('page')] }
  assert.deepEqual(calls.map(([url]) => at(url)), [['data', '1'], ['data/access.json', '2'], [null, '1']])
  assert.ok(calls.every(([, method]) => method === 'GET'))
  await assert.rejects(readGitHistory(config, 't', '', 1, async () => new Response('{}', { status: 401 })))
  assert.equal(new Set(historyFiles.map(([path]) => path)).size, historyFiles.length)
  assert.equal(commitUrl(config, sha('a')), `https://github.com/example/storage/commit/${sha('a')}`)
  assert.match(read('src/App.tsx'), /id === 'githistory' \? 'snapshots'/, 'seen by whoever sees Snapshots')
})

test('DOC-15, CI-11: the release entry names the author, never an email; the Version history reads it (TC-DOC-13)', () => {
  assert.equal(byAuthor('Ana *Costa* <ana@example.com>'), ' by Ana Costa ana example.com', 'markdown signs and @ are left out')
  assert.equal(byAuthor(''), '')
  const notes = withEntry('# Release notes\n\n## v1.0.0 — 2026-12-01\n\n- Old.\n\nPR #3.\n', '1.1.0', '2026-12-02', [
    { body: '- One.', pr: '4', author: 'Ana Costa' }, { body: '- Two.', pr: '5', author: 'Ben J. Ode' }, { body: '- Three.', pr: '6', author: 'Ana Costa' }])
  assert.match(notes, /PR #4 by Ana Costa\.\n\n- Two\.\n\nPR #5 by Ben J\. Ode\./)
  const [newest, oldest] = versionReleases(versionHistory(notes))
  assert.deepEqual([newest.author, newest.pr, oldest.author, oldest.pr], ['Ana Costa, Ben J. Ode', 6, undefined, 3])
  const direct = versionReleases(versionHistory(withEntry('# Release notes\n', '1.0.0', '2026-12-01', [{ body: '- Pushed.', author: 'Ana Costa' }])))[0]
  assert.deepEqual([direct.author, direct.pr, direct.changes.length], ['Ana Costa', undefined, 1])
  const all = versionReleases(versionHistory(read('docs/RELEASE-NOTES.md')))
  const real = all.slice(all.findIndex((row) => row.version === 'v22.23.2' || row.version === '22.23.2')).filter((row) => row.pr)
  assert.ok(real.length > 400)
  assert.deepEqual(real.filter((row) => !row.author).map((row) => row.version), [], 'every release with a pull request names its author')
  assert.doesNotMatch(read('scripts/release-changes.mjs'), /%ae|%ce/, 'no email is written to the notes')
})
