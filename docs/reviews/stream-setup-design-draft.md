# Stream setup — one record per stream (option C) — design

- **Lead:** requirement-gathering · **Date:** 29 Nov 2026 · **Code read:** worktree `review-streams`, branch
  `streams-epics-review` (v14.19.0 + the review commit `0aa4974`) · **Input:** the independent review
  `docs/reviews/2026-11-29-streams-epics-independent-review.md` (SE-01…SE-108, §3 mapping, §4 register, §2.3 options)
  and the product owner's (PO) decisions of 29 Nov 2026.
- **Design only.** No file in any repository was changed. Every `path:line` below is taken from the review or was read
  in this worktree; where I am not certain, it says so.
- **Severity note.** The review has **21 High** findings: SE-01…SE-14 (Bugs), SE-15 (Open Item), SE-16…SE-21 (Weak
  Design) (§1.1). The PO's list also names **SE-22, SE-24 and SE-33**, which the review rates **Medium**; this design
  treats them as must-fix with the Highs.

---

## 1. Data model

### 1.1 The file

One new shared file in the Git data repository root, next to `azure-views.json` and `custom-streams.json`:
**`stream-setup.json`**. It holds the whole stream setup and nothing else, so stream settings leave
`planning-data.json` and stop sharing its dirty flag (SE-10, SE-52).

```ts
// src/streamSetup.ts (pure: types, parse, serialise, migrate, accessors; no DOM, Git or network)
export const streamSetupFile = 'stream-setup.json'
export interface StreamSetupFile {
  schema: 1
  kind: 'stream-setup'
  defaults: {
    matchThreshold: number                // 1–100, default 80 (was releaseSourceSettings.matchThreshold)
    approvalDateField?: string            // was releaseSourceSettings.approvalDateField (global, not per stream)
  }
  streams: StreamRecord[]                 // built-in streams first in their fixed order, then custom ones in added order
  migration?: MigrationRecord             // written once by the migration (§2), never changed after
  [unknown: string]: unknown              // unknown keys kept on every write (SE-91)
}

export type StreamId = string             // immutable: built-in 'dp' | 'cp' | 'iocc' | 'content' | 'tool-validations' |
                                          // 'ss-it' | 'ecp'; custom 'c-' + [a-z0-9-]{2,40} (from the first name, made unique)
export type RuleKey = 'dp' | 'cp' | 'iocc' | 'title' | 'tool' | 'windchill' | 'windchill-project'

export interface StreamRecord {
  id: StreamId
  name: string                            // shown name; fixed for built-in streams
  builtIn: boolean
  aliases: string[]                       // earlier names, ≤ 5; a rename at the limit is refused with the reason (SE-81)
  rule: RuleKey                           // fixed for built-in streams; custom streams pick one (not 'cp', as today)
  source: AzureStreamSource | WindchillStreamSource
  matching: {
    fuzzy: boolean                        // fixed true for DP, CP, IOCC; per custom stream where its rule allows
    epics: EpicScope                      // the ONE Epic set of the stream (§1.4)
  }
  namingPatterns?: NamingPattern[]        // shared release naming patterns of this stream (was releaseSourceSettings.namingPatterns[name])
  bulk?: {                                // only where the rule creates Features in bulk (dp, iocc, title)
    epicId?: number                       // the shared bulk creation Epic (was releaseSourceSettings.bulkEpics[name])
    dpDates?: { start?: string; target?: string }  // DP only (was releaseSourceSettings.dpBulkDates)
  }
  classificationEpicId?: number           // the Epic whose Release Classification classifies this stream's releases;
                                          // explicit, shared, never derived from a personal setting (SE-22)
  enteredCounts?: Record<string /* YYYY-MM */, { completed?: number; supported?: number }>  // was countOverrides
  piMeeting?: { releases: boolean }       // the stream is a "release-based stream" of the PI Review Meeting (was pi-review-form.json meeting.streams)
}

export type EpicScope = { mode: 'whole-board' } | { mode: 'epics'; ids: number[] }   // ids: 1…100, unique, > 0

export interface AzureStreamSource {
  system: 'azure'
  // Links by the connection's id in azure-views.json (shared connections only; a personal connection is never a
  // stream source). Replaces today's "named like the stream, longest name wins" (SE-08, SE-13, SE-38).
  releases?: string                       // the release query (CP: the tree query FROM WorkItemLinks)
  names?: string[]                        // CP: the release-names connection(s) (cpReporting)
  documents?: string | 'none'             // Tool Validations: the Validation Documents query (was toolValidations.documentsQuery)
  completionField?: string                // Tool Validations: the completion date field (was toolValidations.completionField)
}
export interface WindchillStreamSource {
  system: 'windchill'
  exports: WindchillExportLink[]          // linked explicitly (SE-28, SE-30); S&S IT and custom "Like S&S IT" may have several
}
export interface WindchillExportLink {
  viewId: string                          // the export's id (windchill-data/<id>.json)
  label: string                           // its line on Pulse Check (ECP: "ECP - Type 1", CON-87)
  projectLevel?: number                   // windchill-project rule only: 2…6, default 2 (was the export setup, CON-87)
  readFrom: 'auto' | string               // was page state only (SE-28); 'auto' = today's Automatic
  dateColumn: 'auto' | string             // 'auto' = today's first "last modified / modified / released / date" column (SE-21)
  dateOrder: 'auto' | 'mdy' | 'dmy'       // 'auto' = decided per column by any value > 12; ambiguous = warning (SE-29)
}
export interface MigrationRecord { at: string; from: { file: string; sha: string | null }[]; leftovers: { setting: string; value: string; why: string }[] }
```

Notes on the model:

- **Identity.** Every other file that refers to a stream (Monthly pack lines, Pulse Check "Streams not counted", the PI
  Meeting) refers to the **`id`**. Names are for display; one key function `streamKey()` resolves a name or an alias to
  an id (punctuation-free, case-free, as `sameStream` today, `src/streams.ts:48-50`). This removes the five ways of
  comparing names (SE-54) and the losses on rename (SE-25).
- **Records are parsed into a `Map<StreamId, StreamRecord>`**, never used as plain-object keys, and a name or alias that
  is an `Object.prototype` member is refused (SE-09). A custom name or alias that starts with a built-in stream's name
  or names a linked connection of another stream is refused too (SE-08), although with explicit links it can no longer
  take a connection.
- **The rule table stays in code** (`ruleOptions`, `src/customStreams.ts:18-25`) and becomes the stream descriptor of
  SE-19: per rule its capabilities (`counts`, `bulk`, `epics`, `fuzzy`, `enteredCounts`, `piMeeting`, `personalPatterns`)
  — the record holds only values, the rule says which fields a stream may have. The hard-coded lists
  `epicMatchStreams` (`src/releaseSource.ts:318`), `bulkStreams` (`src/bulkEpics.ts:5`), `countStreams`
  (`src/releaseSource.ts:299`), `countedStreams`, `personalPatternStreams` (`src/myNamingPatterns.ts:6`) are derived
  from it and deleted.
- **What stays where it is (Epic-keyed, not stream-keyed):** Setup per Epic (fields, Release Classification list, title
  pattern), Feature setup, Product Owners (`epic-setup.json`, `feature-setup.json`), PI Meeting groups, General / Misc
  and the long-running months per Epic (`pi-review-form.json`), the Tool Validations master list
  (`tool-validations.json`), the Windchill export data (`windchill-data/<id>.json`), the connections themselves
  (`azure-views.json`) and PATs (browser / desktop only — constraint). The drawer links to them (§4).
- **Rights per section** (today's rights kept, so nobody gains or loses a right in a major release): name, rule,
  aliases, source, naming patterns, fuzzy, the threshold — `streams.manage` (CON-93; also the threshold, which today is
  `streams.options`, SE-52); Epics, bulk Epic, DP dates, classification Epic — `streams.options`; entered counts —
  `release.counts`; PI Meeting tick — `pireview.setup`. The write function checks the right of every changed section
  itself, not only the UI (SE-94 pattern).
- **Save model:** one — the drawer's **Edit → Save to Git** of one record, sha-checked; on a conflict the record is
  re-read and merged by id (another record changed: kept; the same record changed: "changed in Git since you opened
  it — reload"). One commit per record save, message naming the stream and the sections, and an audit row with the
  signed-in person (SE-36 for this file).

### 1.2 What each consumer reads

| Consumer | Reads from the record | Today (review) |
|---|---|---|
| Release pages (BoardPage, ReleaseView, CpReportView, WindchillPage, Tool Validations) | `source`, `namingPatterns`, `matching`, `bulk`, `classificationEpicId`, the month counts (§3), the stream's `name` for Feature titles | connection by name (`src/streams.ts:72-93`), `useStreamEpics`, `useBulkEpic`, view name as title (SE-13) |
| Feature matching (`dpBoardMatch`, `releaseRegister`, `WindchillReleasesPanel`, `matchedFeatureColumns`) | `epicsOf(stream)` + `defaults.matchThreshold`, one matcher per table (SE-12) | `featureEpics`, custom `epics`, whole board for Windchill and for "Time Writing Feature" |
| Pulse Check (Month, Last month, Quarter / Half-year / Year, Year chart) | `streamMonthCounts` (§3); "Streams not counted" by id | `releaseComparison`, `periodStreams`, `monthCounts` (SE-18) |
| My dashboard (Releases per stream, Completed per stream per month, Release counts) | `streamMonthCounts` | `releaseRows`, `windchillLinesOf` (SE-05) |
| Team overview Delivery tile | `streamMonthCounts` over the period | `streamCounts` (SE-24) |
| Monthly pack lines | lines → `streamIds` → `streamMonthCounts`; a stream's exports added up (SE-01) | `packStreamsOf` by exact name |
| Monthly pack Capabilities bullet | `epicsOf(capabilities.streamId)` (ECP, §5) | its own `epicIds` (`src/monthlyPack.ts:25`) |
| PI Review Meeting (releases, long-running, classification) | `piMeeting.releases`, `streamMonthCounts`, `epicsOf`, `classificationEpicId` | `meeting.streams`, `meetingStreamEpics`, bulk Epic "mine over shared" (SE-22) |
| Create Features (single and bulk) | `bulk.epicId` (shared) or the person's own bulk Epic (§2.3), `classificationEpicId`, `name` | IOCC's / Content's Epic for custom streams (SE-02) |
| Admin → Overview (setup gaps) | the records (shared values only) | the Admin's own bulk Epic (SE-22) |
| Snapshots (LTE / PI Review / Monthly Pack) | the file's Git sha recorded with the snapshot (SE-48, cheap part) | not kept |

### 1.3 The single accessor

```ts
// src/streamSetup.ts
export function getStream(ref: StreamId | string /* id, name or alias */): ResolvedStream | undefined
export interface ResolvedStream {
  record: StreamRecord
  rule: RuleOption                          // capabilities of its rule (the descriptor, SE-19)
  epics: { wholeBoard: boolean; ids: readonly number[]; text: string }   // §1.4
  bulkEpic: { epicId?: number; source: 'shared' | 'none'; why: string }  // shared only
  classificationEpicId?: number
  connections: { releases?: Profile; names: Profile[]; documents?: Profile }  // resolved from azure-views.json by id
  exports: (WindchillExportLink & { view?: WindchillView })[]
}
export const allStreamRecords: () => ResolvedStream[]   // replaces allStreams(); same order
// src/useStreamSetup.ts — React: provides the file (from Git, cached per repository scope, SE-74 pattern), saveRecord(),
// the migration state; subscribers re-render on change (useSyncExternalStore, not render-time setters — SE-95).
```

`useStreamEpics`, `useBulkEpic`, `useDpBulkDates`, `streamEpics`, `meetingStreamEpics`, `bulkEpicFor` (for shared
figures), `streamPatterns`, `toolDocumentsQuery` / `setToolDocumentsQuery` and `streamOfProfile` for stream lookup become
thin wrappers or are removed. **Only one personal input survives, and only in two places:** the person's own bulk Epic
for *their own* Create Features, and My naming patterns for *their own* Release page (§2.3) — the accessor that feeds
shared figures never sees either.

### 1.4 "No Epics", defined once (SE-14)

- An Epic set is **explicit**: `{ mode: 'whole-board' }` or `{ mode: 'epics', ids: [1…100 ids] }`. `mode: 'epics'`
  with no id is refused on save ("choose at least one Epic, or Whole board"). Every stream may have one — ECP, S&S IT,
  Tool Validations and every custom rule included (removes the `epics: false` rules and the "—" cells, SE-16, SE-44,
  SE-69). *(I am not certain Tool Validations has a use for Epics today; it does no Feature matching. It gets the field
  for uniformity and for the PI Meeting; the drawer says what it is used for.)*
- **One meaning:** whole board = every Feature on the QMS-0025 board. Consumers that **need** a stream-specific set —
  PI Meeting long-running Features, the Capabilities bullet — do not invent "0": they show one sentence from
  `epics.text`, e.g. "ECP is matched on the whole board: choose its Epics in Admin → Streams → Stream setup → ECP to
  list its long-running Features." — a place that now exists for every stream.
- Migration: no entry / empty list today → `whole-board` (what matching does today, QV-57).

---

## 2. Migration

### 2.1 How it runs

1. **Derive** — a pure function `migrateStreamSetup(inputs) → { file, report }` builds the record from the **shared
   files only** (planning-data, custom-streams, azure-views, windchill-data snapshots, monthly-pack-setup,
   pi-review-form). Deterministic: the same files give the same file in every browser (custom ids from the names).
2. **Use before saving** — while `stream-setup.json` does not exist, every consumer already reads the derived record.
   So the figures are the same for everyone from the first start of the new build, before anyone commits.
3. **Commit, automatically, once** — the first session with `streams.manage` and writable Git (not sample data, not
   View as) writes the file **create-only** (it fails if the file exists, then reads it) with `migration` filled in
   (source files and their shas, leftovers). The result goes to Background jobs; Admin → Streams → Stream setup shows a
   **Migration report** (each setting → where it went, each leftover with its reason) until dismissed.
4. **After that** the new build reads only `stream-setup.json`. The legacy keys are **left untouched** in their files;
   the new build never writes them again, and on saving `planning-data.json` it **preserves** them verbatim (and every
   unknown key, SE-91) so older builds keep working (§2.4).

### 2.2 Every current setting → its new place

| # | Today (review §4) | Stored in | Goes to | Rule |
|---|---|---|---|---|
| 1 | Epics to match Features in (DP, CP, IOCC, Content) | `planning-data.json` `releaseSourceSettings.featureEpics` | `streams[id].matching.epics` | ids → `epics`; none → `whole-board` |
| 2 | Custom streams (name, rule, fuzzy, aliases, Epics) | `custom-streams.json` | custom records | id `c-<slug of name>` (suffix -2… on a clash); refused entries of the file → leftovers |
| 3 | Shared bulk creation Epics (DP, IOCC, Content) | `releaseSourceSettings.bulkEpics` | `bulk.epicId` | as is |
| 4 | **My** bulk creation Epics | browser `demand-planning-bulk-epics-v1` | **not migrated** | §2.3 |
| 5 | Release Classification Epic (implicit) | — (bulk Epic, else first mapped Epic with a list, `src/piMeetingSources.ts:38-39`) | `classificationEpicId` | shared bulk Epic if it has a Release Classification list, else the first Epic of `matching.epics` that has one (by stored order), else none; marked "derived at migration — check" in the drawer (CP has no bulk Epic, SE-22) |
| 6 | DP bulk creation dates | `releaseSourceSettings.dpBulkDates` | `dp.bulk.dpDates` | as is (defaults not stored) |
| 7 | Release naming patterns (shared) | `releaseSourceSettings.namingPatterns` (by stream name) | `namingPatterns` | name → id via `streamKey`; a key no stream has → leftovers (never dropped) |
| 8 | **My** naming patterns | browser `demand-planning-my-naming-patterns-v1` | **not migrated** | §2.3 |
| 9 | Entered release counts (CP, DP, IOCC) | `releaseSourceSettings.countOverrides` | `enteredCounts` | as is |
| 10 | Tool Validations queries (documents query, completion field) | `releaseSourceSettings.toolValidations` | TV `source.documents` (resolved to the connection id), `source.completionField` | an unresolvable name → `documents` unset (Automatic as today) + leftover |
| 11 | Fuzzy match threshold | `releaseSourceSettings.matchThreshold` | `defaults.matchThreshold` | as is (80 when unset) |
| 12 | Approval date field | `releaseSourceSettings.approvalDateField` | `defaults.approvalDateField` | as is |
| 13 | Which connection feeds a stream (implicit, by name) | `azure-views.json` | `source.releases` / `names` / TV `releases` + `documents` | today's rule exactly (`profileForStream`, shared first, CP tree query, `toolQueries`), **shared connections only**; several candidates → the one used today, the others listed as "also named like this stream" |
| 14 | Which Windchill export feeds a stream (implicit, by name prefix + logic) | export setup (browser + `windchill-data/<id>.json`) | `source.exports[]` | today's `windchillStreamExports` (`src/streams.ts:212-223`): S&S IT its one counted export, ECP every ECP-logic export; `readFrom: 'auto'`, `dateColumn: 'auto'`, `dateOrder: 'mdy'` (today's figures unchanged); exports that belong to no stream today (SE-30) → listed "not linked", not guessed |
| 15 | Monthly pack line streams | `monthly-pack-setup.json` `lines[].streams` (names) | `lines[].streamIds` (in that file) | name → id; "ECP" → `ecp` (all its exports, SE-01); an unknown name → kept as `unresolved` and shown "no longer a stream — remove" (SE-25) |
| 16 | Capabilities bullet Epics | `monthly-pack-setup.json` `capabilities.epicIds` | ECP `matching.epics` + `capabilities.streamId: 'ecp'` | §5 (needs PO answer Q1) |
| 17 | PI Meeting release-based streams | `pi-review-form.json` `meeting.streams` (names) | `piMeeting.releases = true` | name → id; Windchill names → leftover "not read by the meeting" (SE-27) |
| 18 | Pulse Check "Streams not counted" (personal + team default) | personal views `pulse-streams` | same place, `excludedIds` beside `excluded` | resolved on read, written with both; excluding ECP excludes every ECP export (SE-26) |
| 19 | DP data sets Pedestal / DHFI | presets, Stream mapping rows | **not migrated** | read by nothing (SE-45); retired if PO agrees (Q5) |
| 20 | Windchill "Read from" / columns | React state only (SE-28) | `exports[].readFrom` | nothing to migrate: starts `'auto'` |
| 21 | Setup per Epic, Feature setup, Product Owners, PI groups, long-running months | Epic-keyed files | stay | linked from the drawer |

### 2.3 Conflicts and personal settings (SE-06, SE-22)

- **Shared always wins for anything others see.** Personal values are never copied into the shared record and never
  change a shared figure, classification, deck or pack.
- **My bulk creation Epic** stays as a personal choice for **the person's own Create Features only** (where their write
  lands). The bulk pop-up names it: "Under your own Epic #n (shared: #m)". It never decides the Release Classification
  (that is `classificationEpicId`, shared). When the shared Epic is empty and the person has one, the drawer shows
  holders of `streams.options` a button **Use #n as the shared Epic…** (a confirmation pop-up). *(Retiring My bulk
  creation Epics entirely is the simpler alternative — Q6.)*
- **My naming patterns** stay for the person's own Release page only, with a visible "Your naming patterns" note on that
  page; Pulse Check, My dashboard, the pack, the PI Meeting and the Release page's counts tiles use the shared ones.
- **Custom streams that borrowed IOCC's / Content's bulk Epic (SE-02)** get no bulk Epic: Create Features stays
  disabled with the reason "No <stream> bulk creation Epic is set (Admin → Streams → Stream setup → <stream>)" until
  one is set. Release notes say so (behaviour change).
- **Name clashes found by the migration** (SE-08 "DP Completed", SE-09 "constructor"): the custom record is kept under
  its own id and name, with a warning "rename recommended"; the connection stays with the stream that used it before the
  custom stream existed only if the review's probe shows the built-in lost it — I am not certain which owner the team's
  real files give today; the migration report names each case and the Tool Owner decides in the drawer.

### 2.4 Old builds and rollback

- **Old builds reading the new file:** they do not know `stream-setup.json` and ignore it. They keep reading the legacy
  keys, which the new build leaves frozen at the migration. So an old desktop build still works, with the stream setup
  **as it was at the migration**; a change made in the new build does not reach it, and a change made in an old build
  does not reach the new one. Mitigation: the web app is one deployed build; the desktop updater is mandatory reading
  in the release notes; Admin → Overview lists "a change to the legacy stream settings after the migration" (new build
  compares the legacy keys with the `migration.from` shas and offers **Take over the change…**). New LIM row.
- **Compatibility writes kept small:** `monthly-pack-setup.json` stays **schema 1** and the new build writes `streams`
  (names) beside `streamIds`; `capabilities.epicIds` beside `streamId`; `pi-review-form.json` keeps `meeting.streams`
  frozen (not re-written). An older app reading them works as before.
- **Rollback** = redeploy the previous web build: every legacy file is intact, so it runs with the setup as at the
  migration; changes made since are listed in `stream-setup.json`'s Git history and the migration report and must be
  re-entered by hand. Re-running a newer build after a rollback reads the existing `stream-setup.json` (create-only
  migration never overwrites it).

---

## 3. Counting — one function per stream and month (SE-18)

### 3.1 The function

```ts
// src/streamMonthCounts.ts (pure)
export function streamMonthCounts(stream: StreamId, period: { months: string[] }, data: CountInputs): StreamCount
export interface StreamCount {
  stream: StreamId
  lines: { label: string; viewId?: string }[]       // ECP: one per export (CON-87); others: one
  releases: { key: string; label: string; month: string; completed: boolean; supported: boolean }[]
  completed: number | null                           // null = the rule has no Completed count (stated, never 0)
  supported: number | null
  byMonth: { month: string; completed: number | null; supported: number | null; source: 'data' | 'entered' | 'none' }[]
  why: string                                        // the ⓘ "What was counted" sentence, from the rule
}
```

- **Period = unique releases.** Over several months each release counts **once** (unique `key`), for Completed and
  Supported alike, with entered counts added for the months that use them (SE-04, SE-33 if the PO agrees, Q3).
- **Entered counts are per month** (SE-07): a month uses its entered count when the stream has **no data for that
  month** — not set up, not fetched, or the month lies before the earliest item the query returned; `byMonth.source`
  says which, and every consumer shows "entered" (QV-58).
- **Every consumer only filters and formats** (Pulse Streams filter, the pack's lines, Team overview's period). The
  three copied Windchill line builders and `releaseComparison` / `periodStreams` / `monthCounts` / `releaseRows` /
  `packStreamsOf` / `streamCounts` / `meetingReleaseInputs`' counting part go.
- **One table-driven test** per stream and rule (built-ins, each custom rule, ECP with two exports) asserting the same
  month figure on the Release page, Pulse Check (Month, Year table, chart), My dashboard, the pack, Team overview and the
  PI Meeting, plus one E2E across the pages (SE-15, SE-47, SE-67, SE-68).

### 3.2 The rule per stream (review §3) — kept unless marked

| Stream | Completed | Supported | Entered counts |
|---|---|---|---|
| DP | DDT Done in the month (`src/dpMilestones.ts:56-65`) | any DDT / DRfH / DRPC / DRPE Done in the month | yes |
| CP | main Release Notes QA/QE-signed in the month (`src/cpReporting.ts:246-267`) | any QA/QE signature under the container | yes |
| IOCC | Release Notes or V&R signed | also a signed Release Plan (`src/ioccMilestones.ts:48-57`) | yes |
| Content | releases with a document approved (else changed) in the month | **none** (null) | yes (new, SE-83) |
| Tool Validations | master-list Current Month Status — **also with one query** (SE-23) | Supported validations | no |
| S&S IT | **Q2** (recommended: none) | releases with a document dated in the month by its `dateColumn` | no |
| ECP | **Q2** (recommended: none) | projects with a document dated in the month, per export; the stream = unique projects over its exports | no |
| Custom Like DP / IOCC / Content / Tool / S&S IT / ECP | as the rule (Like DP: path rule, no milestones, as today) | as the rule | where the rule has the count |

### 3.3 Today's differences: bugs vs intended

| Difference | Evidence (review) | Verdict |
|---|---|---|
| Windchill releases Completed in the Year chart and Q/Y table, not on the Month tab or "Last month"; My dashboard "Completed" follows the chart | SE-03 — `src/cumulativeReleases.ts:31-32`, `src/pulsePeriods.ts:48`, `src/components/ReleaseQuadrants.tsx:22`; test pins it `tests/cumulative-releases.test.mjs:68-69` | **Bug** — one rule (Q2) |
| Q/Y table ignores entered counts; chart includes them | SE-04 — `src/pulsePeriods.ts:38-49` vs `src/releaseOverview.ts:186-187` | **Bug** |
| My dashboard "Releases per stream" has no Windchill rows | SE-05 — `src/dashboardSources.ts:146-161` | **Bug** |
| Entered counts used per stream, not per month | SE-07 — `src/releaseOverview.ts:176-187` | **Bug** |
| Team overview Delivery sums months (a release twice), no Windchill, no Streams filter | SE-24 — `src/releaseOverview.ts:220-231` | **Bug** (sum, Windchill); the filter: applies the viewer's Streams choice, said in ⓘ |
| Pack YTD / YoY add each month's Supported | SE-33 — `src/monthlyPack.ts:203-207` vs Pulse unique keys | **Bug** if the pack means releases (Q3, recommended) |
| ECP exports never reach a pack line | SE-01 — exact-name match `src/monthlyPack.ts:199,202`; TST probe | **Bug** |
| Tool Validations one query: page counts from the master list, Pulse with the plain tool rule | SE-23 — `src/pages/BoardPage.tsx:296-312` vs `src/releaseOverview.ts:197-198` | **Bug** |
| Personal naming patterns change shared counts | SE-06 — `src/releaseSource.ts:261-264` | **Bug** |
| Classification follows the viewer's own bulk Epic | SE-22 — `src/bulkEpics.ts` `bulkEpicFor`, `src/piMeetingSources.ts:38-39` | **Bug** |
| Pulse "ECP" filter excludes no export | SE-26 — `isCounted(['ECP'], 'ECP - Type 1') === true` (lead re-ran) | **Bug** |
| "Closed" is two state lists (pack vs PI Meeting) | SE-42 — `src/piMeetingData.ts:62` vs `isFinishedState` | **Bug** (CR-PB-08) |
| Pack "Supported" = Completed for a stream without a Supported rule; Epic lines add closed Features | SE-93 — `src/packInputs.ts:24`, `src/monthlyPack.ts:197-204` | **Intended, mislabelled**: name the pack figure **Delivered** (glossary §14.3); warn when a line has a stream and Epics that overlap |
| Each stream has its own Completed / Supported definition | §3 table | **Intended** (QV-36, QV-56, QV-64) — stated in each ⓘ from `why` |
| Content has no Supported; Windchill no Completed on the Month tab | QV-64, Windchill page text | **Intended** (Windchill subject to Q2) |
| Pulse Streams filter not applied to the pack | review §4 "ignored by the pack (stated)" | **Intended** (the pack is the team's, not the viewer's) |
| "Last month" first tab | SE-64 (UX vs DEF disagree) | **Intended** per QV-50 — out of scope |

---

## 4. UI

Skills used: `ui-design-system`, then `ui-page-layout`, `ui-panels`, `ui-tables`, `ui-drawers`, `ui-forms`, `ui-buttons`,
`ui-tabs-filters`, `ui-messages`, `ui-defaults`. Every checklist item of `ui-design-system` applies.

### 4.1 Admin → Streams, after

Sections (`SectionTabs`): **Stream setup** (new, first) · **Connections** (servers, the connection list, Other views,
Removed connections — what is left of today's Stream mapping section). **Release counts** and **Bulk creation** go
(into the drawer). Old section keys redirect (SET-28 `moved`): `connections:mapping` → `connections:setup`,
`connections:counts` and `connections:bulk` → `connections:setup`; a link with a stream (`?stream=dp`) opens its
drawer. The Release page ⚙ (SET-33, SET-34) gets **Stream setup of DP →** opening the drawer.

### 4.2 The Stream setup table

`TablePanel` "Stream setup" with `DataTable`, one row per stream (built-in order, then custom), count
"9 of 9 streams". Toolbar: **＋ Add stream** (primary, `streams.manage`; `WriteBlocked` otherwise) and, in the panel
header, `SettingsSummary` **Match threshold: 80 %** with **Edit…** (pop-up, `streams.manage`).

| # | Column | Content |
|---|---|---|
| 1 | Stream | name; `Pill` "Custom"; warning `Pill` when a check fails |
| 2 | Source | "Azure DevOps · DP_Completed" / "Windchill · 3 exports" / "Not linked" |
| 3 | Rule | plain name of the rule ("Like IOCC — grouped by area…" short form) |
| 4 | Counts | "Completed, Supported" / "Supported" / "Validations" — from the rule |
| 5 | Epics | "Whole board" / "6 Epics" |
| 6 | Bulk Epic | "#12345 title" / "Not set" / "—" (rule has none) |
| 7 | Classification Epic | "#12345" / "Not set" / "—" |
| 8 | Monthly pack | the line labels that use it, or "In no line" |
| 9 | PI Meeting | Yes / No / "Not read" (Windchill) |
| last | Actions | **Open →** (text button) |

Row click / Enter opens the drawer (`onRowOpen`). Numbers: none. Sticky header (≤ 40 rows).

### 4.3 The drawer (UI-STANDARDS §4a)

Eyebrow `ADMIN · STREAM SETUP`, title = the stream's name (sentence case "New stream" for a new one), ‹ › n of m in the
table's shown order. View mode, top to bottom:

1. **Facts** — rule, built-in / custom, earlier names, this month's figures (`streamMonthCounts`), when last fetched or
   imported, checks that fail (each with its fix).
2. **Source** — Azure: the linked connection(s) by role (Releases query; CP Names; Tool Validations Tool List and
   Validation Documents, completion field), **Link a connection…** listing shared connections not linked to any stream,
   **Open in Connections →**; naming patterns; fuzzy matching. Windchill: the export table (label, project folder,
   Read from, date column, date order, last imported), **Link an export…**, exports linked to no stream (SE-30).
3. **Counting** — the rule's "What is counted" text; **Entered counts** (month, Completed, Supported, a small fixed grid
   ≤ 12 rows with "Show all months"), right `release.counts`.
4. **Epics** — Whole board / Chosen Epics; the chosen Epics with "#id title"; "Used for: Feature matching, PI Meeting
   long-running Features[, Capabilities bullet]".
5. **Feature creation** — bulk creation Epic, DP dates (DP), Release Classification Epic and whether it has a list
   (**Open Setup per Epic →**). Product Owners of the stream's Epics, read only, **Open PO & Team mapping →**.
6. **Used by** — Pulse Check (always), Monthly pack lines (read only, **Open Monthly pack setup →**), PI Meeting
   (tick), My dashboard.
7. **History** — commits of `stream-setup.json` that touched this record (actor = the person).

Footer: view mode **Remove stream…** (custom only, confirmation pop-up naming what changes, STR-06) left, **Edit**
(primary); edit mode **Cancel**, **Save to Git**; error and Retry above; Keep editing / Discard changes on leaving with
unsaved edits; sections the person may not change stay read only with a `WriteBlocked` line. Results to Background
jobs (`recordJob`). **Epic pickers:** `MultiSelect` ("#id title", search, chips ✕) for the Epic set and a searchable
single select for one Epic — the same component everywhere the drawer and the pack setup choose Epics (SE-57). UI-STANDARDS
has no Epic-picker rule (SE-51): it needs the PO's approval as a change to the standard (Q7).

### 4.4 What disappears elsewhere

| Place | Today | After |
|---|---|---|
| Admin → Streams → Stream mapping | per-stream rows, Epics pop-up, Custom streams panel, Tool Validations queries, Release naming patterns, threshold | Connections section only (servers, connections, Other views, Removed connections); every per-stream part in the drawer |
| Admin → Streams → Release counts, Bulk creation | own sections | drawer sections 3 and 5 |
| Admin → Pages & reports → Monthly pack | lines pick stream names; Capabilities Epics list | lines pick streams (`MultiSelect` by id, ECP offered); Capabilities: label + "Epics from the ECP stream setup (n Epics) Open →" |
| Admin → Feature & PI setup → PI Review form → Meeting presentation | "Release-based streams" ticks | one read-only line "Streams in the meeting: DP, CP — set in Stream setup →" |
| My settings → My bulk creation Epics | wins everywhere | stays, labelled "your own Create Features only" (or removed, Q6) |
| My settings → My naming patterns | changes shared counts | stays, "only on your Release pages" |
| Release page ⚙ → Release Classification tab (SET-34) | Setup per Epic of the bulk Epic | Setup per Epic of `classificationEpicId` |

### 4.5 Places to set up one stream

| | Before (SE-17, UX U1) | After |
|---|---|---|
| Pages | 7 | **1** (Admin → Streams) for everything stream-specific |
| Sections | 11 | **1** drawer (Connections section only to create a connection the drawer links) |
| Steps | ~14 | ~5 (Add stream · link connection or export · Epics · bulk / classification Epic · Save to Git) |
| Save models | 4 | **1** (Edit → Save to Git per record) |

Still elsewhere, by design: each person's PAT (My settings — constraint), the first fetch or import (Release page),
Epic-keyed setup (Setup per Epic, Product Owners, PI groups), the pack's line labels and KPIs.

---

## 5. Capabilities and ECP under option C

- **The ECP record holds the Capabilities Epics** as its one Epic set (`matching.epics`, the PO's "5 or 6 Epics").
  They are used for: ECP's QMS-0025 project matching (narrowed from the whole board), the PI Meeting's long-running
  Features if ECP is a meeting stream (today the meeting does not read Windchill streams, SE-27 — they stay "Not read"
  for releases; long-running Features could be read from the Epics alone, Q4), and the pack's **Capabilities bullet**,
  which keeps its label and points at the stream (`capabilities.streamId: 'ecp'`).
- **DP, CP and the others** have their own sets (PO: "need not be the same").
- **ECP's release count stays the Windchill exports** (projects with a document in the month, CON-87), one Pulse line
  per export plus a stream total. The PO's statement "for ECP / Capabilities the source of truth is QMS-0025, used for
  Pulse Check" does not match the code (review §2.1): today QMS-0025 only feeds the pack bullet. Whether the ECP Pulse
  figure should become the QMS-0025 Capabilities Features is a product decision (Q1).
- **One record for all ECP exports** (not one per export): exports are sources of the ECP record with a line each;
  per-export Epics would bring back the clutter. A custom "Like ECP" stream is its own record with its own exports.
- Migration: `capabilities.epicIds` → ECP `matching.epics` (ECP has none today — no conflict); the pack keeps
  `epicIds` written for older builds.

---

## 6. Bug coverage

### 6.1 The High findings (and the three the PO adds)

| SE | Finding (short) | Fixed by | PR |
|---|---|---|---|
| SE-01 | ECP exports never feed a pack line | lines by `streamIds`; a stream's exports added up; ECP offered (+ default line, Q8) | 1 (ids) + 2 (counts) |
| SE-02 | Custom Like IOCC / Content bulk-create under IOCC's / Content's Epic | `bulk.epicId` per record; no borrowing; pop-up names the stream and Epic | 1 |
| SE-03 | Windchill Completed on some views only | one rule in `streamMonthCounts` (Q2); ⓘ texts from `why` | 2 |
| SE-04 | Three rules for Completed over a period | period = unique releases + entered per month | 2 |
| SE-05 | My dashboard "Releases per stream" has no Windchill | `streamMonthCounts` for every stream | 2 |
| SE-06 | My naming patterns change shared counts | shared figures use record patterns only (§2.3) | 1 |
| SE-07 | Entered counts per stream, not per month | "no data" per month | 2 |
| SE-08 | A custom name extending a built-in takes its connection | explicit source links; prefix names refused | 1 |
| SE-09 | "constructor" etc. break every count | `Map` records; prototype names refused | 1 |
| SE-10 | Load keeps this browser's stream settings; save writes them back | stream settings leave `planning-data.json`; load sets every key from the file (incl. absent) | 1 |
| SE-11 | Stream mapping save results shown only under Other views | results through `recordJob` (cheap fix in PR 1 for the panel that remains; drawer uses Background jobs) | 1, 3 |
| SE-12 | One Release table, two Feature matchers | one matcher per table from `epicsOf` (the Epic-filtered board as `backlog`) | 1 |
| SE-13 | Feature titles use the connection's view name | titles, program and Epic lookup from `record.name` | 1 |
| SE-14 | Empty Epic set means opposite things | explicit `EpicScope`, one meaning, true message (§1.4) | 1 |
| SE-15 | Nothing proves the same count everywhere | table-driven cross-consumer test + E2E | 2 |
| SE-16 | Epic set in about seven places; ECP cannot have one | one Epic set per record, every stream | 1 (data), 3 (UI) |
| SE-17 | 7 pages / 11 sections / 4 save models | Stream setup table + drawer (§4.5) | 3 |
| SE-18 | Month count built seven ways | `streamMonthCounts` | 2 |
| SE-19 | No stream descriptor | rule capabilities table + record; lists derived | 1 |
| SE-20 | Tool Validations completion date = Changed Date (LIM-72 / LIM-77) | `source.completionField` in the record; **the default needs the PO (Q9)** — otherwise stays an accepted LIM | 4 (if decided) |
| SE-21 | Windchill date column = first date-like column | `exports[].dateColumn` (default `auto` = today), chosen in the drawer, named in ⓘ | 1 (field), 3 (UI) |
| SE-22 (Med.) | Classification follows the viewer's own bulk Epic | shared `classificationEpicId`; Admin Overview judges shared values | 1 |
| SE-24 (Med.) | Team overview Delivery counts a fourth way | `streamMonthCounts` over the period | 2 |
| SE-33 (Med.) | Pack YTD / YoY sum monthly Supported | unique over the year (Q3) | 2 |

### 6.2 Medium and Low findings the redesign removes

| PR | Findings |
|---|---|
| 1 | SE-25 (rename losses: ids), SE-26 (ECP filter: ids), SE-36 (audit actor — for stream-setup writes), SE-38 (a snapshot file can no longer become a stream source; stop creating connections from snapshots), SE-44 (ECP Epic set), SE-46 (test of `piMeetingSources`), SE-48 (snapshot records the setup's sha), SE-53, SE-54, SE-69, SE-70 (DP date columns from the linked connection), SE-79 (pattern cap gone), SE-81 (alias limit refused), SE-91 (unknown keys kept), SE-94 (right checked in the write), SE-95 (no render-time setters for the stream setup), SE-97 (Git data `unknown` until parsed — for the new file) |
| 2 | SE-23, SE-42, SE-47, SE-67, SE-68, SE-83 (entered counts where the rule has the count), SE-93 ("Delivered") |
| 3 | SE-27 (PI tick only where readable), SE-28 (Read from stored), SE-29 (date order per export, auto-detected, ambiguous flagged), SE-30 (import asks for the stream; unlinked exports listed), SE-39 (place strings from `adminSections`), SE-40 (help texts from the descriptor), SE-51, SE-52, SE-55 (role label "Release data (read only)"), SE-57, SE-88 (Get started from the records), SE-90 (FeatureEpicsPanel non-fixed mode, dead branches of the removed panels), SE-100, SE-101, SE-102, SE-105 |
| 4 | SE-34 (Load everything includes the setup files), SE-37 (Windchill snapshot validation — the drawer reads `columns`), SE-45 (Pedestal / DHFI, Q5), SE-82 (`DESC`), SE-32 (IOCC preset + Release Plan — **not verified**: the Type value in DHP.Vault is unknown, review §10 S3) |

### 6.3 What stays open (not this redesign)

SE-20 unless the PO decides (Q9); SE-31, SE-35, SE-41, SE-43, SE-49, SE-50, SE-56 (glossary renames outside streams),
SE-58 (file splits beyond AzureConnections), SE-59, SE-60, SE-61, SE-62, SE-63, SE-64, SE-65, SE-66, SE-71…SE-78,
SE-80, SE-84, SE-85, SE-86, SE-87, SE-89 (comments outside the touched files), SE-92, SE-96, SE-98, SE-99, SE-103,
SE-104, SE-106, SE-107, SE-108. The lead records the accepted ones in KNOWN-ISSUES / the backlog in PR 4.

---

## 7. Delivery plan

Four pull requests, each mergeable and released on its own; each starts with this lead's brief and ends with the
Step 2 checklist (`npx tsc -b`, `pnpm lint`, `pnpm test`, `pnpm -s build:web`, `pnpm test:e2e`;
`node scripts/traceability.mjs --check`; one change note; no version change; matrix left to CI).

### PR 1 — Stream setup record, migration, one accessor (bump **major**)

- **Scope:** `src/streamSetup.ts`, `src/useStreamSetup.ts`, the Git read / write / create-only migration in
  `useGitStorage` (+ `gitWatch` entry, Load latest, Load everything), the rule descriptor, consumers switched to
  `getStream` / `epicsOf` (Release pages, matching, PI Meeting sources, pack lines by id, Pulse filter by id, Create
  Features titles and Epics, Admin Overview), **today's panels re-wired** to save into `stream-setup.json` (Stream
  mapping Epics, Custom streams, Bulk creation, DP dates, Release counts, Tool Validations queries, naming patterns,
  threshold, pack line streams, PI meeting streams) — layout unchanged; legacy keys preserved, never written.
  Counting functions unchanged (figures change only where a High bug sat on a personal value or a name: SE-02, SE-06,
  SE-08, SE-09, SE-13, SE-22).
- **Specialists:** `settings` (code), `export` (Monthly pack setup file `streamIds`, snapshot sha), `test-protocol`,
  `automation-testing` (migration table test with fixture files for every row of §2.2, round-trip, create-only race,
  old-key preservation, prototype names, E2E "migrate and see the same Pulse figures"), `dfmea`, `security`.
- **Requirements:** new **UR-39** ("one place per stream, read the same by every page"), **SR-46** (refined by
  **SSU**), new area **SSU — Stream setup** (§5.44) **SSU-01…SSU-12** (file and schema; record fields; ids and names;
  validation and refusals; one accessor; Epic scope; rights per section; save model and merge; migration; personal
  settings; old builds; leftovers report). Changed: QV-55, QV-57, QV-58 (place), QV-59, QV-60, QV-66, PCK-02, PCK-11,
  PIR-54, PIR-57, PIR-58, CON-87, CON-93, TVL-19, TVL-20, DPF-13, STR-02, STR-04, GIT-14. Retired → SSU: STR-05
  (custom-streams.json now read only for the migration). New use case **UC-42**. KNOWN-ISSUES: new LIM (old builds see
  the frozen setup); OI-17 (b) fixed; LIM-20 updated; KB rows for SE-02, SE-06, SE-08, SE-09, SE-10, SE-13, SE-22.
- **DFMEA / security:** new DF rows (migration loses or misplaces a setting; wrong source link; personal value reaches
  a shared figure; create-only race); new SM row (new shared file, rights checked in the write, no new host or token,
  snapshot files no longer create connections — SE-38). *(The DF / SM numbers are the specialists' to assign.)*
- **Risks:** the largest change — many consumers and panels at once; mitigated by the derived-in-memory phase (figures
  are compared before the commit) and the fixture test per migration row. Connection ids: I am not certain every shared
  connection keeps the same id in every browser; `settings` must confirm from `mergeViews` / `syncViewsFromGit` before
  linking by id (fallback: link by `viewName` with a warning).

### PR 2 — One count per stream and month (bump **minor**; figures change)

- **Scope:** `src/streamMonthCounts.ts`; Pulse Check (all views, chart), My dashboard, Team overview, Monthly pack lines
  and YTD / YoY, PI Meeting releases, Release page tiles switched; the decisions Q2, Q3; "Delivered" in the pack; closed
  states (SE-42).
- **Specialists:** `export` (pack figures and .pptx labels), `settings` (Release page tiles), `test-protocol`,
  `automation-testing` (cross-consumer table test, E2E across Pulse / My dashboard / pack), `dfmea`.
- **Requirements:** new **SSU-13…SSU-16** (one count function; period = unique; entered per month; ⓘ from the rule).
  Changed: QV-50, QV-58, QV-64, QV-68, MYD-17, PCK-02 (YTD rule), PIR-54. Release notes list every figure that moves.
- **Risks:** numbers presented in past packs differ from the new ones; the release notes and the pack ⓘ say why.

### PR 3 — Stream setup table and drawer (bump **minor**, redirects keep old links working)

- **Scope:** §4 — the table, the drawer, the Connections section, Monthly pack and PI form panels reduced, redirects,
  Release page ⚙ links, Get started, Admin search entries, Windchill import asks for the stream, stored Read from /
  date column / date order, help texts from the descriptor; old panels deleted.
- **Specialists:** `settings`, `ui-uniformity` (DataTable, Drawer, MultiSelect, one primary per panel), `export`
  (Windchill import link), `test-protocol` (UAT day for "set up a new stream end to end"), `automation-testing` (E2E
  named after the UAT case), `security` (rights per section in the drawer).
- **Requirements:** new **SSU-17…SSU-24** (table, drawer sections, rights per section, link connection / export,
  migration report, redirects, Epic picker, Windchill reading per export). Changed: SET-26, SET-27, SET-28, SET-29,
  SET-33, SET-34, CON-72, CON-73, CON-85, CON-87, NAV-52. Retired → SSU: STR-01, STR-06, STR-07 (behaviour moved into
  the drawer; the custom-stream rules stay in SSU), QV-57. UI-STANDARDS change (Epic picker, Q7) in its own PR first.
- **Risks:** Tool Owner habits change; the drawer's section rights must match today's (no one gains or loses a right).

### PR 4 — Remaining bugs and clean-up (bump **patch**, or **minor** if Q5 / Q9 change behaviour)

- **Scope:** SE-34, SE-37, SE-45 (Q5), SE-82, SE-32 (after the DHP.Vault Type value is checked), SE-20 (Q9); the
  KNOWN-ISSUES / backlog rows for everything in §6.3.
- **Specialists:** `settings`, `export` (snapshot validation), `test-protocol`, `automation-testing`, `security`
  (SE-37), `dfmea`.
- **Requirements:** changed CON-93 (data sets) or retired rows of the data sets if Q5 = retire; TVL-20 if Q9.

---

## 8. Open questions for the product owner

Each with a recommended answer; nothing in PR 1 starts before Q1, Q6 and Q8 are answered (Q2, Q3 before PR 2; Q7
before PR 3; Q5, Q9 before PR 4).

| # | Question | Recommended answer |
|---|---|---|
| Q1 | ECP's Epics: should the 5–6 Capabilities Epics be **ECP's one Epic set** (also narrowing ECP's project matching and feeding the Capabilities bullet), and does **ECP's Pulse Check count stay the Windchill exports**? | Yes, one set on the ECP record; the count stays Windchill (no figure change in the migration); a QMS-0025-based ECP count can follow as its own change. |
| Q2 | Is a Windchill release (S&S IT, ECP) **Completed**, **Supported**, or both — on every view? (SE-03) | **Supported only** (what the Month tab and the Windchill page already say); the Year chart and Q/Y table stop adding them to Completed. |
| Q3 | Does the pack's YTD / YoY count **releases** (each once a year) or **support events** (each month again)? (SE-33) | **Releases**, as Pulse Check → Year; the pack ⓘ says so. |
| Q4 | Should the PI Meeting read **long-running Features** of ECP / S&S IT from their Epics, although their releases are not read? | Yes — Epic-based long-running Features for every stream with Epics; releases stay Azure streams only. |
| Q5 | DP's **Pedestal / DHFI data sets** feed nothing (SE-45): retire them? | Retire (presets, rows, Get started step, code). |
| Q6 | Keep **My bulk creation Epics** (personal, own Create Features only) or retire them? | Keep, limited to the person's own Create Features, never classification or shared figures. |
| Q7 | Approve a UI-STANDARDS rule: **one Epic picker** — `MultiSelect` "#id title" for several Epics, a searchable select for one (SE-51, SE-57)? | Yes, in its own standards PR before PR 3. |
| Q8 | Add an **ECP line** to the Monthly pack (a default for new files and a suggestion in the setup)? | Yes, "ECP" with the ECP stream (all exports); existing files get the suggestion, not an automatic line. |
| Q9 | Tool Validations completion date (SE-20; LIM-72 / LIM-77 accepted earlier): keep **Changed Date** as the default? | Require a set-once date field before dates are taken from Azure DevOps ("no date" until chosen) — otherwise keep the LIM as accepted. |

## 9. Product owner answers (2026-11-30, verbatim)

- **Q1:** "No , Epics can't become one here.. ECP is nothing but a Capability again. For Pulse Check all the projects and hours put in 5/6 Epics should be considered. In capabilities, or for capabilities we have not finalized on any Windchill exports yet."
- **Q6:** "Keep , but add provision to either allow or Disable bulk creation.. now it's only for 3EPICS.. make it uniform and put it along side Feature Set-up"
- **Q8:** "No , ECP is nothing but Capabilities."
- **Q2:** "Today, it's only Supported everywhere. We need to finalize how to confirm if it's completed."

Consequences (to confirm): ECP = Capabilities, counted in Pulse Check from the projects and hours under the 5–6 Capabilities Epics, not from Windchill exports; no separate ECP pack line; bulk creation on/off per stream, for every stream, next to Feature setup; Windchill releases Supported only until a Completed rule is decided.

### Follow-up answers (2026-11-30)
- Capabilities count: **Feature closed** — a Feature under the 5–6 Capabilities Epics closed in the month counts as Completed; open Features with hours count as Supported.
- ECP page: **Rename to "Capabilities", keep exports** — Windchill exports stay as an optional, not-counted source on the page.
- Windchill (S&S IT): **fix the Year chart and Q/Y table to Supported only** (SE-03); "how to confirm Completed" goes to KNOWN-ISSUES as open.
- Q3: pack YTD / YoY count **releases once a year** (SE-33).
- Q4: **Yes** — long-running Features from Epics for every stream with Epics (Capabilities, S&S IT included).
- Q5: **Retire** DP Pedestal / DHFI data sets.
- Q7: **Yes**, one Epic-picker rule in UI-STANDARDS, its own PR before the setup screens.
- Q9: **Choose a field** — set once in the stream setup; "no date" until chosen.

## 10. Hierarchy requested by the product owner (2026-11-30, verbatim)

"I want to follow this Hireachy - There are multiple Teams - Like Digital Innovation Platforms , Innovation Engineering , QMS , CAPA , AI Initiatives , General / Misc .. So these are tagged to Specific Users - whom today I am calling as Product Owner. These Epics should be linked to the Products , additionally there can be 2 product owners from the same team. Then those features have source of Truth for releases and Documents ( like Windchill, Azure (0025 , On-prem TFS ), other tools as well ) Then these source of gets used for Completed , Supported releases / Counts for Pulse check and all data set."

Draft reading: Team → Product Owner(s) → Product → Epics → Features → source of truth (Windchill / Azure DevOps cloud / on-prem TFS / other) → Completed / Supported counts everywhere. PR 1 build paused until the questions below are answered.
Answers: Teams = today's Groups (rename Groups → Teams); Product = Epic (no extra level); source of truth chosen per Feature (the Epic gives the default); a Team can have any number of Product Owners.
Further answers: Pulse Check lines **by Team** (drill down to Epics); a Feature points to its releases by a **key on the Feature** (Windchill project number, Azure DevOps 0025 / TFS work item or query, or a tool's ID), set in the app; stored in the **app's shared setup in Git** (no Azure DevOps field); "other tools": **upload an export when there is one, otherwise entered counts**.
