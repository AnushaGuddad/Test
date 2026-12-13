# Teams → Epics → Features → sources — design

- **Date:** 30 Nov 2026 · **Code read:** `/home/user/test` at `e67c95d Release v14.21.1` · **Design only** — no code,
  document or setting was changed.
- **Inputs:** `stream-setup-design.md` §1–8 (option C, "one record per stream") **as overridden by its §9 and §10**
  (the product owner's answers of 30 Nov 2026), and the independent review
  `docs/reviews/2026-11-29-streams-epics-independent-review.md` (SE-01…SE-108, §3 as-built mapping, §4 register).
- **What changes against option C:** the "stream" is no longer the thing people set up and read figures by. People set
  up **Teams, Epics and Features**; a stream becomes a **source** — the place releases come from, with its reading rule
  — and figures are grouped **by Team**. Option C's good parts stay: one shared file instead of seven places, ids instead
  of names, explicit links instead of "named like the stream", one count function, migration done in memory first and
  committed once.
- All examples are synthetic (Epic #1001, Feature #2001, project "P-1234", `po.one@example.com`).

---

## 1. The model

### 1.1 Entities

| Entity | What it is | Key fields | Stored in |
|---|---|---|---|
| **Team** | Today's PI Review "Group", renamed. Ordered; **General / Misc** built in, always last, holds every Epic of no Team. | `id`, `name`, `short`, `productOwners[]` (any number), `epicIds[]` (an Epic in one Team only) | **new** `teams.json` |
| **Product Owner** | A person (work email + display name) tagged to a Team. | `email`, `name` | in its Team (`teams.json`) |
| **Epic** (= Product) | A cloud Time Writing (QMS-0025) Epic. Belongs to one Team. | `productOwners[]` (emails, each one of its Team's POs), `defaultSource` (a source id), `bulkCreation` on/off | Epic → Team in `teams.json`; POs in `epic-setup.json`; default source in `sources.json`; bulk switch in `feature-setup.json` |
| **Feature** | A QMS-0025 Feature under the Epic. | `source` (inherits the Epic's when unset), `key` (what it points to in that source) | **new** `feature-links.json` |
| **Source** | Where releases / documents come from **and how they are read** — what a "stream" is today. Types: `azure-onprem` (read only), `azure-cloud`, `windchill`, `feature-state`, `upload`, `entered`. | `id`, `name`, `type`, connection / exports, `rule`, `namingPatterns`, `enteredCounts`, `linking` | **new** `sources.json` |
| **Release** | One counted thing a source yields (a DP release, a CP container, an ECP-style project, a tool, a closed Feature). Not stored — computed from the fetched / imported data. | `sourceId`, `releaseKey`, `label`, `month`, `completed`, `supported` | — (computed) |

A release is **attributed** to the Features whose key matches it, hence to their Epics and Teams. A release no Feature
claims stays countable under **"Not linked to a Feature"** of its source, so totals never depend on the linking.

### 1.2 Files in the Git data repository

| File | Status | Change |
|---|---|---|
| `teams.json` | **new** | Teams, their POs and Epics, General / Misc. Replaces `pi-review-form.json` `meeting.teams` / `meeting.general` (read there while `teams.json` is absent; frozen after). |
| `sources.json` | **new** | Sources (the former streams, built-in and custom), match threshold / approval field, Epic default sources. Replaces `planning-data.json` `releaseSourceSettings.*`, `custom-streams.json`, the "named like the stream" lookup over `azure-views.json` and Windchill exports, `pi-review-form.json` `meeting.streams`. |
| `feature-links.json` | **new** | One entry per linked Feature (source + key) and per-Feature entered counts. Separate from `sources.json` because Create Features and Product Owners write it often; merged per Feature id on a conflict. |
| `epic-setup.json` | reused | `productOwner` → `productOwners[]` (≤ 5); the first is still written as `productOwner` for older builds. |
| `feature-setup.json` | reused | per Epic `bulkCreation: true | false` (shared file only; ignored in personal `feature-setup/<email>.json`). Replaces the per-stream shared bulk Epics. |
| `monthly-pack-setup.json` | reused | lines get `teamIds[]` / `sourceIds[]` beside `epicIds[]`; `streams[]` (names) still written for older builds; `capabilities.epicIds` kept and written, but read from the Capabilities source's Epics. |
| `pi-review-form.json` | reused | meeting layout only; Teams and release sources move out (old keys frozen, preserved). |
| `azure-views.json`, `azure-data/<id>.json`, `windchill-data/<id>.json`, `tool-validations.json` | unchanged | linked **by id** from `sources.json`. Generic uploads reuse the Windchill snapshot format under `uploads/<id>.json`. |
| `planning-data.json`, `custom-streams.json` | legacy | read only by the migration; legacy keys preserved verbatim on every write (and unknown keys, SE-91). |

PATs stay in browser / desktop storage only; nothing above holds a token (constraint).

### 1.3 JSON shape sketch

```jsonc
// teams.json
{ "schema": 1, "kind": "teams",
  "teams": [
    { "id": "t-dip", "name": "Digital Innovation Platforms", "short": "DIP",
      "productOwners": [{ "email": "po.one@example.com", "name": "PO One" }, { "email": "po.two@example.com", "name": "PO Two" }],
      "epicIds": [1001, 1002] },
    { "id": "t-qms", "name": "QMS", "short": "", "productOwners": [], "epicIds": [1010] }
  ],
  "general": { "name": "General / Misc", "productOwners": [], "epicIds": [] },   // always last; also every Epic in no Team
  "migration": { "at": "…", "from": [{ "file": "pi-review-form.json", "sha": "…" }], "leftovers": [] } }

// epic-setup.json (existing; only the owner field changes)
{ "epics": [{ "epicId": 1001, "epicTitle": "…", "fields": [], "productOwners": [{ "email": "po.one@example.com", "name": "PO One" }],
              "productOwner": { "email": "po.one@example.com", "name": "PO One" } }] }   // first PO, for older builds

// sources.json
{ "schema": 1, "kind": "sources",
  "defaults": { "matchThreshold": 80, "approvalDateField": "…" },
  "sources": [
    { "id": "dp", "name": "DP", "builtIn": true, "type": "azure-onprem", "rule": "dp",
      "azure": { "releases": "<connection id>" }, "namingPatterns": [], "linking": "match",
      "enteredCounts": { "2026-01": { "completed": 5, "supported": 7 } } },
    { "id": "cp", "name": "CP", "builtIn": true, "type": "azure-onprem", "rule": "cp", "azure": { "releases": "<id>", "names": ["<id>"] }, "linking": "match" },
    { "id": "tool-validations", "name": "Tool Validations", "builtIn": true, "type": "azure-onprem", "rule": "tool",
      "azure": { "releases": "<id>", "documents": "<id>" }, "completionField": null },        // null = "no date" until chosen
    { "id": "ss-it", "name": "S&S IT", "builtIn": true, "type": "windchill", "rule": "path",
      "exports": [{ "viewId": "<export id>", "dateColumn": "auto", "dateOrder": "auto", "readFrom": "auto" }] },
    { "id": "capabilities", "name": "Capabilities", "builtIn": true, "type": "feature-state", "aliases": ["ECP", "QRE"],
      "exports": [{ "viewId": "<export id>", "counted": false }] },                           // Windchill kept, not counted
    { "id": "c-labeling", "name": "Labeling", "builtIn": false, "type": "azure-onprem", "rule": "title", "azure": { "releases": "<id>" } },
    { "id": "u-tool-x", "name": "Tool X", "builtIn": false, "type": "upload",
      "upload": { "viewId": "<upload id>", "keyColumn": "ID", "dateColumn": "Released", "completedWhen": { "column": "Status", "values": ["Released"] } } }
  ],
  "epicDefaults": { "1001": "dp", "1002": "capabilities", "1010": "c-labeling" },
  "migration": { … } }

// feature-links.json
{ "schema": 1, "kind": "feature-links",
  "features": {
    "2001": { "epicId": 1001, "source": "dp", "key": { "kind": "release-name", "values": ["Product A | 2.1"] }, "by": "po.one@example.com", "at": "…" },
    "2002": { "epicId": 1001, "source": "ss-it", "key": { "kind": "windchill-project", "values": ["P-1234"] } },
    "2003": { "epicId": 1010, "source": "tfs-x", "key": { "kind": "work-item", "values": ["43210"] } },
    "2004": { "epicId": 1002, "key": { "kind": "self" } },                        // Capabilities: the Feature is the release
    "2005": { "epicId": 1010, "source": "entered", "entered": { "2026-10": { "completed": 1, "supported": 2 } } }
  } }
```

**Key kinds** (one per Feature, several values allowed): `release-name` (a release of the source by name — today's
match made explicit), `windchill-project` (project number), `windchill-path` (a Location folder), `work-item` (an
Azure DevOps / TFS work item id: the Release item or a container and its children), `query` (a shared connection id —
the Feature's own query), `tool-id` (an ID column value in an upload), `self` (the Feature itself), none (`entered`).

**Linking per source** — `linking: "match" | "keys"`: `match` = today's behaviour (fuzzy / exact name match over the
Epics whose default is this source, or the whole board) and keys add to it; `keys` = only explicit keys. Every source
starts in `match` at the migration, so attribution equals today's matches until a Tool Owner switches a source.

**Rights** (no one gains or loses one in the move): Teams, their POs and Epics — `pireview.setup` (today's Groups
right); Epic POs — `setup.epic`; sources — `streams.manage` (also the threshold, SE-52); Epic default source and bulk
switch — `streams.options`; entered counts — `release.counts`; Feature keys — see Q2. Every write function checks the
right itself (SE-94).

**One accessor**: `src/hierarchy.ts` (pure: parse, serialise, migrate, `teamOf(epicId)`, `epicOf(featureId)`,
`sourceOf(featureId)`, `ownersOf(epicId)`) and `src/useHierarchy.ts` (React, `useSyncExternalStore`, SE-95). Records are
`Map`s keyed by id; prototype names refused (SE-09).

---

## 2. Migration — today's streams onto Team / Epic / Feature / source

### 2.1 What a "stream" becomes

A stream becomes a **source**: its system, connection or exports, reading rule, naming patterns and entered counts.
Its **Epic set** becomes the **default source of those Epics**; its **bulk Epic** becomes that Epic's **bulk creation
switch**; its **Pulse line** becomes the source's share of each Team's line (and a "By source" view for checking data).
Its **Release page stays**, one per source, named after the source, with three new columns — Feature, Epic, Team —
and a Team filter; ECP's page is renamed **Capabilities**.

### 2.2 Per stream

| Today | Becomes source | Type / rule | Epics (default source = this) | Feature keys at migration | Bulk creation | Figures |
|---|---|---|---|---|---|---|
| DP | `dp` | `azure-onprem`, rule `dp` | `featureEpics.DP` | today's matches → `release-name` | DP bulk Epic → `bulkCreation: true` on it | unchanged |
| CP | `cp` | `azure-onprem`, rule `cp` (tree + names) | `featureEpics.CP` | matches → `release-name` | none (switch available, off) | unchanged |
| IOCC | `iocc` | `azure-onprem`, rule `iocc` | `featureEpics.IOCC` | matches → `release-name` | IOCC bulk Epic → on | unchanged |
| Content | `content` | `azure-onprem`, rule `title` | `featureEpics.Content` | matches → `release-name` | Content bulk Epic → on | unchanged |
| Tool Validations | `tool-validations` | `azure-onprem`, rule `tool`, documents query, master list | none (Epics may now be given) | none (tools are not Features) | — | unchanged until the field is chosen (§3.2) |
| S&S IT | `ss-it` | `windchill`, rule `path`, its export linked by id | none → "Not set" | Windchill matches → `windchill-path` | — | **Completed → Supported only** in PR 2 (SE-03) |
| ECP | `capabilities` (alias ECP, QRE) | `feature-state`; ECP exports linked with `counted: false` | `monthly-pack-setup.json` `capabilities.epicIds` | `self` for every Feature under them | — | **changes in PR 7** (Feature closed / hours) |
| Custom stream (rule X) | `c-<slug>` | as rule X; connection or export linked by id | its own `epics` | matches → keys of its rule | off; **no borrowing of IOCC's / Content's Epic** (SE-02) | unchanged |
| QMS-0025 (Time Writing) | not a source; the board every Feature lives on | — | — | — | — | — |
| DP data sets Pedestal / DHFI | **retired** (§9) | — | — | — | — | none (read by nothing, SE-45) |

### 2.3 Every setting → its new place

| Today (review §4) | Goes to | Rule |
|---|---|---|
| PI Groups `meeting.teams` (name, short, Epics) | `teams.json` `teams[]` | id `t-<slug>`; order kept; POs empty |
| General / Misc `meeting.general` | `teams.json` `general` | as is |
| Product Owner per Epic (`epic-setup.json`) | `productOwners[0]` of the Epic **and** added to the Epic's Team's POs | an Epic in no Team → its PO goes to General / Misc |
| `featureEpics.<stream>` | `epicDefaults` | an Epic in one set → that source; in several → the first in built-in order, the others reported (its Features keep their own keys, so nothing moves) |
| Custom stream (`custom-streams.json`) | custom source | name, rule, fuzzy, aliases; refused entries → leftovers |
| Shared bulk Epics (DP, IOCC, Content) | `feature-setup.json` `bulkCreation: true` on that Epic | DP dates kept on the `dp` source |
| My bulk creation Epics (browser) | stays personal: **the person's own Create Features only**, offered only among Epics with bulk creation on | never classification or figures (SE-22) |
| Release Classification Epic (implicit) | the Feature's own Epic's Setup per Epic | no more "bulk Epic, else first mapped" (SE-22) |
| Shared naming patterns | `sources[].namingPatterns` | by name → id; unknown → leftover |
| My naming patterns | stay personal, own Release page only | never shared figures (SE-06) |
| Entered counts `countOverrides` | `sources[].enteredCounts` | per month, as is |
| Tool Validations documents query / completion field | `tool-validations` source `azure.documents` / `completionField` | a field never chosen → `null` ("no date") |
| Threshold, approval date field | `sources.json` `defaults` | as is |
| Connection of a stream (by name) | `sources[].azure.*` by **connection id** | today's winner exactly; shared connections only; other candidates reported |
| Windchill export of a stream (by name / logic) | `sources[].exports[]` by **export id** | today's owner; unowned exports listed "not linked" (SE-30) |
| Windchill Read from / date column / date order | `exports[]` fields | `auto` = today's result |
| Pack lines `streams` (names) | `sourceIds` beside `streams` | "ECP" → `capabilities` (see §3.3) |
| Pack `capabilities.epicIds` | `epicDefaults[epic] = "capabilities"` | kept in the pack file too |
| PI meeting `meeting.streams` | no longer needed: the meeting reads every Team | frozen, preserved |
| Pulse "Streams not counted" (personal views) | `excludedSources` by id beside `excluded` | ECP excludes Capabilities (SE-26) |
| Fuzzy matches computed today | `feature-links.json` keys (`release-name`, `windchill-path`) | written by the **Link Features assistant** (§2.4), not at load |

### 2.4 How it runs (lossless)

1. **Derive in memory** — `migrateHierarchy(files) → { teams, sources, report }` from the shared files only;
   deterministic, so every browser gets the same result before anything is written. All consumers read the derived
   setup at once; figures are the same as the previous build.
2. **Commit once, create-only** — the first session with the rights and writable Git writes `teams.json` and
   `sources.json` (fails if they exist, then reads them), with `migration` (source files and shas, leftovers). The
   report shows in Admin until dismissed; results through Background jobs.
3. **Feature keys later, per source** — `feature-links.json` starts empty; every source is in `linking: "match"`, so
   Team attribution = today's matches. The **Link Features** assistant (per source, needs the fetched data) lists each
   matched release → Feature, the Tool Owner or PO confirms, keys are written; then the source may be switched to
   `keys`. Create Features writes the key of every Feature it creates.
4. **Old builds** ignore the new files and keep reading the frozen legacy keys (setup as at the migration); the new
   build never writes them but preserves them. Admin → Overview flags a legacy key changed after the migration with
   **Take over the change…** (new LIM row). Rollback = redeploy the previous build; changes made since must be
   re-entered (listed in the new files' Git history).

---

## 3. Counting — one function for every view

### 3.1 The function

```ts
// src/releaseFacts.ts (pure)
releaseFacts(setup, data, months): ReleaseFact[]           // every release of every source in the months
interface ReleaseFact { sourceId; releaseKey; label; month; completed: boolean; supported: boolean;
                        featureIds: number[]; entered?: true }  // featureIds empty = "Not linked to a Feature"
countReleases(facts, { months, groupBy: 'team' | 'epic' | 'feature' | 'source', include?: Filter }): CountRow[]
interface CountRow { group; completed: number | null; supported: number | null;
                     byMonth: { month; completed; supported; from: 'data' | 'entered' | 'none' }[];
                     releases: ReleaseFact[]; why: string }  // why = the ⓘ "what was counted" sentence
```

- **Unique releases over a period**: a release counts once per group and once in the total, whatever number of months
  it touches (SE-04, SE-33). A release linked to Features of two Teams counts for each Team and **once** in the total
  (the table says "shared with <Team>").
- **Entered counts per month** (SE-07): a source's entered count is used for a month in which the source has **no data
  for that month** (not set up, not fetched, or before the earliest item returned); a Feature's entered counts
  (`entered` source) are always its data. `from` says which, and every view shows "entered".
- **Personal settings never reach a fact** (SE-06, SE-22): shared naming patterns, shared keys only.
- **Consumers only filter and format.** The seven counters (`releaseComparison`, `periodStreams`, `monthCounts`,
  `releaseRows`, `packStreamsOf`, `streamCounts`, the counting part of `meetingReleaseInputs`) are replaced (SE-18).

### 3.2 Rules per source type

| Source type / rule | Completed in the month | Supported in the month | Release key |
|---|---|---|---|
| `azure-onprem` rule `dp` | DDT Done in the month | any DDT / DRfH / DRPC / DRPE Done | release name + number |
| rule `cp` | main Release Notes QA/QE-signed | any QA/QE signature under the container | container |
| rule `iocc` | Release Notes or V&R signed | also a signed Release Plan | area + title |
| rule `title` (Content) | a document approved (else changed) | none (`null`, shown "—") | title / naming pattern |
| rule `tool` (Tool Validations) | master-list Current Month Status, one and two queries alike (SE-23); completion date = the chosen field, **"no date" until chosen** (SE-20) | Supported validations | tool |
| `azure-cloud` (a cloud project's work items) | the keyed work item closed in the month | the keyed work item or a child changed / with hours in the month | work item id |
| `windchill` | **none** — "how to confirm Completed" open (KNOWN-ISSUES) | a document dated in the month by the export's date column | release path or project number |
| `feature-state` (Capabilities) | the Feature closed in the month (one closed-state list, SE-42) | open Features with hours in the month (see Q1) | Feature id |
| `upload` (other tool) | rows whose status column is in `completedWhen` in the month; none when not mapped | rows dated in the month | the key column |
| `entered` | the entered number | the entered number | Feature + month |

"Closed" uses one state list (Closed / Resolved / Completed / Done) everywhere (SE-42).

### 3.3 How each view reads it

| View | Call | Change |
|---|---|---|
| Pulse Check (Month, Last month, Quarter / Half-year / Year, Year chart) | `groupBy: 'team'`, drill Team → Epic → Feature → releases; **Group by: Team (default) / Source** for checking data; "Not linked to a Feature" row per source; "Sources not counted" filter by id | lines by Team (General / Misc last) |
| My dashboard ("Releases per …", "Completed per … per month") | same call; sources by Team and by source | Windchill rows appear (SE-05) |
| Team overview Delivery tile | `countReleases` over the period, total | unique, Windchill in (SE-24) |
| Monthly pack | each line = its Teams, Epics or sources → one `countReleases`; YTD / YoY = unique over the year; figure named "Delivered" (SE-93); **Capabilities bullet** = the Capabilities source's Features with hours; no ECP line | migrated lines keep their sources, so figures move only by the fixes |
| PI Review Meeting | Team sections = `teams.json`; releases and **long-running Features from Epics for every Team / Epic** (Capabilities, S&S IT included) | no "release-based streams" setting |
| Release page (per source) | `countReleases(groupBy: 'source')` for its tiles; table rows from the same facts | tiles = Pulse Check by construction |

One table-driven test per source type asserts the same month figure on every view, plus an E2E across Pulse Check, My
dashboard and the pack (SE-15, SE-67, SE-68).

---

## 4. Review findings

| Fixed by this design | Findings |
|---|---|
| Counting (one function) | SE-03 (Windchill Supported only), SE-04, SE-05, SE-07, SE-15, SE-18, SE-23, SE-24, SE-33, SE-42, SE-47, SE-67, SE-68, SE-83 (entered counts for every source), SE-93 |
| Ids and explicit links | SE-01 (no ECP line needed; Capabilities is a source), SE-08, SE-09, SE-12 (one matcher per table from the source's Epics), SE-13 (titles from the source name), SE-25, SE-26, SE-38 (snapshots no longer create connections), SE-53, SE-54, SE-70, SE-79, SE-81 |
| Shared vs personal | SE-02, SE-06, SE-10 (setup leaves `planning-data.json`), SE-22, SE-48 (snapshots record the setup shas), SE-91, SE-94, SE-95, SE-97 |
| One place to set up | SE-11, SE-14 (no implicit "no Epics": an Epic has a source or "Not set"), SE-16, SE-17, SE-19 (source types are the descriptor), SE-27 (meeting reads every Team), SE-44 (Capabilities Epics stored once), SE-51 / SE-57 (Epic-picker rule, own PR), SE-52, SE-56 ("Stream" → "Team" / "Epic" / "Source"), SE-88 |
| Windchill reading | SE-21, SE-28, SE-29, SE-30 |
| Clean-up | SE-20 (field chosen once), SE-34, SE-37, SE-39, SE-40, SE-45, SE-46, SE-55, SE-82, SE-90, SE-100, SE-101, SE-102, SE-105 |

**Stay open** (outside this change; the lead records them in KNOWN-ISSUES / the backlog): Windchill "how to confirm
Completed" (new OI), SE-31, SE-32 (IOCC Release Plan — needs the on-prem Type value checked), SE-35, SE-36 (audit actor
beyond the new files), SE-41, SE-43, SE-49, SE-50, SE-58…SE-66, SE-71…SE-78, SE-80, SE-84…SE-87, SE-89, SE-92, SE-96,
SE-98, SE-99, SE-103, SE-104, SE-106, SE-107, SE-108.

---

## 5. PR split

Each PR merges and releases on its own, with its requirement rows, TEST-PLAN cases, change note, DFMEA / security rows
and the CLAUDE.md checks. **Figures change only in PRs 2, 7 and 8**, and their release notes list every figure that
moves. Sizes: S ≤ 400 lines, M ≤ 1,500, L ≤ 3,500, XL > 3,500 (code + tests, docs excluded).

| # | PR | Bump | Figures | Size | Content |
|---|---|---|---|---|---|
| 0 | UI-STANDARDS: one Epic picker | patch | — | S | `MultiSelect` "#id title" for several Epics, searchable select for one; skill updated (SE-51, SE-57) |
| 1 | Safety fixes before the model | patch | — (SE-06 changes only a person's own view) | M | SE-08, SE-09, SE-10, SE-11, SE-13, SE-06, SE-94; no file format change |
| 2 | One count function (by source) | minor | **yes** | L | `releaseFacts` / `countReleases` with today's streams as sources; all views switched, lines still by stream; SE-03 (Windchill Supported only), SE-04, SE-05, SE-07, SE-18, SE-23, SE-24, SE-33, SE-42, SE-93, SE-15 tests |
| 3 | **Teams** | **major** | — | M | `teams.json`, migration from the PI Groups, Groups → Teams rename (PO & Team mapping → Teams), any number of POs per Team, `productOwners[]` per Epic (from its Team), PO filter and "who may post" on the list |
| 4 | **Sources** (streams → sources) | **major** | — | XL | `sources.json`, migration (§2.3), ids for connections / exports, `epicDefaults`, Admin → Streams becomes **Sources** (table + drawer), Release pages keyed by source id, pack lines `sourceIds`, Pulse filter by id; custom streams → custom sources; SE-01, SE-02, SE-12, SE-14, SE-16, SE-17, SE-19, SE-21, SE-22, SE-25…SE-30, SE-38, SE-52…SE-54 |
| 5 | Bulk creation per Epic | minor | — | M | `bulkCreation` switch next to Feature setup for every Epic; one bulk pop-up chooser by the Epic's source rule; My bulk creation Epics limited to own Create Features among switched-on Epics |
| 6 | Feature links | minor | — (totals); Team attribution as today | L | `feature-links.json`, key kinds, Feature source / key column in Setup per Epic → Features, Link Features assistant per source, Create Features writes keys, `linking` switch per source |
| 7 | Pulse Check by Team + Capabilities | minor | **yes** | L | Team lines with drill-down on Pulse Check, My dashboard, Team overview, pack (Team lines optional), PI Meeting Team sections and long-running Features for every Team / Epic; ECP page → **Capabilities**, counted from Feature state, Windchill exports kept, not counted |
| 8 | Other tools | minor | **yes** (new sources only) | M | `upload` source (column mapping, `uploads/<id>.json`, reuses the Windchill import) and per-Feature entered counts |
| 9 | Clean-up | minor | Tool Validations dates ("no date" until chosen) | M | SE-20 completion field, retire Pedestal / DHFI (SE-45), SE-34, SE-37, SE-39, SE-40, SE-55, SE-82, SE-90, SE-100…SE-102, SE-105; KNOWN-ISSUES rows for §4 "stay open" |

Order: 0 and 1 any time; 2 before 7; 3 before 4; 4 before 5, 6, 8; 6 before 7. PRs 3 and 4 are major because they
change the shared setup files and the place people set things up; old builds keep working on frozen legacy keys.

Requirements: new UR ("set up and read figures by Team, Epic and Feature") and SR refined by new areas **TEAM** (PR 3)
and **SRC** (PRs 4–8); option C's planned SSU area is not created. Changed areas: PIR (groups), EPS (owners), QV, PCK,
MYD, STR (retired → SRC), CON, TVL, DPF, SET.

---

## 6. Open questions that still block a PR

| # | Blocks | Question | Recommended answer |
|---|---|---|---|
| Q1 | PR 7 | Capabilities **Supported**: only *open* Features with hours, or *every* Feature with hours in the month (closed ones too)? Every other source counts a Completed release as Supported as well. | Every Feature with hours in the month, so Supported ⊇ Completed as for DP, CP and IOCC; the ⓘ says so. |
| Q2 | PR 6 | Who may set or change a **Feature's source and key**? | The Product Owners of its Epic and holders of `streams.manage`; Create Features sets it for its own Features. |
| Q3 | PR 7 | A release **no Feature claims**: show it on Pulse Check, and where? | Yes — one "Not linked to a Feature" row after the Teams (drill-down by source), counted in the total, so totals equal the per-source figures; the row links to the Link Features assistant. |

Everything else was answered in §9 / §10 of the earlier notes or is a design choice stated above.

## Product-owner answers (30 Nov 2026)
- Q1 Capabilities Supported: **every Feature with hours in the month** (closed ones included).
- Q2 Who sets a Feature's source / key: "We have owners at multiple level - Group Owners , Product owners.. Both can edit." → Teams (Groups) also have **Group Owners**; Group Owners of the Team and Product Owners of the Epic may edit.
- Q3 Unlinked releases: not understood — re-asked with an example.
- Deck: Feature slides **always per Assigned To**, with or without groups (follow-up PR after #18).
- Q3 (re-asked): "Source of truth for DP is going to be TFS on prem data. If there is no Feature or time writing, it is still counted for completed and supported count but when It comes to hours - Group it under - Hours not available." → releases no Feature claims **count** in Completed / Supported (totals unchanged); their hours show under **"Hours not available"**. DP's source of truth = on-prem TFS.
- Group Owner: **one or more per Team**, next to its Product Owners; Group Owners may edit everything in their Team (incl. Feature sources / keys), Product Owners their own Epics.
