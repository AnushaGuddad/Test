import { api, failure, gitFetch, headers, saverOf, siblingConfig, type Fetch, type GitConfig } from './gitStorage.ts'

// GIT-67: the Git history page — the commits of the data repository (Git storage), newest first, 100 per read. Read
// only. The owner of a change is the app user its message names (GIT-22), else the commit's own author name; the email
// likewise. Nothing is kept in the browser.
export const historyPageSize = 100
export interface GitChange { sha: string; date: string; text: string; owner: string; email: string; inApp: boolean }

// The files offered as a filter: [path beside the planning data ('' = everything), label].
export const historyFiles: [string, string][] = [
  ['', 'All files'], ['setup', 'Planning data and setup'], ['access.json', 'Roles and rights'], ['people-access-log', 'People and access log'],
  ['azure-views.json', 'Stream mapping'], ['azure-data', 'On-premises stream data'], ['windchill-data', 'Windchill exports'],
  ['on-demand', 'On-Demand pages'], ['dashboards', 'Dashboards'], ['risks', 'Risks'], ['improvements', 'Improvements'], ['ai-initiatives', 'AI initiatives'],
  ['pi-review', 'PI Review'], ['lte-snapshots', 'Snapshots (retired)'], ['broadcasts.json', 'Broadcasts'], ['menu-layout.json', 'Menu groups & pages'],
]

// The first line of the message without the stamps the app adds ("[saved …]", "[by …]").
export const changeText = (message: string) => message.split('\n')[0].replace(/\s*\[(?:saved|by) [^\]]*\]/g, '').trim().slice(0, 300)

const text = (value: unknown, max = 200) => typeof value === 'string' ? value.trim().slice(0, max) : ''
export function gitChanges(body: unknown): GitChange[] {
  return (Array.isArray(body) ? body : []).flatMap((entry: { sha?: unknown; commit?: { message?: unknown; author?: { name?: unknown; email?: unknown; date?: unknown }; committer?: { date?: unknown } } }) => {
    if (typeof entry?.sha !== 'string' || !/^[0-9a-f]{40}$/.test(entry.sha)) return []
    const message = String(entry.commit?.message ?? ''), saver = saverOf(message), author = entry.commit?.author
    return [{
      sha: entry.sha, date: text(entry.commit?.committer?.date) || text(author?.date), text: changeText(message),
      // An app user known by one of the two only keeps the other empty: the commit's author may be another person's token.
      owner: saver ? saver.name ?? '' : text(author?.name, 100), email: saver ? saver.email ?? '' : text(author?.email), inApp: Boolean(saver),
    }]
  })
}

export async function readGitHistory(config: GitConfig, token: string, file: string, page: number, fetchImpl: Fetch = gitFetch): Promise<{ changes: GitChange[]; more: boolean }> {
  const target = siblingConfig(config, file), path = target.path.replace(/\/$/, '')
  const url = `${api}/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.repo)}/commits?${path ? `path=${encodeURIComponent(path)}&` : ''}sha=${encodeURIComponent(config.branch)}&per_page=${historyPageSize}&page=${page}`
  const response = await fetchImpl(url, { headers: headers(token), cache: 'no-store' })
  if (!response.ok) throw await failure(response, target, 'read the Git history')
  const body = await response.json() as unknown
  return { changes: gitChanges(body), more: Array.isArray(body) && body.length === historyPageSize }
}
export const commitUrl = (config: Pick<GitConfig, 'owner' | 'repo'>, sha: string) => `https://github.com/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.repo)}/commit/${sha}`
