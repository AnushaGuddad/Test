# Release notes

Version history of the I&D Quality Demand Planning app, newest first. Every merged change gets a version and its entry here (CI-09; [CONFIGURATION-MANAGEMENT.md](CONFIGURATION-MANAGEMENT.md) §4). Since v7.43.0 the pull request adds a change note in [`docs/changes/`](changes/README.md) instead, and after the merge CI writes the version into `package.json` and the entry (with the PR number) at the top of this file in a release commit (CI-11): **major** for a change that breaks existing data, shared setup files or the way users work; **minor** for a new or changed feature; **patch** for a fix, a dependency update or documentation only. `pnpm test` fails when the newest version here is not the version in `package.json`. CI tags each version `vX.Y.Z` on its merge commit and publishes its GitHub release with the installers and this entry (CI-10); the build number of a version is the CI build of that merge (shown in the app under Force Update, and in `latest.json`). Open bugs and accepted limitations of every version are in [KNOWN-ISSUES.md](KNOWN-ISSUES.md); the third-party components of every version are in [SWBOM.md](SWBOM.md).

## v23.3.0 — 2026-12-26

**Changed**
- **Data of your own views** — the on-premises data of your own Other views is now saved in your own folder in Git, no longer in the shared one. Data saved before moves by itself at your next start. The data of the streams stays shared with everyone (CON-262).

CON-263, OI-56; DF-1778, SM-892; TC-CON-169.

PR #375 by ponkritz.

## v23.2.0 — 2026-12-26

- **Lead cards on Home** — Home shows one large, two medium and four small cards instead of five (NAV-106).
- **Your pinned pages on Home** — the pages you pinned get a card, after the large card of your role (NAV-108).
- **Customize Home** — choose your own cards and their order (NAV-112).
- **Home cards per role** — a Tool Owner or Admin chooses the cards of each role in Admin → Pages & reports → Home & pins per role (NAV-109).
- **Pins per role** — and the pages pinned in the menu, until a person changes their own menu (NAV-110).
- **PI Review on Home when it is near** — PI Review and My PI Review have a card only in the days of the PI review reminder; a pinned page always has one (NAV-111).
- **Saved settings as a list** — the Admin pages show saved settings one under the other instead of side by side (UI-90).

PR #374 by ponkritz.

## v23.1.1 — 2026-12-26

- **My PI Review without absence Features** — a Feature under the absence Epic is no longer listed on My PI Review, counted in the PI review reminder or offered to move after the meeting (PIR-17, KB-296).

PR #373 by ponkritz.

## v23.1.0 — 2026-12-26

- **Lead cards on Home** — Home now starts with up to five cards of the pages that matter most for your access role, the first one large. With several roles, the first card of each role comes first. Every other page is in quiet groups under them (NAV-106, NAV-42).
- **Live figures on the cards** — a card shows the figure of its page from the loaded data, for example your hours booked this month or the people overloaded. Without loaded data it shows none (NAV-107).

PR #372 by ponkritz.

## v23.0.1 — 2026-12-26

- **Mind map** — a new document with a mind map: every page, Admin page, data source and shared function, with what it is connected to, where it is set up, its code and its requirement areas, and every file in Git storage (DOC-33).

PR #371 by ponkritz.

## v23.0.0 — 2026-12-26

**Release Details no longer shows or uses a QE** (product owner, 26 Dec 2026: "remove the whole concept of QE and Possible QE from every where in release details"):

- **No QE of a release** (EPS-12): the Digital Platform table has no QE and Possible QEs columns, and Setup per Epic has no QE page. The QE page kept in the shared Feature setup is dropped the next time someone saves that setup.
- **Assign all the Features to** (DPF-06): Create Features on Digital Platform and Interoperability works as on Content / Model Releases. Choose one person for all, and change a row if needed. A release is no longer skipped because it has no QE.
- **Create Feature on one Digital Platform release** (DPF-17): Assigned to starts with you.
- **Resource Mapping stays** (NAV-55, QFC-19): the page and its Home tile are kept, and Formula columns can still look up values in it.

PR #370 by ponkritz.

## v22.43.9 — 2026-12-26

**Documents: Clinical Platform reporting described as it works today:**

- The CP release reporting document now says how the app counts Clinical Platform releases today (QV-41 to QV-45, QV-49, QV-72, QV-81, QV-84, QV-85). It was the original build instruction. Its real names and figures are removed.
- The question whether the Supported summary adds the counts an Admin entered (OI-51) is closed: counts can no longer be entered (SET-70). The counts in the app do not change.

PR #369 by ponkritz.

## v22.43.8 — 2026-12-26

**Four open bugs fixed:**

- **Close Feature** and **Close User Story** now also list open Tasks below a closed or removed User Story, so nothing stays open below a closed Feature (KB-407, BKL-39).
- A Time Writing story that someone claimed a moment before is no longer taken from them. The app says who has it (KB-408, BKL-35).
- The upload buttons of a Windchill page work with the keyboard (KB-230).
- Without a Windchill host, the messages now say to import an export file. They named a page that does not exist (KB-53).

PR #368 by ponkritz.

## v22.43.7 — 2026-12-26

**Shorter texts in the whole app** (UI-89):

- The help (ⓘ), notes and messages say what something is and what to do, in short sentences. File names, requirement IDs and repeated explanations are gone. No function and no count changed.
- A help text now has at most 60 words per paragraph or list item. A test checks it.
- Fixed: four help texts of the Team Capacity Dashboard showed program code instead of the threshold (KB-410).
- Corrected: the help of Holidays and common activities now says that common activities count as utilized hours by default. They do not lower the capacity.

PR #367 by ponkritz.

## v22.43.6 — 2026-12-26

**Changed**
- **Handover** — the document now starts with the app in short, the main changes of every version and everything that is pending, with the decisions the product owner still has to take (DOC-32).

TC-DOC-17.

PR #366 by ponkritz.

## v22.43.5 — 2026-12-26

**Changed**
- **Working rules for coding agents** — `CLAUDE.md` is shorter and no longer contradicts itself; `AGENTS.md` (Codex) and the agent files now give the same rules: browser tests of what changed (CI-24), row counts written by CI (CI-11), the approved updater exception (MOV-05, MOV-06). The Ask the app rules moved to a skill, `ask-app-coverage`.
- Seven agent and skill files have a valid header again.

PR #365 by ponkritz.

## v22.43.4 — 2026-12-26

**Dependencies**

- Vite 8.4.5 → 8.4.6, with Rolldown 1.5.1 → 1.6.0 and @oxc-project/types 0.163.0 → 0.164.0 (build tools only).
- `pnpm audit`: no known vulnerabilities before and after.

PR #364 by ponkritz.

## v22.43.3 — 2026-12-25

**Documents corrected for the handover.**

- The Technical design, the Azure DevOps setup, the Project plan and the Handover name the pages and settings as they are today. The Azure DevOps setup describes connecting and creating Features as the app does it now.
- Links between the documents work, and removed test files are no longer named. A test keeps it so (DOC-31).
- Every finding of the imported Code Review Backlog has its outcome. Three are open bugs (KB-407, KB-408, KB-409) and one needs a decision (OI-56).

PR #363 by ponkritz.

## v22.43.2 — 2026-12-25

**Tests**
- **TC-NAV-48 no longer depends on timing**: it waits for Team Capacity and scrolls and measures in one step (KB-406). The app is unchanged.

PR #362 by ponkritz.

## v22.43.1 — 2026-12-25

**Documentation**
- **Fixed issues have their own document**: Known issues lists only what is open or accepted; the 290 fixed and closed entries are in Fixed issues, word for word, on the Documentation page (DOC-30). Five closed entries that still stood under Open moved with them (KB-394, OI-22, OI-52, OI-54, OI-55).
- The project plan no longer repeats the deferred items that are open issues; the verification plan says that CI writes the traceability matrix.

PR #361 by ponkritz.

## v22.43.0 — 2026-12-24

- **Everything of Team overview is on Team Capacity now, and the page Team overview is gone** (CAP-87, CAP-121): Team Capacity opens on the new first tab **Overview** (six headline tiles, the demand chart, Customize), then Team members, Workload, Streams, Plan quality, **Utilization** (with Lock figures and the Admin's Profile picker), Old Calculation and Definitions. Your period, filters and sections are kept. Old links open Team Capacity; if you had pinned Team overview, pin Team Capacity.
- **Publish several tabs of Team Capacity in one file** (PUB-16): all tabs are ticked to start with. A scheduled publish of Team overview does not run any more; Team Capacity says so and lets you remove it.

PR #360 by ponkritz.

## v22.42.0 — 2026-12-24

- **Completed work on your own dashboard tab, for example for PPM** (MYD-65…MYD-69): tick **Start with Completed work** in **＋ Add tab…** on My dashboard, or choose **⋯ → Show Completed work** on a tab you have. It lists your closed Features with their User Stories and descriptions for a year, a PI or a date range, sums them up per Epic and exports to Excel or CSV. Blocks you add to the tab, such as documents from a Windchill export, follow the same period.

PR #359 by ponkritz.

## v22.41.3 — 2026-12-24

- **Text is no longer cut in drop-downs and fields**: ＋ Add from templates… in Setup per Epic and every other drop-down, search box and field in a row of controls show their whole text; a choice too long for its drop-down ends with "…". Home tiles show their whole description and link names. (UI-88, KB-405)

PR #358 by ponkritz.

## v22.41.2 — 2026-12-24

**Changed**
- **Version history and Git history** have their filters on the table's own line, like every other table (UI-49).
- **Six tiles** stand in two even rows of three instead of five and one (UI-55).

PR #357 by ponkritz.

## v22.41.1 — 2026-12-24

**Changed**
- **Source code of the two largest files split** into one file per part: Tool Validations (tabs and lists, Setup, sources, their pop-ups, own tabs) and the On-Demand page (page, row drawer, Columns pop-up, page pop-ups). Nothing changes for the user (TVL-14, OND-03).

PR #356 by ponkritz.

## v22.41.0 — 2026-12-24

**Added**
- **Remember my tabs and filters** (UI-87): Look & feel → Tabs and filters. On, as before: a page opens on the tab, period
  and filters you used last. Off: every visit starts on the first tab with the team's filters.

PR #355 by ponkritz.

## v22.40.0 — 2026-12-24

- **One Epic picker** (UI-85, OI-22): every place that chooses an Epic now has the same searchable list with "#id title" —
  Epics to match, Bulk creation Epics, Monthly pack, Epic setup, New Feature, the teams' Epics and PI Review's Epic filter.
  Nothing stored changes; an Epic that is not on the loaded board stays chosen.
- **Rows drawn at most** (UI-86): Admin → Design defaults → Tables sets how many rows every table draws (built in 1,000) in
  place of six different limits (the Release pages' query tables: 500 at most, for speed). Search, filters and Export still use every row. A table whose column filters leave rows
  out now says "n of m rows".
- **Split screens** (CON-163): the UI standard has a section for the list-and-editor divider.

PR #354 by ponkritz.

## v22.39.0 — 2026-12-24

- **PI Review setup is the last tab of PI Review** (SET-80, SET-42): Setup, for who may set up the review form. Its five
  parts stand below each other with a list on the left. It left the Admin menu; the ⚙, older links and the search open the
  new place. A role with the right but without Team Insights no longer sees it.
- **People is a page of its own** (CAP-120), for who holds "Edit people": the same list and editor as Admin → People &
  access → People, which stays there. Move it to a menu group of your own with Edit… → Group.
- **Documentation and Design defaults have an index on the left** (UI-63, DOC-17, UI-52) instead of a wrapped tab row: groups
  to fold and a filter box, remembered in this browser.
- **Every tab found by name** (NAV-105, ADM-03): Ctrl K, now Search pages and settings, Ask the app and the search on Home
  also find the tabs of the pages and every document, and open them.
- **Two texts corrected** (TVL-88, OI-55) in the setup of Tool Validations: Table view and Source Mapping.

PR #353 by ponkritz.

## v22.38.1 — 2026-12-24

**Fixed**
- **Test cases match the app again** — 144 cases of the test plan corrected: old page and tab names, misplaced steps, "group" now "team" in PI Review, the file names of new pages, the milestone job that runs once a day, and cases that contradicted each other (DOC-28). Requirements BKL-11 and QV-12 now say what the app does.

OI-54 fixed; OI-55 opened.

PR #352 by ponkritz.

## v22.38.0 — 2026-12-24

**Added**
- **XLOOKUP and VLOOKUP in On-Demand pages** — a Formula column of an On-Demand page can take a value from another On-Demand page, for example `=XLOOKUP([Product], "Resource Mapping", "Platform", "QE", "")`. The value also shows in Export and in the published page; the page file keeps only the formula (OND-201).

DF-1774, SM-622, LIM-807; TC-OND-201.

PR #351 by ponkritz.

## v22.37.0 — 2026-12-24

**Added**
- **XLOOKUP and VLOOKUP in Formula columns** — in the Source data and Releases tables a formula can take a value from an On-Demand page, for example `=XLOOKUP([PsName], "Resource Mapping", "Platform", "Possible QE", "")` or `=VLOOKUP([PsName], "Resource Mapping", 2, FALSE)`. The preview shows the result and an unknown page or column is named (QFC-19).

DF-1774, SM-622, LIM-807; TC-QFC-17.

PR #350 by ponkritz.

## v22.36.0 — 2026-12-24

**Changed**
- **Possible QE from Resource Mapping** — the Digital Platform table takes its Possible QEs from the On-Demand page that also gives the QE, no longer from the people assigned to earlier releases. Choose the column once: Admin → Feature setup → Setup per Epic → the Digital Platform bulk Epic → Column with the Possible QE, then Save to Git. Until then the column is empty (DPF-03, EPS-09).

DF-96, LIM-806; TC-DPF-02, TC-DPF-03, TC-PERF-04.

PR #349 by ponkritz.

## v22.35.1 — 2026-12-24

**Removed**
- **Unused code** — functions, styles, pictures and stored fields that nothing in the app used any more, with their tests. Nothing changes on any page. Data saved in the browser by an earlier version still loads; the fields of removed pages are dropped as it is read (STO-07).

TC-ACT-14, TC-CON-37, TC-QFC-09, TC-STO-04.

PR #348 by ponkritz.

## v22.35.0 — 2026-12-24

**Changed**
- **Azure DevOps token at any time** — Get started takes your organization and token also before the Git storage is connected, and lets you replace it. The token is used by itself once the connection arrives (NAV-103).

DF-1773, SM-889; TC-NAV-69.

PR #347 by ponkritz.

## v22.34.0 — 2026-12-24

- **SharePoint removed** (NAV-101): the KPI tracker page, its dashboard source and the desktop app's SharePoint sign-in are gone. A dashboard block that used the KPI tracker says that its source was removed.
- **Old file in Git** (GIT-28): the Tool Owner can delete `kpi-tracker.json` in Admin → Data & history → Shared setup in Git.

PR #346 by ponkritz.

## v22.33.0 — 2026-12-24

- **State, Type and People are filters** (QV-132) on the table of every Azure DevOps stream, on one line with the search, instead of three rows above it. Each value shows its number of rows; several can be chosen. Overdue and changed in 7 days are in the count line.
- **Connections page tidied** (CON-260): a long Used by wraps, so your token and the actions stay in view; the Get started switch is on the table's line and the messages line up.

PR #345 by ponkritz.

## v22.32.0 — 2026-12-24

- **No Release counts page** (SET-70): Admin → Streams → Release counts, its ⚙ and its right are removed. Counts entered earlier are still shown for months without data (QV-58).
- **Bulk creation in one place** (SET-71): Admin → Streams → Bulk creation shows the shared Epic and your own in one table, for everyone. My settings → My bulk creation Epics is removed; your own Epics are kept.

PR #344 by ponkritz.

## v22.31.0 — 2026-12-24

- **One place for connections and tokens** (CON-260): My settings → **Connections** replaces "Servers and PATs", the Git storage box and Admin → Streams → Connections. Each row has your token field.
- **The Tool Owner edits the address** (CON-261, CON-257): Server URL and organization are in **Edit…**; everything on the server follows, for everyone.
- **Mandatory or Optional** (CON-261): set per server; a mandatory one is a required step of Get started.
- **Get started can be switched off for everyone** (NAV-102): a checkbox below the table. The Setup button still opens it.

PR #343 by ponkritz.

## v22.30.0 — 2026-12-24

**Changed**
- **Add stream pop-up** — only the fields and one example; explanations are behind ⓘ and rarely used fields under **More options** (STR-47).

TC-STR-47.

PR #342 by ponkritz.

## v22.29.0 — 2026-12-24

**Changed**
- **Git history shows the details and opens on your own changes** — each Save to Git of the shared setup now lists every setting it changed; **Owner** starts at **My changes** (choose **Everyone** for all), and changes you made here and did not save yet are on top (GIT-68).

**Removed**
- **Changes** in Data & history — Git history replaces it; old links open Git history, and Overview keeps the five **Latest changes on this computer** (GIT-68, ADM-01).

DF-1768, SM-885; TC-GIT-63.

PR #341 by ponkritz.

## v22.28.0 — 2026-12-24

**New**
- **Data flow chart** — Documentation → Data flow shows where the data comes from, where it is kept and where it goes, with a table that explains each arrow and who can read the data (DOC-29).

PR #340 by ponkritz.

## v22.27.0 — 2026-12-24

**New**
- **One table of connections** — **Admin → Streams → Connections** lists the Git storage and each Azure DevOps server with your own name, instructions and order. Get started shows the same rows, in the same order, with the instructions as help text (CON-258).

**Changed**
- **Work email from your token** — saving the token of the Time Writing server reads and saves your email in the same step; it can no longer be typed. A refused token is not saved (CON-259).
- **Get started steps** — one step per connection, then Fetch data and the region; the separate email step and the token links form are gone (NAV-33, NAV-38…40).

DF-65…67, DF-1766, DF-1767; SM-44…46; TC-CON-166, TC-CON-167.

PR #339 by ponkritz.

## v22.26.0 — 2026-12-24

**Changed**
- **Git history in Admin** — it is a section of **Admin → Data & history**, for people with the right **Shared setup in Git** (GIT-67).
- **Backup and restore for everyone** — the JSON backup of your browser data is in **Admin → Data & history**, for everyone (STO-10).

**Removed**
- **Snapshots page** — with its menu entry, its right and its CSV export. Use **Publish interactive HTML…** to keep a page with its data. Snapshot files already in Git stay there (NAV-100).

DF-22, DF-1765, SM-19, SM-883; TC-NAV-66, TC-GIT-62, TC-STO-05.

PR #338 by ponkritz.

## v22.25.0 — 2026-12-24

**Changed**
- **Browser tests per change** — a pull request runs the browser tests of the areas it changes, or all of them for shared code; every release still runs all of them first, on three machines side by side (CI-24, CI-06).
- **Slow-computer tests at night** — once a night instead of twice per change (CI-12).

**Fixed**
- **The web app waits for the tests** — the web app and the installers are published only after every browser test passed (CI-04, KB-404).

DF-1764; SM-884; TC-CI-08, TC-CI-18.

PR #337 by ponkritz.

**Changed**
- **Working Page inside its source** — in Tool Validations a manual list such as Tool List [NPSS] is one tab with three views: Working Page, Preview before merge and Source Mapping. The separate Working Page tabs are gone (TVL-87, TVL-88).

**Added**
- **Guide for moving the app** — Documentation → Moving the app: every step to a new repository or web address, with undo and checklist (MOV-08).

LIM-805; TC-TVL-90, TC-TVL-91, TC-MOV-05.

PR #337 by ponkritz.

## v22.24.0 — 2026-12-24

**Added**
- **On-premises streams at start** — the web app also fetches the on-premises streams when it opens, with the PAT saved in this browser; when a server is not reached (VPN), the data saved to Git stays (FET-29).
- **Edit a server** — My settings → Servers and PATs → Edit… changes a server's address once for all its connections and asks for the PAT again (CON-257).
- **Owner and email of every save to Git** — a new page, Git history, under Data & governance lists every save to Git storage with its date, change, owner and email (GIT-67).
- **Author in the Version history** — each version shows who made it (DOC-15, CI-11).

DF-1761 to DF-1763; SM-881 to SM-883; TC-FET-16, TC-CON-165, TC-GIT-62, TC-DOC-13.

PR #336 by ponkritz.

## v22.23.2 — 2026-12-24

- **Shorter, corrected test plan** (DOC-28) — the long test cases are shorter and easier to run. Every automated test and requirement is still named. Cases that may not match the app any more are listed as OI-54.
- **Test data with invented product names only** — two names that looked like real products are replaced.

PR #335 by ponkritz.

## v22.23.1 — 2026-12-24

- **Shorter requirements** (DOC-28) — the requirements specification says the same rules in about half the words. Requirements that contradicted a later one now say what the app does.
- **Capacity line adds up** (CAP-34) — "Capacity in <month>" also names the standard deductions when they are set.
- **One name for Funded Hours** (CAP-45) — the last texts that still said "contractual" now say Funded Hours.
- **Corrected help texts** (TVL-40, PIR-292, PIR-295) — an empty Tool Validations list, the PI Review setup and the team counts of the meeting describe the app as it is.

PR #334 by ponkritz.

## v22.23.0 — 2026-12-24

- **Concept for every main area** (HLP-17) — Ask the app explains every page of the menu and every core term: what it is, its main points and why. Before, ten areas had a concept.
- **Ask in your own words** (HLP-18) — abbreviations, synonyms and small typing errors find the right answer; "Read as: …" shows how a misspelled question was read.
- **Compare two things in Ask the app** (HLP-19) — "difference between X and Y" or "X vs Y" shows both answers together.
- **Related concepts under an answer** (HLP-20) — ask about the next concept with one click.
- **No answers from retired requirements** (HLP-21) — Ask the app leaves retired text out.

PR #333 by ponkritz.

**Fixed**
- **Menu groups & pages** (PGB-44, PGB-45) — every ↑ or ↓ counts, also when clicked before the save of the click before has finished (KB-390).

**Changed (development)**
- **Row counts** (CI-11) — the release commit writes the counts of the DFMEA and Known issues; pull requests no longer edit or fail on them (KB-391).
- **End-to-end tests** (CI-06, CI-12) — TC-TVL-07 waits for the save (KB-392); TC-TVL-65 and TC-PGB-34 hold it to catch the fault every time; the set-up of TC-QFC-UAT and TC-SET-11 is hardened (KB-393, open).

PR #333 by ponkritz.

**Dependencies**
- Daily package update (22 and 23 December): Vite 8.4.4 → 8.4.5, @vitejs/plugin-react 6.3.1 → 6.4.0, oxlint 1.98.0 → 1.99.0 (build and lint tools, development only), axios 1.22.0 → 1.23.0 (through wait-on, development only). tar 8.2.0 is held back by pnpm's release-age policy.
- `pnpm audit` on 22 December reported one high advisory, GHSA-rwwr-mcmf-whxp, in `plist` 3.1.0, which electron-builder uses at build time. An override to plist 5 was added for it. By 23 December the registry audit (pnpm and npm) no longer reported the advisory for plist 3.1.0, so the override was removed again and plist stays 3.1.0. `pnpm audit`: no known vulnerabilities.
- Overrides no longer needed and removed: `cross-spawn@7`, `minimatch@11`, `semver@5`, `semver@6` (the audit stays clean without them). `minimatch@9`, `minimatch@10`, `tar@7` and `semver@7` are still needed.
- Majors not taken: Electron 45, TypeScript 7, @types/node 26. Playwright stays at 1.56.1.
- `actions/upload-pages-artifact` 5.0.0 → 5.0.1 (CI only).

PR #333 by ponkritz.

**Added**
- **Several sources under one stream** (STR-42) — Admin → Streams → Stream mapping → ⋯ → Further sources… adds Azure DevOps connections, Windchill exports and manual uploads to an Azure DevOps stream; each source keeps its own release rule and shows Found / Not found on its row.
- **Counts added up** (STR-43) — a stream's Completed and Supported counts are the sum over its sources on Pulse Check, in Download (Excel), the Monthly pack, My dashboard and PI Review.
- **A release counts once** (STR-44) — a release found in two sources of a stream (the same name and version) is counted once.
- **Manual uploads and Source type** (STR-45) — a CSV file imported through Import Windchill export can be a source; Download (Excel) has a Source type column (Azure DevOps, Windchill, Manual upload).
- **Shared sources named** (STR-46) — a source another stream also reads says so.

LIM-795, LIM-796, LIM-797; DF-1686, DF-1678, SM-845; TC-STR-42…TC-STR-46.

PR #333 by ponkritz.

**Added**
- **My Playground** — a built-in menu group where every person adds pages of their own that only they see (Table or Table + Insights, of their own rows or of an Azure DevOps query), with ＋ Add page in the group; kept in their own file in Git, `my-playground/<work email>.json`, never in the shared menu, and never shown to anyone else, including a Tool Owner and View as (PGB-90, PGB-91, PGB-92, PGB-96, PGB-97).
- **My Playground in Menu groups & pages** — listed as a built-in group the Tool Owner moves with ↑ ↓ and renames but cannot remove; its pages read "Private pages: only each person sees theirs" (PGB-93).

**Changed**
- **My views moved to My Playground** — on the first start each of your own views becomes a private Table (Query) page with the same name and query, once and without loss (the views are deleted only after the pages are saved), and the My views section of My settings is gone; views that cannot move yet wait there with the reason. Starter views for a role move the same way (PGB-94, PGB-95, SET-25; SET-17 retired).

DF-1740, DF-1741, DF-1742, SM-860, LIM-800, LIM-801, LIM-802; TC-PGB-45, TC-PGB-46, TC-PGB-47, TC-PGB-48, TC-SET-11.

PR #333 by ponkritz.

- **Owner and Co-owners of a page** (PGR-10) — ＋ Add page…, Edit the page and ⋯ → Page rights… name who owns an added page in two fields. **Owner** is filled in with the person adding the page; they can pick someone else and then stay a co-owner. **Co-owners** have the same rights as the owner. Then comes **Who contributes**, which is everyone by default. The page's owners stay one list in menu-layout.json, owner first.
- **Page rights on Risks, Improvements and AI Initiatives** (PGR-11, REC-31) — these pages now have the same ⋯ → **Page rights…** pop-up as an added page. The Owner is the Tool Owner. You can name Co-owners there, and everyone who sees the page contributes. The Tool Owner and the page's co-owners can open it. Known limitation LIM-793: a records page has no Named or Owners-only contributor choice.

PR #333 by ponkritz.

**Documentation**
- The 199 retired requirements moved, with their 109 test cases and design, to one document: Retired requirements (DOC-28).
- The UAT plan has one short row per day; repeated rows are merged and no live test case is lost.

PR #333 by ponkritz.

**Security**
- The KPI tracker reads only SharePoint Online links. A link stored in the shared Git data can no longer make the desktop app offer your Windows sign-in to another host (KPT-02).
- The desktop app denies camera, location, notifications and other browser permissions it does not use (DSK-17).
- CSV exports also make a formula inside a value harmless when the spreadsheet separates on semicolons or tabs (CON-69).
- A saved meeting changed in Git can no longer redirect the tab, and a backup with a script link is refused (PIR-47, STO-07).
- Very long texts and long chains of formula columns no longer freeze a page (NFR-13).
- Without the right Export tables, Download Excel template gives only the empty template (OND-103).

PR #333 by ponkritz.

## v22.22.0 — 2026-12-23

**Added**
- **Azure DevOps work** — use Description as a text field in dashboard blocks (MYD-16).

## v22.21.0 — 2026-12-22

**Fixed**
- **Pulse Check: the cumulative chart adds up to the monthly chart** (QV-128, QV-111) — “Completed releases · {year} and {last year}, cumulative” is now the running total of “Completed releases per month”, month by month, so each line ends at the same Total as the monthly chart and the period table (before, it added up the Month tabs' counts: a release counted in two months counted twice and entered counts were added, so 2026 ended at 581 against a Total of 495, KB-367).
- **Traceability check** (DOC-10, DOC-11, KB-368) — an ID with four or more digits such as DF-1690 is read whole, no longer as its first three digits.

**Changed**
- **One chart style for every period** (QV-129, QV-101, QV-102, QV-112) — the Quarter, Half-year, PI and Date range views show the same two line charts as the Year view, the chosen period against the period compared with, month by position, with Compare with (Previous period or Same period last year) on the chart; the Month view keeps the Completed and Supported chart. A Date range under 28 days has no month-by-month chart and says why.

**Added**
- **Years / Periods: 2 · 3** (QV-130) — a third line for the period before the one compared with (the year before last, two quarters back, or the same quarter two years back), remembered for you.
- **Export of the charts and the period tables** (QV-131) — Export ▾ on each line chart saves the chart as an image (PNG, with its title and legend) or its Table view as Excel or CSV; the tables Releases · … and Work closed and opened · … have Export too. Same formats and permission as a table's Export; text cells are written safe against formulas.

DF-1670, DF-1677, DF-1690, DF-1691, DF-1692, SM-830, SM-842, SM-843, KB-367, KB-368, LIM-66, LIM-780; TC-QV-92, TC-QV-101, TC-QV-102, TC-QV-103, TC-QV-114, TC-QV-115, TC-QV-116, TC-QV-117, TC-DOC-03.

PR #314 by ponkritz.

## v22.20.3 — 2026-12-22

**Fixed**
- **TC-GIT-61 waits for what each step needs** (KB-374, GIT-62, GIT-63) — the end-to-end test of a removed Windchill export no longer waits for an idle network, which could time out after the restart on a busy machine and did not wait for the check at all after Admin → Streams. It now waits for the background job that names a second export as loaded, and after the restart for the read of that export. It also checks that the removed export is not read at start. The app is unchanged.

TC-GIT-61.

PR #328 by ponkritz.

## v22.20.2 — 2026-12-22

**Fixed**
- **A table's actions are not filters** (UI-83, KB-370) — ＋ Add row on an On-Demand page (and Edit selected rows (n)… / Clear selection), ＋ New template on the User Story templates and My templates, and the bulk selection with Create Features (n) on Digital Platform's Source data and the Content / IOCC Releases tables now stand with the table's actions on the right, before Columns and Export, instead of on the filter line, so they no longer look like a filter or fold away with ▸ Filters. A disabled ＋ Add row says why next to it. `pnpm test` fails when a table's filter line gets a ＋ / Add button again.

TC-UI-67.

PR #321 by ponkritz.

## v22.20.1 — 2026-12-22

**Changed**
- **Confirmations are app pop-ups** — the 31 questions the browser asked with its own box before a removal, a reset, a discard or a one-click Azure DevOps write (Servers and PATs, connections, Time Writing connection, sample data, calculation profiles, Epic setup, story templates, shared time, history, Monthly pack template, Windchill exports, Restore / clean up connections from Git, Load from Git with unsaved changes, On-Demand Discard and Reload, Lock figures, Sprint check and My Tasks state changes and their follow-up question, Time Writing Tasks) are now asked in the app's own pop-up: eyebrow, the question, what will happen, Cancel, then the action named with a verb and its object (danger style for a removal). Cancel, × and Escape change nothing, a click beside it keeps it open, Enter takes the action; what each action does is unchanged (UI-84, UI-19).
- **No browser confirmation again** — `pnpm test` fails when `window.confirm` or a bare `confirm()` appears in `src/`, and the UI lint baseline for it is 0 (UI-84, CI-16).

DF-1730, SM-850, LIM-803; TC-UI-68.

PR #325 by ponkritz.

## v22.20.0 — 2026-12-22

**Changed**
- **Column options** (UI-76) — one column settings design on every table: every table built on the shared table and the QMS-0025 board have one **Column options** button ("Column options (n of m)" while columns are hidden) that opens the same pop-up — tick columns on or off, move them with ↑ ↓ or by dragging a row, **Show all**, the table's own **Formula columns…**, the view for everyone line, then **Reset defaults** (or **Reset to the view for everyone** / **Reset to the team default**), **Cancel** and **Apply**. It replaces the inline **Columns** panel of the shared table and the board's own **⚙ Column Options** pop-up; nothing either offered is lost, and the board gains **Use the view for everyone** (UI-08, UI-20, BKL-47, QFC-03, QV-30).
- **Your saved columns are kept** (UI-76) — no migration: each table keeps its choice where and as it kept it (a table's own view and the view for everyone; the board's column list in this browser and its team default), so the columns you chose before open unchanged.
- **Save view for everyone** (UI-20) — now in Column options; it saves the columns as the pop-up shows them, with the table's widths, Wrap text, density and sort.

DF-1685; TC-UI-60.

PR #322 by ponkritz.

## v22.19.3 — 2026-12-22

**Fixed**
- **TC-UPD-03 end-to-end test** — the scenario "a view whose code is gone after a newer deploy loads the new version by itself" no longer fails now and then in CI: its mock of the gone page code stays in place for the whole scenario instead of removing itself the moment it answered, which let Playwright switch its request interception off while the app was already reloading and hold the reload's page request unanswered. No change to the app (UPD-07, UPD-10).

TC-UPD-03.

PR #327 by ponkritz.

## v22.19.2 — 2026-12-22

**Fixed**
- **Wrap text uses the table's full width** (UI-78, KB-369) — with Wrap text on, a table now takes the full width of its panel, pop-up or drawer, and long text wraps at its column's share of it instead of at a fixed narrower width: an On-Demand Long text no longer stops at 42rem, the titles and texts of Risks, Improvements and AI Initiatives no longer at 220 px, and a table of short text no longer stays narrower than its panel. A column you dragged keeps its width and the others share the rest; with Wrap text off nothing changes (QV-38, UI-09).

TC-UI-61.

PR #317 by ponkritz.

## v22.19.1 — 2026-12-22

**Fixed**
- **TC-UI-39 (dark) no longer stops on an Add a page pop-up** (KB-373, UI-43, CON-101) — the end-to-end walk through the menu listed the menu entries before the access roles were read from Git, while the entries that need a right were not there yet; when they arrived mid-walk, a click by position landed on a group's ⋯ and its Add a page pop-up blocked the next click. The walk now waits for the roles (a ⋯ "Add a page to …" in the menu) before it lists the entries and checks each entry before clicking it. The app is unchanged.

TC-UI-39.

PR #326 by ponkritz.

## v22.19.0 — 2026-12-22

**Changed**
- **One on-screen date and number format** (UI-80, UI-81, UI-57) — Admin → Design defaults → Dates & numbers adds a **Number style**: 1,234.5 (as before), 1.234,5 or 1 234,5, set by the Tool Owner for everyone and shared through Git like the other design defaults. Every date, time, number, percentage and amount on screen now comes from the one shared formatter (`src/format.ts`, with the new `formatNumber`, `formatCurrency` and `formatTime`), so the date format and the number style apply on every page, in charts and on slides; a static test fails on a new `toLocaleString`, `toLocaleDateString`, `toLocaleTimeString` or `Intl.NumberFormat` outside it. Exports, Git files and Azure DevOps writes keep their machine formats (plain numbers and real dates in Excel and CSV, amounts as 1,200.00 EUR, file names YYYY-MM-DD). The preview shows a percentage and an amount too.

TC-UI-64, TC-UI-65.

PR #318 by ponkritz.

## v22.18.1 — 2026-12-21

**Fixed**
- **TC-GIT-61 no longer waits 5 minutes** (KB-372, GIT-62, GIT-63) — the end-to-end test of a removed Windchill export moves the browser's clock on a minute before opening Admin → Streams, so that page's own Git check runs at once instead of the 5-minute watch; it runs in about 12 s and no longer times out in CI. The app is unchanged.

TC-GIT-61.

PR #323 by ponkritz.

## v22.18.0 — 2026-12-21

**Added**
- **Co-owners of Risks, Improvements and AI Initiatives** (REC-29, REC-30, REC-31) — the Tool Owner names co-owners of each page with ⋯ → Co-owners…. A co-owner changes, closes, reopens, removes and moves anyone's entry on that page and sets up its Insights. Everyone who sees the page still records their own entries.
- **An entry in a drawer, with its History** (REC-32, REC-33, REC-34, REC-35) — a row opens the entry on the right with every field and its History: who changed what, and when, as on an On-Demand page. The History is kept in Git beside the entries (risks/risks-history.json, improvements/improvements-history.json, ai-initiatives/ai-initiatives-history.json). The data files, their format and their IDs are unchanged. Changes made before this version have no History (LIM-791); update every client first so that an earlier version does not drop the co-owners (LIM-792).

DF-1684, DF-1688, SM-846, SM-847; TC-REC-27…30.

PR #316 by ponkritz.

## v22.17.0 — 2026-12-21

**Changed**
- **Tool Validations: Working Page** (TVL-87) — a manual list's table page, which was shown under the source's rows, is now a tab of its own named **Working Page**, right after the source's tab ("Working Page · {source}" when more than one manual list has one). A tab remembered for that page opens it.
- **Tool Validations: Preview before merge · Source** (TVL-88) — on the tab of each other Tool List source (Azure DevOps query, Windchill export, manual list) the view switch reads **Preview before merge · Source**; the preview shows the rows as mapped, Merged or Not merged yet, with **Merge into master list…**. Source is unchanged. A Validation Documents source, Tool List [TFS] and Validation Documents [TFS] keep Table · Source.

TC-TVL-90, TC-TVL-91.

PR #320 by ponkritz.

## v22.16.0 — 2026-12-21

**Changed**
- **One KPI tile with the change built in** (UI-82) — `Metric` takes a `delta` (value, compared-with label, good direction up or down) and draws the one change format: the sign (+, − or ±0), the difference with its unit and percentage, green or red by the good direction (the plain text colour when neither way is good) and "against <label>" under the value. Pulse Check's Change tile and Team overview's tiles and cards (Elapsed months, projected vs plan, Unplanned capacity, Month on month Change, Projected hours, the Forecast and Overload headline tiles) now use it, with the same values; a static test fails on a new hand-built delta next to a tile.

TC-UI-66.

PR #319 by ponkritz.

## v22.15.0 — 2026-12-21

**Added**
- **Edit the pages of the tool in the menu** (PGB-49, PGB-50, PGB-51) — Edit… in Admin → Pages & reports → Menu groups & pages moves a page of the tool to another group (also a group of your own, e.g. PI Review and Backlog Health into "Scrum activities"), gives it another name in the menu or hides it; ↑ ↓ order it in its new group; Restore the default pages puts them all back. Who may open a page does not change (LIM-788).
- **Remove On-Demand and Other views** (PGB-52) — the Tool Owner removes them from the menu when they hold no added page, after a confirmation; Menu groups lists them as Removed with Restore; Other views' connections stay in Admin → Streams.

DF-1681, DF-1682, SM-834; TC-PGB-40, TC-PGB-41.

PR #312 by ponkritz.

## v22.14.0 — 2026-12-21

**Changed**
- **Broadcasts: link to any page of the menu** (BRD-37) — a link's Page field is now a searchable list of every page of the menu, in menu order with its group beside each page: the built-in pages, the Release Details streams, the added pages of every group (On-Demand and your own groups) and the Admin pages. Typing a page's or a group's name narrows the list. A link to a page the reader cannot open says that their role cannot open it.

TC-BRD-25.

PR #313 by ponkritz.

## v22.13.0 — 2026-12-21

**Changed**
- **Solid orange page ⚙** (SET-57) — the ⚙ "Settings for <page>" is filled with the orange of the settings icons on every page, the glyph in the surface colour; tokens only, light and dark.
- **The sample user is a Tool Owner** (SMP-07) — with the synthetic sample loaded and no roles file in force (the demo) every page, Admin included, and ＋ Add page… can be tried; what is added stays in the open app only, nothing is written to Azure DevOps or Git (LIM-787).
- **Tool Validations: Table · Source switch** (TVL-76) — the two views of a source's tab are a segmented switch above the content instead of a second tab row.
- **Resizable Epic list in Setup per Epic** (CON-163) — drag the divider (or ← → on it) to change the list's width; kept per person in this browser.

**Fixed**
- **Menu order could not be changed** (PGB-48, KB-363) — Menu groups & pages kept a sort from an earlier visit and disabled every ↑ ↓; both tables now always open in menu order, Order ascending keeps ↑ ↓ working and another sort shows **Sort by Order**.

DF-1679, DF-1680, SM-833; TC-SET-44, TC-SMP-03, TC-TVL-76, TC-CON-163, TC-PGB-39.

PR #309 by ponkritz.

## v22.12.0 — 2026-12-21

**Changed**
- **Pulse Check charts by period** (QV-112) — the Year view shows only the two year-over-year line charts, “Completed releases per month · {year} vs {last year}” and “Completed releases · {year} and {last year}, cumulative” (QV-110, QV-111), right after the period table; the Month (Releases tab), Quarter, Half-year, PI and Date range views keep the period-over-period chart “Completed and Supported · {period} vs {period compared with}” (QV-101, QV-102). The tiles, the tables, Counted releases and Download (Excel) are unchanged.

**Removed**
- **Pulse Check → Year: the per-stream cumulative chart and the Year's period-over-period chart** (QV-112, QV-101; QV-68 and QV-69 retired) — the panels “Completed releases · {year}, cumulative” (with its Per stream / All streams / Month sum switches; a saved `pulse-cumulative` view is no longer read) and “Completed and Supported · {year} vs {last year}” are no longer shown in the Year view (product owner, 21 Dec 2026: "just the YoY or Period over period is more than enough").

DF-268 (retired), DF-1677, DF-1670, SM-150, LIM-66; TC-QV-49 (retired), TC-QV-101, TC-QV-102, TC-QV-103.

PR #310 by ponkritz.

## v22.11.0 — 2026-12-21

- **Concept answers** (HLP-17) — Ask the app answers "concept of Time Writing", "what is Pulse Check", "how does Tool Validations work" or "explain streams" with that area's concept: a heading, one sentence, short bullets with a bold term each and why, with links to the pages it names and Open in the User guide →. The User guide has a new chapter, **Concepts**, with ten of them (Time Writing, Pulse Check, Streams and Release details, Team Capacity, PI Review, Tool Validations, Backlog Health, Feature setup and bulk creation, Git storage and shared setup, Access and roles). Written texts of the build, offline: nothing is generated, sent or stored (LIM-782).

DF-1672, SM-831, LIM-782; TC-HLP-17.

PR #307 by ponkritz.

**Added**
- **Team Capacity by PI and Date range** (CAP-91) — Team members has the Release pages' control Show: Selected month / PI / Date range; Selected month (the top-bar month) stays the default and counts as before; remembered per person.
- **One count over a period** (CAP-92) — for a PI or a Date range every figure is the sum of the months of the period — whole months only: a month only partly in a Date range is left out, not pro-rated, and a range without a whole month counts nothing (LIM-781); utilization and the statuses are worked out from the sums.
- **The period said** (CAP-93) — the intro names the period, ⓘ of Team workload says how it is counted, and with a partial month the period bar names the months counted and the days left out.

**Fixed**
- **Use this connection as the Tool List… stays open until it is saved** (TVL-55) — the pop-up closed as soon as the confirmed list was shown, before the write to Git had finished, so Saving to Git… and a failed save's error were never shown in it; it now closes once the save is done (KB-362, TC-TVL-65).

DF-1671; LIM-781; TC-CAP-61, TC-CAP-62.

PR #307 by ponkritz.

**Added**
- **IEN Pulse Check source** (STR-32) — Admin → Streams → Stream mapping → IEN (Capabilities) · Pulse Check source → Edit… (Tool Owner): count IEN on Pulse Check from its Windchill exports (default, unchanged), from Epics, or from Epics and Windchill; the Epics are chosen with the Epic picker and saved to Git with the shared setup.
- **IEN from Epics: each Feature is one release** (STR-33) — each Feature under a chosen Epic, also under its child Epics at any depth, counts as one Completed release in the month of its Closed Date; Supported: —.
- **IEN counts the same everywhere on Pulse Check** (STR-34) — the Month tabs, the period table and tiles, Counted releases (one row per Feature with its ID, link, Closed Date and Epic), the charts and Download (Excel) count the same Features; IEN's Release page keeps its Windchill exports.
- **Epics and Windchill: the same release counts once** (STR-35) — a Feature whose title starts with the project number of a Windchill release counts once, as that release.
- **Pulse Check says where IEN counts from** (STR-36) — ⓘ of the period table, Counted releases and Windchill exports, and IEN's quadrant.
- **IEN the same on My dashboard, in the Monthly pack and in PI Review** (STR-37) — IEN's source setting also drives My dashboard's release sources, the Monthly pack (a line on ECP) and PI Review (the Meeting's Releases slides, PI Review → Summary's release sources), with the same number as Pulse Check.

DF-1673, DF-1674, SM-832, LIM-783, LIM-784; TC-STR-32…TC-STR-39.

PR #307 by ponkritz.

**Changed**
- Documents: the company's organisation name is replaced with a placeholder (example-org) in every document, past release notes and review reports included; the end-to-end test of the Git storage move reads the team's default repository from the app instead of naming it.

PR #307 by ponkritz.

**Fixed**
- **Faster Digital Platform pages** — a copy of Digital Platform no longer re-renders without end (the freeze that kept the menu from switching pages), and Digital Platform and every stream read like it keep their board match (NFR-12): coming back to the page or switching to another page and back no longer searches the board again. Saving other data no longer copies the board, the fetched views and the Windchill exports. The first opening after new data still takes a few seconds with a large board (KB-361, LIM-785).

TC-PERF-04.

PR #307 by ponkritz.

**Changed**
- UI standard: **at most three navigation layers** (UI-63) — menu group → page → tab, three as the most (one-view pages have no tabs; 7 tabs at most as a row, above 7 a left section index with a filter box, its sections open up to 20 items and collapsed above 20 except the current one; every tab findable in search, Ask the app and Home); a page's setup is its last tab; views of the same content (Data · Insights, Table · Source, Table · Chart) are a switch on the panel, not a tab row under a tab. `pnpm test` fails on a new nested tab row; Tool Validations' two are converted with the menu redesign.

PR #307 by ponkritz.

## v22.10.0 — 2026-12-21

**Changed**
- **Pulse Check download matches the counts** (QV-105) — the release rows are one sheet per period, Releases {period} and Releases {period compared with}, each with exactly the rows behind that period's counts; the streams not counted come last under a Not counted line.

**Added**
- **Pulse Check workbook: Summary from the data, with charts** (QV-108) — every count of the Summary is an Excel formula over the rows of the file, so deleting or changing a row changes it; In the app shows Pulse Check's numbers beside them and Matches says whether they agree; a line chart shows the Completed releases per month of both periods. Data stays text, never formulas (CON-69). LIM-773.

DF-1663, DF-1666, SM-823, SM-826; TC-QV-95, TC-QV-98.

PR #303 by ponkritz.

**Added**
- **Pulse Check → Year against last year** (QV-110) — with Period set to Year, a line chart "Completed releases per month · {year} vs {last year}" is shown at once after the period table: this year's and last year's Completed releases per month, each release once in its latest month (as the Month column of Download (Excel)), so the months add up to the table's Total. Its Table view lists Month, both years and the Change.
- **Cumulative, two years** (QV-111) — after the panel "Completed releases · {year}, cumulative", a line chart of the All streams running total of this year beside last year, counted as the Month tabs count.

DF-1670, SM-830, LIM-780; TC-QV-100, TC-QV-101, TC-QV-102.

PR #303 by ponkritz.

## v22.9.0 — 2026-12-21

**Dependencies**
- electron 44.13.2 → 44.13.3 (desktop app runtime, patch release within the 44 line).
- @hapi/hoek 11.0.7 → 11.0.8 (transitive, build tooling).
- `pnpm audit`: unchanged — one moderate advisory, GHSA-c6wh-w8c3-cv3g (glob 7.2.3, build-time only, through electron-builder → @electron/asar), still without a fix the asar package accepts (KB-16).
- Not updated (new majors): electron 45, TypeScript 7, @types/node 26; playwright stays at 1.56.1 to match the preinstalled browser.

PR #300 by ponkritz.

**Added**
- **Pulse Check → Download (Excel)** (QV-105) — in a Quarter, Half-year, Year, PI or Date range view, Download (Excel) saves one editable workbook: the Summary (the period and its dates, the tiles, the period table and Work closed and opened, as shown) and the rows behind every count — each release of both periods with the date it was counted on and when its data was fetched, and each Feature and User Story opened or closed with its dates. The rows add up to the Summary; dates are Excel dates; text is written as text cells, never as formulas (CON-69), so values open in Excel exactly as shown. LIM-773.

DF-1663, SM-823; TC-QV-95.

PR #300 by ponkritz.

**Changed**
- **The expiry list opens on the overdue tools** (TVL-65) — on Tool Validations → Expiry list the Status filter starts on Overdue, and Reset filters comes back to it; choose All to see every tool.

PR #300 by ponkritz.

**Fixed**
- **A removed export stays removed** (GIT-63) — a Windchill export removed with Remove this export… is no longer added back by the read from Git; importing it again brings it back (KB-359).
- **Large Windchill exports no longer freeze the app** (NFR-11) — the dates of an export are read with patterns compiled once, so a 40,000-row export is read in about 0.5 s instead of 1.7 s; the Import Windchill export page and Refresh no longer stop responding (KB-360).

PR #300 by ponkritz.

## v22.8.0 — 2026-12-19

**Added**
- **UI lint** (CI-16) — `pnpm test` fails when a source file gains a `window.confirm`, an `h4`, a hex colour, an inline `style` or a font size off the type scale; the hits that exist today are a baseline that may only go down, so every coding agent is held to UI-STANDARDS.md.
- **Handover document** (CI-17) — `docs/HANDOVER.md` says what moves with the repository, what a new owner sets up again (built-in repository name, Actions variables, Pages, product owner) and how to start Claude Code or Codex so the app stays the same.

TC-CI-13, TC-CI-14.

PR #296 by ponkritz.

## v22.7.1 — 2026-12-19

**Changed**
- **Agent instructions** — the agent and UI skill files name the files and components that exist today (`SearchSelect`, the Feature setup editor), the lead lists the UI uniformity specialist, the UI/UX reviewer may build the app to look at it, and the "still to convert" lists match the code.
- **Agent team** — the full team runs for changes to requirements, write paths, trust boundaries or formats; a smaller change may be done by one session, with the Security review kept where it applies (DEVELOPMENT-PROCESS §4).

PR #295 by ponkritz.

## v22.7.0 — 2026-12-19

- **Connection presets from Git storage** (CON-160) — the team's pre-filled connections (server, organization, project and query of the Time Writing backlog and the built-in streams' release views) are no longer in the app; the app reads them at start from `connection-presets.json` in your Git storage, next to `custom-streams.json`. Streams already in the shared setup are not affected; after updating, a Tool Owner saves the presets once with **Save connections as presets…** (LIM-742). A PAT in the file is never read.
- **No company-internal server names in the app** (CON-161) — the code, tests and documents name only example servers; a first-time user no longer gets the Time Writing project filled in.
- **Save the connection presets from the app** (CON-162) — a Tool Owner saves the connections of the Stream mapping as `connection-presets.json` in Git storage with **Save connections as presets…** in Admin → Streams → Connection presets; the file never holds a PAT, token or password, and a file changed in Git meanwhile is refused. **Download presets** saves them as a file.

PR #294 by ponkritz.

## v22.6.0 — 2026-12-19

- **A copy of Digital Platform has its own bulk dates and milestone Sprints** (STR-28) — Admin → Streams → Bulk creation shows, for each copy, its own bulk creation dates and its own milestone Sprints; the copy's milestone Sprints start Off (a preview only) until a Tool Owner turns them on, and use only the copy's own releases and Epics. Digital Platform's own settings and job do not change. Update every computer first (LIM-741).

PR #292 by ponkritz.

## v22.5.1 — 2026-12-19

- **Ruflo removed** — the Ruflo agent tooling set up in v22.4.1 is removed from the repository again (its agents, skills, commands, helper scripts, hooks, `.claude-flow/` and the MCP server); the project's own agents and skills are unchanged (DEVELOPMENT-PROCESS §4.1, SM-818 retired, LIM-739 closed). Nothing in the app changes.

PR #291 by ponkritz.

## v22.5.0 — 2026-12-19

- **Stream mapping loads by itself** (GIT-60) — a newer Streams file in Git loads at start and while the app is open as the background job Load latest Release Details, without a pop-up or a click; the pop-up shows only when the load failed.
- **Windchill exports load by themselves** (GIT-61) — the Windchill exports and the added streams newer in Git load after start and after every check while the app is open; a failure is listed in Background jobs (KB-356).
- **Opening a stream page checks Git** (GIT-62) — opening a Release page, a Windchill export or Admin → Streams checks Git at once (at most once a minute).
- **The new version loads without a click** (UPD-10) — after a newer deploy the page shows "Loading the new version…" and loads it.
- **A copy of a built-in stream looks like it** (STR-26) — in the Stream mapping a copy of Digital Platform has no badge, Choose… for its Epics, Edit… and Remove… in ⋯, and Digital Platform's rule text.
- **A copy of Digital Platform counts like it** (STR-27) — its Release page shows Releases, Completed, Supported and What was counted (KB-357).

PR #288 by ponkritz.

## v22.4.1 — 2026-12-19

- **Ruflo agent tooling** — ruflo 3.88.0 is set up for Claude Code in the repository (agents, skills, commands, hooks and an MCP server); its plugins stay off and the project rules take precedence (DEVELOPMENT-PROCESS §4.1, SM-818, LIM-739). Nothing in the app changes.

PR #289 by ponkritz.

## v22.4.0 — 2026-12-19

- **A copy of Digital Platform has its own Epics** (STR-25) — a stream made with Duplicate stream… from Digital Platform matches its releases in the Epics set in its Edit (QMS-0025 match column, Select, Create Feature), and Admin → Streams → Bulk creation and My bulk creation Epics have a row for it: its Create Features and Create Feature work under its own Epic, never Digital Platform's. Saving the copy's Edit keeps it a copy of Digital Platform (KB-355). Update every computer first: an older version drops the copy's bulk Epic when it saves (LIM-738).

PR #287 by ponkritz.

## v22.3.0 — 2026-12-19

- **App actions** — search available page actions, role-specific editors, releases and custom pages from Ask the app (HLP-16).
- **Admin shortcuts** — open sections and editors in Ask the app according to your page permissions, even when Git cannot save (HLP-15).
- **Broadcast actions** — browse permitted Admin settings in Ask the app, list broadcasts or start a draft (HLP-14).
- **Offline help** in Ask the app suggests spelling corrections, checks the current page for common problems and finds features by name or requirement ID (HLP-11, HLP-12, HLP-13).

PR #286 by ponkritz.

**Changed**
- **Stream mapping as a hierarchy** — Admin → Streams → Stream mapping shows every stream as a row with its sources under it, each with its role: Digital Platform (Stream query: its Release query), Clinical Platform (Release tree, Names), Content / Model Releases (Stream query, Model releases (Windchill)), Tool Validations (Tool List, Validation Documents), Service Platform and IEN (Capabilities) (Windchill export); ▾ / ▸ folds a stream's sources (STR-16).
- **＋ Add stream… on the Stream mapping** — always shown, also when one stream's mapping is open; disabled with the reason without the right. Added streams are rows of the Stream mapping marked "Added by the Tool Owner", with Edit and Remove; the separate Custom streams panel and the word "custom" are gone. custom-streams.json is unchanged (STR-17, STR-01 retired). An added stream reads one source (STR-20, LIM-735).
- **Epics picker** — Epics to match Features in, in Add / Edit stream, is a list of the known Epics (fetched Time Writing data and the Epic setup) with search, plus Other Epic IDs; an Epic chosen before that is not known is kept (STR-18).
- **ECP shown as IEN** — in the menu, export names, Pulse Check, the PI Review Meeting, the Insights and Admin → Streams; "ECP" stays the key and the name its exports are matched by. The Stream column of CSV exports now holds "IEN (Capabilities)" (STR-19).

**Added**
- **Duplicate stream…** — ⋯ on a stream's row (Tool Owner): a copy with the stream's rule, Feature matching and Epics, its own connection with the same server, project and query, and the Formula columns of its tables. A copy of Digital Platform counts as Digital Platform (its Release query by the milestone dates). The pop-up warns that both streams count the same releases until the copy's sources change. Clinical Platform cannot be duplicated. Update every computer first: an older version reads a copy of Digital Platform as "Like DP" (STR-21…STR-23, LIM-736, LIM-737).

**Removed**
- **The retired data sets Pedestal and DHFI** — their Stream mapping rows, presets, Get started count, reserved names and `dpReleases.ts`. Digital Platform counts from its Release query as before (QV-22, QV-24…QV-26). A saved connection named after one stays, as an ordinary connection under Other views (STR-24).

DF-1611…DF-1616; SM-815; LIM-735, LIM-736, LIM-737; TC-STR-18…TC-STR-24.

PR #286 by ponkritz.

**Changed**
- **Team overview's tabs on Team Capacity** — Team Capacity is unchanged as its first tab, **Team members**. After it come Team overview's tabs **Workload** (Capacity and workload), **Streams**, **Plan quality**, **Old Calculation** and **Definitions**, each Team overview's own tab with its Year / Quarter / Month and filters inside the tab, then the added tabs (CAP-87, CAP-89).
- **Rights unchanged**: the tabs show to the Team insights roles, as Team overview; Old Calculation's Standard Hours and groups need *Change defaults for everyone*, as there (CAP-90).
- **Team overview is moving** (OV-17) — a notice at its top with **Open Team Capacity →**. A later version removes Team overview (release 2, OI-52); its Overview and Utilization tabs stay there for now.

DF-1630, DF-1631, DF-1632, DF-1633; LIM-750, OI-52; TC-CAP-60 (TC-CAP-58, TC-CAP-59 retired with CAP-88).

PR #286 by ponkritz.

## v22.2.0 — 2026-12-19

- **The ChatGPT panel is removed** (DSK-16; DSK-12…DSK-15 retired): the desktop app no longer has the ChatGPT button or panel, and the build no longer has the `ALLOW_CHATGPT_PANEL` switch. The product owner wanted ChatGPT to analyse the app's data, which the isolated panel could not do; that is a separate decision.

PR #283 by ponkritz.

## v22.1.0 — 2026-12-19

**Added**
- **ChatGPT panel in the desktop app (POC)** — a **ChatGPT** button in the top bar of the desktop app opens https://chatgpt.com/ in a panel window on the right of the app window, where you sign in with your own account; press it again to close it (DSK-12). The panel is kept apart from the app: its own session, no preload or IPC, sandboxed, only the ChatGPT / OpenAI hosts and their sign-in pages, other links in the system browser, downloads and permissions refused (DSK-13, DSK-14). The repository variable `ALLOW_CHATGPT_PANEL` = `false` turns it off for a build; it is on by default (DSK-15). The web app has no ChatGPT button. Google sign-in may refuse the embedded panel: use email and password or Microsoft (LIM-770, LIM-771).

DF-1660, R-80, SM-810; TC-DSK-04, TC-DSK-05, TC-DSK-06.

PR #281 by ponkritz.

## v22.0.0 — 2026-12-19

- **CI: more time for the slow-machine end-to-end tests** (CI-12, KB-354): the job may now run 45 minutes instead of 30, as the whole suite on a 4x slower CPU outgrew the old limit.

PR #282 by ponkritz.

**Changed**
- **Design defaults is an Admin page of its own** — Admin → **Design defaults**, right after Pages & reports, with a tab for every kind of component of the UI standards: Page layout, Panels, Forms, Pop-ups, Drawers, Tables, Buttons, Tabs & filters, Messages, KPI cards, Charts, Colours & type, Dates & numbers and UI defaults. A tab with values to set has its summary with Edit…, its live preview and its fixed rules; the other tabs show their fixed rules, each with a link to its section in Documentation. One Reset to the built-in defaults… for the whole page asks first. Pages & reports no longer has the section; old links open the new page (UI-52, UI-59, SET-26, SET-28).
- **Pop-up sizes as a share of the window** — each pop-up size is a share of the window with an "at least" and an "at most" in px (built in: the same widths as before on a 1440 px screen; smaller on a laptop, never wider than the limit on a wide monitor). Older saved widths are read as the same width on a 1440 px screen (UI-53, UI-47).

**Added**
- **Drawers** — the width of every drawer, the same way (UI-54).
- **KPI cards** — tiles per row (Auto, 4, 5 or 6) and the room inside a tile (UI-55).
- **Tabs & filters** — whether filter rows start folded, and whether a table's Filter by column row starts shown. Your own fold or open of a row wins (UI-56).
- **Dates & numbers** — the date format on screen, the decimals for hours and the thousands separator, through the app's shared format helpers (UI-57).
- **Page layout** — a team default of the page margins and border; each person's own Look & feel choice wins, and Look & feel shows **Team default** until they change it, with **Use the team default** to go back (UI-58, NAV-50).

DF-1589, SM-768 (re-assessed), LIM-719; TC-UI-47…TC-UI-55.

PR #282 by ponkritz.

**Changed**
- **Group by on every table** — Every table now has **Group by** in its filter row. It comes after **Reset filters**. A table without filters gets a small row of its own. Group by folds with the row. It lists the columns whose values repeat, not IDs, keys or figures. Filter by column stays only where it was. Tables that had Group by keep what they had. Views saved before still load. Matrices, tables in pop-ups and tables with their own groups have no Group by (UI-61; UI-25, UI-37 changed).
- **Group by ignores case** — "Alex Example" and "ALEX EXAMPLE" now form one group. The group shows the spelling most of its rows use and counts every row. The cells keep their spelling. A Filter by column pick list shows each value once (UI-62).

DF-1591, LIM-720; TC-UI-56, TC-UI-57, TC-UI-58.

PR #282 by ponkritz.

**Added**
- **Order of the menu groups** — in Admin → Pages & reports → Menu groups & pages the Tool Owner moves every group with ↑ ↓, built-in groups too; the order is kept in `menu-layout.json` for everyone and the sidebar, Customize menu, the Home buttons and Home's tiles follow it; Admin stays last; **Restore the default order** puts it back (PGB-44).
- **Order of the pages of the tool** — the Pages table lists each group's pages of the tool (Team Capacity, Pulse Check …) before its added pages, and the Tool Owner moves them with ↑ ↓ (PGB-45).

**Changed**
- **Tab pages under their page** — a tab page of Tool Validations or of an added page is listed right under its page in the Pages table, without ↑ ↓; a page's ↑ ↓ now skip tab pages and move past hidden pages, so every move changes the menu (PGB-46, KB-353); a move keeps the page's rights (KB-352).
- **Tool Validations sources under Release Details** — a connection or Windchill export used as a Tool Validations source is listed after Tool Validations, no longer under Other views (NAV-63, KB-349).

**Fixed**
- **Stale page names** — a page renamed by someone else now shows its new name in the menu and on Menu groups & pages without a reload; changes wait until the menu layout is read from Git (PGB-47, KB-348).

DF-1601, DF-1602, DF-1603; LIM-731; TC-PGB-34…38, TC-NAV-64.

PR #282 by ponkritz.

**Changed**
- **My PI Review: the columns of PI Review** — Columns offers every column of PI Review's Features table, in the same order, with My review and Date of my review in place of Date and Time of Comment; the columns shown before stay shown, also in a column choice saved in this browser (PIR-408).
- **Preview My PI Presentation** — on My PI Review, Open PI Meeting is now Preview My PI Presentation: a slide for each reviewed Feature with its Learnings and Struggles, and the Learnings and Struggles per person, whatever the meeting setup or the PI's arrangement hides; **Download .pptx** and **Download HTML** save a copy for you, not to Git (PIR-409, PIR-410).
- **Only your own list, or its Product Owner** — on someone else's list, Preview My PI Presentation, its downloads and Export are there only for the Product Owner of the Epics of all the Features listed; otherwise they are hidden and the page says why (PIR-411).

DF-1620, SM-790, LIM-740; TC-PIR-408, TC-PIR-409, TC-PIR-410.

PR #282 by ponkritz.

**Removed**
- **Baselines page** — at the product owner's request ("Clean up baselines.. Delete the page..") the Baselines page is gone: no menu entry under Data & governance, no Planning & Baselines tile on Home, nothing in the page search and no area or Edit baselines right in Role rights. A pin, page count or old link kept from an earlier version is left out without an error (NAV-65). An older `access.json` that lists the Baselines area or its right is still read; the keys are ignored (CON-159). The release baselines table, the estimation rules editor and the **Task plan check · this month** go with the page (BAS-01…BAS-11 retired). This is a major change because it removes a page and a right that people used.

**Note:** the estimation rules and release scopes stay in the planning data in Git (`setup/baseline-rules.json`, `setup/release-scopes.json`), read and written as before, so older app versions still show them until this version saves `access.json`, which writes it without the Baselines area and right (CON-159); nothing is deleted from Git (GIT-03, LIM-760). The synthetic sample no longer adds release scopes (SMP-04).

DF-1640 (DF-16 retired); SM-800; LIM-760 (OI-07 closed, OI-12 updated); TC-NAV-65, TC-CON-129 (TC-BAS-01…04 retired).

PR #282 by ponkritz.

**Changed**
- **README in Simple English** — the README says in short sentences what each feature does, with its requirement IDs. The detail moved to Technical design, under "Moved from the README" in each requirement area (DEVELOPMENT-PROCESS.md §12).
- **User guide in Simple English** — shorter sentences and steps; the screenshots, clips and links stay.

PR #282 by ponkritz.

**Fixed**
- **Alternating row colours now show in the light theme** — the tint of every second row was so light (#f3f4f6 on white) that many screens showed it as white. Striped tables and Team Capacity now use a tint of their own, `--row-stripe` (light #eceff3; dark unchanged) (UI-51, KB-351).

TC-UI-46.

PR #282 by ponkritz.

**Added**
- **Tabs on Team Capacity** — the Tool Owner and the co-owners of Team Capacity add their own tabs with ⋯ → ＋ Add tab… (a table, Insights or a dashboard). The tabs show after Team Capacity's own content and are changed with Tabs…. The Tool Owner names the co-owners with ⋯ → Co-owners…. The list is kept in `builtin-page-tabs.json` in Git (PGB-41, PGB-42, PGB-43).

PR #282 by ponkritz.

## v21.40.0 — 2026-12-18

- **Edit selected rows on On-Demand pages** (OND-160…OND-163): tick rows in any On-Demand table and set one value in the fields you choose — for example the Release Manager or QE Name of a few releases in Resource Mapping — in one save to Git, each changed row with a History entry. Owners change any row, contributors the rows they added; rows skipped at the save are named in Background jobs.
- **Contributors can change every row** (PGR-07): the owners of a page can let every contributor change every row, in ⋯ → Page rights…. Off by default.

PR #274 by ponkritz.

**Changed**
- **Filter rows on one line, and you can fold them** — every table's filters and the Dashboard, On-Demand Dashboard, My dashboard and Insights filter rows now stand on one line: the filters that do not fit wait behind **▾ More filters (n)**, and **Reset filters** always stays in view. **▾** (*Fold the filters*) folds the whole row to one button that says how many filters are in use; your choice is remembered per row on this computer. Every button of the row is the same height as the fields, as wide as its text (UI-49).

DF-1582, LIM-714; TC-UI-44.

PR #274 by ponkritz.

**Changed**
- **Known issues in two parts: Open and Fixed** — the Known issues register (Documentation page) now starts with a count line and **§1 Open**: the known bugs not yet fixed or accepted, the open issues, the accepted residual risks and the accepted limitations; every fixed, closed, retired or resolved entry is kept, unchanged, in **§2 Fixed**, one table per kind. No entry is deleted. Four limitations that no longer apply (LIM-99, LIM-172, LIM-543, LIM-548) move to Fixed. 34 notes on what a function does not do are marked **Scope note** and listed apart under the accepted limitations. A new limitation is added only when a user can hit it. A new entry goes into §1; a fix moves its row to §2 with the fixing pull request (CLAUDE.md, DEVELOPMENT-PROCESS.md §4 and §9) (DOC-09, DOC-11).

PR #274 by ponkritz.

## v21.39.0 — 2026-12-18

**Added**
- **Ask the app** — a ghost button in the top bar opens a drawer that answers "how do I…", "where do I find…" and "what can the app do?" from the User guide, the README and the requirements of the running build, searched in the browser: the best passage in short (its lead line and steps; Show all, More answers (n) for up to two more) as plain text with the User guide's screenshot of that section, the User guide first, with its source, **Go to … →** for the pages and Settings sections it names that you may open, and **Open in Documentation →** at its section; "What can the app do?" lists the README's areas, and a question nothing matches says so. No server, AI model or key: nothing leaves the computer; the drawer loads on demand (HLP-01…HLP-10, UR-57, SR-64, UC-59).
- **User guide** — a how-to section **Admin › Broadcasts** (add, end and remove a broadcast); until now the steps were only under What's new, which Ask the app now ranks below the how-to sections (HLP-04).

DF-1587, SM-771, LIM-717; TC-HLP-01…10.

PR #266 by ponkritz.

## v21.38.0 — 2026-12-18

**Added**
- **How we write documents** — a new rule for every document: Simple English, one measurable "shall" sentence per requirement row (following the INCOSE Guide for Writing Requirements), and the detail in the new Technical design document (DEVELOPMENT-PROCESS.md §12).
- **Technical design** — `docs/TECHNICAL-DESIGN.md`: the architecture overview and one section per requirement area for the detail of each requirement. Shown on the Documentation page.
- **Documents by V-model phase** — the Validation package has a V-model map: each document's phase, what it proves and its ISO 13485 design-control element, with a separate risk and security track. The Documentation page groups its tabs under the same phases (DOC-17).

**Changed**
- The validation package is arranged under ISO 13485 §4.1.6 and the V-model. It no longer claims IEC 62304 compliance or a software safety class; QA should confirm the regulatory position (DEVELOPMENT-PROCESS.md §1).
- DOC-01 is one short requirement; its detail moved to Technical design.
- The agents and CLAUDE.md follow the writing rule; the review agents check it.

DF-1596; TC-DOC-07.

PR #270 by ponkritz.

## v21.37.0 — 2026-12-18

**Changed**
- **Who changes an On-Demand page is set on the page** — the person who adds a page is its owner; ＋ Add page… also asks who contributes (everyone who sees the page by default, only the people named, or only the owners). Contributors add rows and change, hide and show only the rows they added; the owners change every row, the columns, the insights and the tabs, and set these rights in the page's ⋯ → **Page rights…** without an Admin. Upload Excel… and Replace… are the owners' (PGR-01…PGR-05).

DF-1586, SM-770, LIM-716; TC-PGR-01, TC-PGR-02, TC-PGR-03.

PR #265 by ponkritz.

## v21.36.0 — 2026-12-18

**Added**
- **App address — when the app moves** — the Tool Owner sets the new web address and GitHub repository in Admin → Pages & reports → **App address** (the form starts with today's values). Every copy running elsewhere shows **"This app has moved to …"** with the link, and the desktop download links follow the repository (today: unchanged). Installed desktop apps take their updates from the new repository's fixed `desktop-latest` release only in a build made with the repository variable **`ALLOW_UPDATE_SOURCE_CHANGE=true`** and after each person accepts it in the desktop app's own dialog; the SHA-256 check stays (MOV-01…MOV-06).

DF-1588, SM-772, LIM-718; TC-MOV-01, TC-MOV-02, TC-MOV-03.

PR #267 by ponkritz.

## v21.35.0 — 2026-12-18

**Added**
- **Alternating row colours** — Design defaults → Tables → Edit… → **Alternating row colours** tints every second row of every table (off by default; UI-51).

TC-UI-46.

PR #268 by ponkritz.

## v21.34.0 — 2026-12-18

**Changed**
- **A broadcast can link to every page of the menu** — the Page list of a link now offers your own pages (added with ＋ Add page) and the Release Details and Other views entries as well as the built-in pages, grouped as in the menu; each person's link opens the page as their menu does (BRD-21).

DF-1585, SM-769, LIM-715; TC-BRD-14.

PR #264 by ponkritz.

## v21.33.0 — 2026-12-18

**Changed**
- **Record Risk, Record Improvement and Record AI Initiative open in a drawer** — like a page's ＋ button on Home, the Record form now slides in from the right (Cancel and Save to Git at the bottom) instead of a full-size pop-up; the form, its fields and its save are unchanged, and typed records still ask before they are lost (REC-18).

DF-1584; TC-REC-19.

PR #263 by ponkritz.

## v21.32.0 — 2026-12-18

**Added**
- **Design defaults: see before you save** — Admin → Pages & reports → Design defaults shows **How it looks**: a sample table, a sample chart and the pop-up widths to scale with the saved values. Each **Edit…** pop-up previews its part with the values you are choosing, before **Save**; nothing changes for anyone until then (UI-50).

DF-1583; TC-UI-45.

PR #262 by ponkritz.

## v21.31.1 — 2026-12-18

**Fixed**
- **A page's button on Home was invisible on the light theme** — the "＋ <page>" buttons in Home's head (NAV-62) now have the accent colour with white text, in light and dark (KB-347).

TC-NAV-61.

PR #261 by ponkritz.

## v21.31.0 — 2026-12-18

**Changed**
- **Every pop-up and drawer asks before your changes are lost** — once you have typed, ticked or chosen something in a pop-up or drawer, ×, Escape and (a drawer) a click beside it ask "Discard your changes?" with **Keep editing** and **Discard changes**; without a change they close at once, and Cancel closes without asking. Searches and a table's filters are not changes. The Record pop-up, the person and On-Demand row drawers and the PI Review Meeting keep their own, more specific question (UI-48).

DF-1581; TC-UI-43.

PR #259 by ponkritz.

## v21.30.0 — 2026-12-18

**Changed**
- **Design defaults** — Admin → Pages & reports → Table & chart defaults is now **Design defaults**, one section each for **Tables**, **Charts** and **Pop-ups**, shown as a summary and changed with **Edit…** → **Save** (nothing is shared on a single tick any more); **Reset to the built-in defaults…** asks first, and every change is logged with the person's name (UI-45, UI-12).
- **Pop-up sizes** — an Admin sets how wide pop-ups open on a wide screen: Pop-up (560, 620 or 720 px), Wide pop-up (680, 840 or 1040 px) and Large editor (980, 1180 or 1400 px); the built-in values are today's sizes; the New Feature form (980 px) and the PI Review columns editor (1040 px) now open at 1180 px like the other large editors (UI-47).
- **Which default wins** — UI-STANDARDS §12: your own choice → the page's view for everyone → the Admin's design default → the built-in value; Admins tune sizes, formats and counts, the safety rules stay fixed (UI-46).

DF-1580, SM-768; TC-UI-41, TC-UI-42.

PR #258 by ponkritz.

## v21.29.1 — 2026-12-18

**Smaller first script: the release code loads with its pages** (NFR-08)
- The release register and matching (`releaseSource.ts`) and the DP release code (`dpReleases.ts`) no longer load with the first screen. They load when a Release Details page, Pulse Check or another page that counts releases is opened. The settings and query helpers the first screen needs moved to `releaseSettings.ts`, `releaseQuery.ts` and `fieldOf.ts`, and the old modules re-export them.
- Nothing changes in what the app shows or saves. The main script goes from 257.6 KB to 255.7 KB compressed.

PR #256 by ponkritz.

## v21.29.0 — 2026-12-18

**Stream mapping says which connections are used; Clean up duplicates…** (CON-156…CON-158; product owner, 18 Dec 2026)
- A new column **In use** in Admin → Streams → Stream mapping. Every connection a stream reads is **Used**. One no stream reads is **Not used**, with the reason: no stream reads it, or it is a copy of another connection.
- **Clean up duplicates… (n)** lists the Not used connections, each with its server · project, last fetch and query. None is ticked. **Download backup (JSON)** saves the ticked ones' definitions, never a PAT. **Remove … for everyone** removes them the way ⋯ → Remove for everyone does, keeping a backup in Git that Removed connections can restore.
- New: TC-CON-128 (UAT), DF-1579, SM-767.

PR #257 by ponkritz.

## v21.28.0 — 2026-12-18

**A page's button on Home adds a row, like Record Risk** (NAV-62; product owner, 18 Dec 2026)
- A page with **Show a button on Home** now has its button, "＋ {label}", in Home's head next to Record Risk, Record Improvement and Record AI Initiative. The Quick links tile is gone.
- For a table page, the button opens the page's own **New row** form on Home, with the page's rights, checks and Save to Git. Home stays open after the save. A Dashboard or query page's button opens the page.
- Amended: NAV-60, TC-NAV-60. New: TC-NAV-61, DF-1578, SM-766.

PR #255 by ponkritz.

## v21.27.1 — 2026-12-18

**Fetch results say which connections failed, and a failed fetch shows Failed** (FET-26, FET-27; product owner, 18 Dec 2026)
- Fetch all and the fetch at start now name each connection that was not fetched ("Not fetched: …"). Before, the result said "the one that failed" even when more than one had failed.
- In Admin → Streams, a connection whose fetch failed shows the Status **Failed**, not Fetched, also when the data saved to Git was loaded instead. TC-FET-15.
- The app's first script is smaller: the Tool Validations readers (`toolValidations.ts`) now load with their first use instead of with the first screen. The main script goes from about 300,300 to 257,600 bytes compressed, under the NFR-08 limit of 300,000 again.

PR #254 by ponkritz.

## v21.27.0 — 2026-12-18

**Who adds Insights on Risks, Improvements and AI initiatives** (RIN-01…RIN-03; product owner, 18 Dec 2026)
- Each page's Insights tab (charts and tables) has a right of its own: "Risks: add and change Insights (charts and tables)", and the same for Improvements and AI initiatives (permissions 17). By default these go wherever the right to change anyone's entries is (Tool Owner, Admin, Product Owner). An older roles file gives each one to the roles that held that page's manage right.
- An Admin or the Tool Owner can also give it to named people, whatever their role: Admin → People & access → the person → Edit → Add Insights. This is saved in access.json by their work e-mail, and Check access explains it.
- New: UR-55, SR-62, TC-RIN-01…TC-RIN-04 (TC-RIN-04 UAT), DF-1576, DF-1577, SM-765, LIM-713. Amended: REC-05, REC-13, TC-REC-13.

PR #253 by ponkritz.

## v21.26.0 — 2026-12-18

**Broadcasts: links and tasks for a few people** (BRD-13…BRD-20; product owner, 18 Dec 2026)
- A broadcast can carry up to three links, each a page of the app or an https:// web link, shown as buttons after the message.
- Assign to people makes a broadcast a task shown only to them. It pops up once each time they open the app, the way the PI review reminder does, and stays at the top of every page, without Dismiss, until they mark it as done.
- Mark as done saves the person's own name and time to Git; it needs no right and changes nothing else. The Done column shows who is done. Once everyone is done, the broadcast is Completed and gone.
- BRD-05, BRD-07, BRD-08, BRD-10 and BRD-11 are amended. New: TC-BRD-10…TC-BRD-13 (TC-BRD-13 UAT), DF-1573…DF-1575, SM-763, SM-764, LIM-712.

PR #252 by ponkritz.

## v21.25.0 — 2026-12-18

**Interoperability counted by document titles again** (QV-104, QV-36; product owner, 18 Dec 2026: "Let's go back to How it was for IOCC")
- Interoperability, and a custom stream Like Interoperability, are counted as before 17 Dec 2026, whatever the query (flat or a tree query): each document's Title gives its release; Completed when a Release Notes (a Title with Release Notes or Notes) or a Verification Report is signed in the month, Supported when a Release Plan, Release Notes or Verification Report is.
- The IOCC release tree is removed: its Releases view, the QA/QE-signature rule, the lowest (versioned) Release or Folder rule, the container naming and the Compliance Certification and Artifact Review exclusions (QV-90…QV-96, QV-98…QV-100 and QV-103 retired; TC-QV-75, TC-QV-77…TC-QV-81, TC-QV-83…TC-QV-85 and TC-QV-93 retired, TC-QV-94 added; DF-1572, SM-762, LIM-711).
- Clinical Platform keeps its release tree unchanged.

PR #251 by ponkritz.

## v21.24.1 — 2026-12-18

**Dependencies**
- Updated within the existing ranges: electron 44.13.0 → 44.13.2, sax 1.6.2 → 1.8.1.
- Still not fixed upstream: glob 7.2.3 (GHSA-c6wh-w8c3-cv3g, moderate), used only by the desktop installer tooling (electron-builder 26.18.0 → @electron/asar 3.4.1, rimraf 2.6.3); electron-builder's latest release still pins @electron/asar 3. Build-time only; not in the web app or the installed desktop app.

PR #250 by ponkritz.

## v21.24.0 — 2026-12-17

**Added**
- **Broadcasts** — an Admin or the Tool Owner adds a notice for the team in Admin → Pages & reports → Broadcasts: a plain-text message (up to 300 characters), Info or Warning, a start date (today) and a number of days (7 by default, 1 to 30), and an audience (everyone, or some roles). It is saved to Git (`broadcasts.json`) with who added it and when, and everyone in the audience sees it at the top of every page from its start day — newest first, at most three and ＋n more — until its last day, when it goes by itself. Each person can Dismiss it for themselves; End now and Remove stop it earlier, each asking first. A new right, “Broadcasts: add, end and remove notices shown to the team” (permissions 16), is given to Tool Owner and Admin, also in an older roles file. The message is shown as text only; people see a new broadcast when they next open the app or load from Git (BRD-01…BRD-12, UC-57, UR-54, SR-61; LIM-705).

DF-1560…DF-1563, SM-760, SM-761 (R-04, R-13, R-16); TC-BRD-01…TC-BRD-09.

PR #249 by ponkritz.

## v21.23.1 — 2026-12-17

**Fixed**
- **Interoperability from a release tree: a release is the lowest Release or Folder whose title holds a version** — on production the lowest Release items were product containers ("Image Guided Therapy: IGT Systems", 247 documents) and the real releases Folders below them, so containers were still listed and counted; now a Release without a version in its title is a container, the versioned Release or Folder below it is the release (the lowest wins), and documents under no versioned Release or Folder are named in one data issue line. **Compliance Certification is not counted** — everything under a Compliance Certification item is ignored (tree and title rule), and **Artifact Reviews are no longer documents** — only Documents and Artifacts count (QV-103; changes QV-36, QV-90, QV-98, QV-100).

DF-1549; KB-346, LIM-699; TC-QV-93.

PR #248 by ponkritz.

## v21.23.0 — 2026-12-17

**Added**
- **A button on Home for a page** — ＋ Add page and Edit the page have **Show a button on Home** and a **Button label** (empty: the page name); Home shows those pages as buttons in a new first tile **Quick links**, in the menu's order, for everyone who may open the page, and Home's head has **＋ Add page…**, which opens Add page with the box ticked. Saved with the page's place in `menu-layout.json`; unticking, hiding or deleting the page removes the button; an older app version drops it when it saves the menu (PGB-40, NAV-60, NAV-61, LIM-710).

DF-1570, DF-1571; TC-PGB-31, TC-NAV-60.

PR #247 by ponkritz.

## v21.22.0 — 2026-12-17

**Changed**
- **Everything on My dashboard follows Assigned to = Me** (product owner, 17 Dec 2026) — every block of your own on My dashboard shows only the rows whose person field names you, the person using the app: Azure DevOps work and queries by Assigned To, the Time Writing hours, capacity and historical hours by Team member, table pages and the Tool Validations master list by an Assigned To, Assignee or Owner column; matched by work email or name, any case, resolved when the page is drawn and never stored in the block, so the same block shows each person their own rows. The block, its KPI tile, the block editor's preview, the drill-down and the exports read the same rows; ⓘ says "Only yours: … (n of m)." (MYD-37, MYD-39, MYD-40).
- **Team-wide sources say so** — a source with no person field (Releases per stream, Completed releases, Pulse Check · Counted releases, KPI tracker values, Windchill exports, the expiry list) keeps all its rows and shows "Team-wide: this source has no Assigned To" (MYD-38). Custom dashboards, On-Demand Dashboards, PI Review's Summary dashboard and other pages are unchanged.

**Added**
- **Tabs of your own on My dashboard** (product owner, 17 Dec 2026) — **＋ Add tab…** adds a tab after Overview (at most 8); on each tab you add Insights (the blocks of My dashboard, up to 20 per tab, with the same Assigned to = Me rule); the page's ⋯ renames, moves or removes the open tab; My dashboard opens again on the tab used last. The tabs are kept with your own personal views, never in a default for everyone, and nobody else sees them in the app; an older version keeps them (MYD-41…MYD-44).

DF-1545, DF-1546, DF-1547, DF-1548, SM-752, SM-753, LIM-696, LIM-697, LIM-698; TC-MYD-22…TC-MYD-25.

PR #246 by ponkritz.

## v21.21.0 — 2026-12-17

**Added**
- **Pulse Check — this period against another** — in every period (Month on the Releases tab; Quarter, Half-year, Year, PI and Date range after the period table) the panel **Completed and Supported · {period} vs {period compared with}**: per stream and for All streams, this period's Completed and Supported releases as columns beside the other period's, with a Table view of the numbers and the change (Δ and %, “—” against 0). **Compare with** offers **Previous period** (default, the period table's own comparison) and **Same period last year** (the same months, the same days with 29 February as 28 February, a PI the one a year earlier by its dates), remembered per person (personal views `pulse-compare`). The counts are the period table's; streams not counted are greyed and left out of All streams; ⓘ names both periods with their dates. The chart is loaded on demand (QV-101, QV-102).

DF-1543, DF-1544, SM-751, LIM-695; TC-QV-91, TC-QV-92.

PR #245 by ponkritz.

## v21.20.1 — 2026-12-17

**Fixed**
- **Interoperability: only "Release Notes" is a Release Notes** — a document counts as a Release Notes only when its Title (in a release tree: its Title, else its Type field) holds the words **Release Notes** or Release Note, case ignored, with spaces, hyphens, underscores or nothing between them ("Release-Notes", "ReleaseNotes 2.1"). A title with only the word Notes ("Gateway Meeting Notes", "Test Notes", "Patch Notes") no longer completes a release, and a bare "Notes" is no longer cut from a release's name. Verification Report and Release Plan are read as before. **Note:** a Release Notes titled without those words, e.g. "Mobile Release 2.3.1 - Notes", no longer counts, so a Completed count can drop; rename such a document or set its Type field to Release Notes (QV-36, QV-98).

DF-1533; LIM-680; TC-QV-21, TC-QV-83.

PR #244 by ponkritz.

## v21.20.0 — 2026-12-17

**Added**
- **Release pages by PI and Date range** — every Release page (Digital Platform, Clinical Platform, Interoperability flat or as a release tree, Content / Model Releases, Service Platform, ECP, the other Windchill pages and the custom streams) offers **Show: Selected month / PI / Date range / All months** in its source bar, with Pulse Check's PI picker (Use the PI's dates) and From / To fields. With a PI (its months, by the 15th-day rule, as the PI deck) or a Date range (by UTC day; it starts as the header month) the tiles, the Releases table and its Counted as column follow the period, with the same numbers as Pulse Check; Clinical Platform's tiles follow it too. ⓘ What was counted names the period and its rule. The choice is remembered per page in this browser; Selected month stays the default (QV-84, QV-85, QV-86; QV-71 and QV-72 changed).

**Changed**
- Pulse Check's PI picker and From / To fields are now shared with the Release pages (one set of controls and rules).

**Known limits**
- The Tool Validations page keeps the header month (LIM-693); the choice is kept in this browser only, All months keeps the tiles on the header month and entered counts are not part of a period (LIM-694).

DF-1539, DF-1540, DF-1541, DF-1542, SM-749, SM-750; TC-QV-86, TC-QV-87, TC-QV-88, TC-QV-89, TC-QV-90.

PR #243 by ponkritz.

## v21.19.1 — 2026-12-17

**Dependencies**
- Updated within the existing ranges: electron 44.12.2 → 44.13.0, vite 8.4.3 → 8.4.4 (rolldown 1.4.0 → 1.5.1), sax 1.6.1 → 1.6.2, yargs-parser 22.0.0 → 22.0.1.
- Not fixed upstream: glob 7.2.3 (GHSA-c6wh-w8c3-cv3g, moderate — an absolute `ignore` pattern is bypassed when the root path contains braces) is used only by the desktop installer tooling (electron-builder 26.18.0 → @electron/asar 3.4.1, rimraf 2.6.3); no patched 7.x exists and electron-builder's latest release still pins @electron/asar 3, so it stays until electron-builder moves to @electron/asar 4. Build-time only; not in the web app or the installed desktop app.

PR #242 by ponkritz.

## v21.19.0 — 2026-12-17

**Added**
- **Simple table** — a new chart type that lists the rows themselves with the columns you tick on the Data tab (in the order ticked, ↑ ↓ to reorder; nothing ticked at first: Save asks to choose at least one column), the chart's own Filters, an optional Sort by / Order and Row limit (1…10,000), shown in the shared table with search, Filter by column, sort, Columns and Export, on the Insights tab, On-Demand Dashboards, My dashboard and PI Review → Summary (CHT-84…CHT-88). As a PI Review slide it shows its first 50 rows; it is refused over the Time Writing hours (CHT-89). An older app version drops a Simple table when it saves (LIM-692).

DF-1538, SM-748; TC-CHT-73…TC-CHT-79.

PR #241 by ponkritz.

## v21.18.1 — 2026-12-17

**Fixed**
- **Interoperability from a release tree: the lowest Release item is the release** — a big Release item holding other Release items (and hundreds of documents) was listed and counted as a release; now only a Release item with no Release below it is a release, so the Release page, Supported / Completed, "n of m", Pulse Check, the dashboard data sources, the Monthly pack and the PI Review Meeting count only the lowest Releases. Documents directly under a Release that holds other Releases are not counted and are named in the data issues. Clinical Platform is unchanged (KB-345, QV-100, QV-90).

DF-1537; KB-345, LIM-680; TC-QV-85.

PR #240 by ponkritz.

## v21.18.0 — 2026-12-17

**Changed**
- **Interoperability from a release tree: naming patterns** — the stream's Release naming patterns (built in: Conformance Verification, Test Tools; a custom stream Like Interoperability its own) now also name the releases of a release tree by the Release container's title, keeping the container's version so two containers of one pattern stay two releases; the Release type stays the Area Path's, the pattern's group only when the Area Path has none; a title no pattern fits is named as before (QV-99, QV-55, QV-90, QV-98).

**Fixed**
- **One name per release** — a release of the tree is shown under the same label, its Release type in front ("Core Mobile 2.3.1"), on its Completed and Supported rows in Pulse Check, the dashboard data sources and the Monthly pack, where the Completed row showed "Mobile 2.3.1" (KB-344, QV-99).

DF-1536; KB-344, LIM-691; TC-QV-84.

PR #239 by ponkritz.

## v21.17.0 — 2026-12-17

**Added**
- **Features closed in the PI, per person** — PI Review → Summary's table Review completion by person has the column Features closed in the PI: each person's own Features (Assigned To, not Closed By) whose Closed Date is a day from the PI's start to its finish (UTC days), shown by default and hidden with Columns, with the sum of the people shown in the Total row; a count opens a pop-up listing those Features (ID linked, Title, Closed Date); "—" while the PI's dates are not known. The people source of the Summary dashboard has the number field Features closed in the PI, for blocks and slides (PIS-19; LIM-688, LIM-689).

DF-1534; TC-PIS-27.

PR #237 by ponkritz.

## v21.16.0 — 2026-12-17

**Changed**
- **Learnings and Struggles of every reviewed Feature in the PI Review Meeting** — the Learnings, the Struggles, Learnings and Struggles per person and Topics for discussion slides (HTML deck and .pptx) are no longer limited to the Epics tagged to a team: while General / Misc is not included, a reviewed Feature under an Epic in no team (or with no Epic) still gives its Learnings and Struggles there, and its person gets a slide there; every other slide still leaves it out, a scoped Review keeps its scope (PIR-297; changes PIR-45, PIR-199, PIR-246, PIR-247, PIR-276).

DF-1535, DF-1266; LIM-690; TC-PIR-407.

PR #238 by ponkritz.

## v21.15.0 — 2026-12-17

**Added**
- **PI Review → Summary is a dashboard** — the Insights panel is now the Summary dashboard: ＋ Add block… offers the block types of My dashboard over every data source of the app the viewer may see (On-Demand table pages, Time Writing hours, Azure DevOps work, capacity, KPI tracker, historical hours, Windchill exports, Azure DevOps queries, besides the people rows, Tool Validations and releases; no personal My view), with the registry's role rules (PIS-14). The blocks show the chosen PI by default — every month its dates touch, the release sources on the PI's days (PIS-13), a block with a Date column on the PI's days as its slide, the sources kept per month by whole month (LIM-687) — and Year / Quarter / Month change it for the viewer, not saved (PIS-15). Any block can be marked as a slide of the PI Review Meeting with its topic and page (PIS-16), worked out at the build with the builder's rights; the KPI tracker is read for it (PIS-17). Existing Insights stay unchanged in the same file; the same rights; an older app version drops the blocks over the new sources (PIS-18, LIM-685; LIM-686 for the .pptx).

DF-1530, DF-1531, DF-1532; R-76, SM-746, SM-747; TC-PIS-22…TC-PIS-26.

PR #235 by ponkritz.

## v21.14.0 — 2026-12-17

**Changed**
- **Completed is not also Supported in the dashboard release sources** (QV-97; MYD-17 and QV-77 changed): in My dashboard's and the PI Review Insights' data sources **Releases per stream** and **Pulse Check · Counted releases**, a release (or tool) Completed in the dashboard's period no longer also has a Supported row in it, so a table of Completed, Supported and Total per stream counts it once (before, DP's and Interoperability's Completed releases were counted as Supported too). It applies to DP, CP, Interoperability (title rule and release tree), custom streams Like Interoperability and Tool Validations; over a period, a release Supported in October and Completed in November is Completed only; over October alone it stays Supported. Counts an Admin entered and the Windchill exports' releases stay as they are. The Release pages, Pulse Check, the Monthly pack, the PI Review Meeting and Tool Validations' Current Month Status keep counting a Completed release as Supported too. The sources' ⓘ notes say so.

DF-1526; LIM-682; TC-QV-82 (new), TC-QV-61 (changed).

PR #231 by ponkritz.

## v21.13.4 — 2026-12-17

**Fixed**
- **PI Review Insights: the PI's last month is no longer missing** — the release sources of the Insights (Releases per stream, Completed releases per stream per month, Pulse Check · Counted releases) are built for every month the PI's dates touch, each counted only on the PI's own days, in the Insights panel of PI Review → Summary and in the meeting's Insight slides; a PI ending on 9 Dec now shows its releases of 1–9 Dec under December, and none of 10 Dec on. Other uses of the PI's months are unchanged (PIS-13, KB-341).

DF-1528; TC-PIS-21.

PR #234 by ponkritz.

## v21.13.3 — 2026-12-17

**Fixed**
- **Interoperability from a release tree: Completed again by the Release Notes or Verification Report** — since the release-tree rule a release was Completed only when every work item under it was QA/QE-signed, so Interoperability showed 0 Completed (KB-343). A release is now Completed when its Release Notes or Verification Report (by its Title, as the title rule, else its Type field) has a QA/QE signature, the first of those deciding the month (also by Date range and a PI's dates); only Documents, Artifacts and Artifact Reviews count as documents (Tasks, Bugs and other types are ignored for Supported, "n of m" and the unsigned list); each release carries its Type of Release from the Area Path — the Releases table's Release type column, Pulse Check's Counted releases and the release's name (QV-98; changed QV-90, QV-92, QV-93, QV-96).

DF-1520, DF-1521, DF-1525, DF-1533; LIM-680; TC-QV-75, TC-QV-79, TC-QV-81, TC-QV-83 (TC-QV-76 retired).

PR #236 by ponkritz.

## v21.13.2 — 2026-12-17

**Fixed**
- **CI: the End-to-end jobs no longer stop before the tests** — the runner's Microsoft package repository answered 403, so installing Chromium failed on every pull request; both End-to-end jobs now drop that apt source first (KB-342, CI-12).

PR #233 by ponkritz.

## v21.13.1 — 2026-12-17

**Changed**
- **Stream name: Service Platform** — the stream S&S IT is shown as **Service Platform** everywhere the app shows a stream's name: the Release Details menu and Home, its export page (title, ⋯, ⚙, import and Background jobs), Pulse Check (Supported summary, Windchill exports, Counted releases, Year chart, Streams not counted and its note), Content / Model Releases' texts about the export, Admin → Streams (the custom-stream rule "Like Service Platform — Windchill path"), the Monthly pack, the PI Review Meeting (HTML deck and .pptx) and the Insights' Stream column. The note "Not counted (Streams filter): …" now names every stream by its shown name (STR-15).
- **Nothing stored changes** — "S&S IT" stays the key: the Windchill export is still imported and matched under the name "S&S IT" (or starting with it), and settings and files in Git, the Monthly pack line Serviceability, Streams not counted, pins and the PI Review Meeting's streams keep it. No migration. An export named "Service Platform …" is not the stream's, and adding or renaming a custom stream to "Service Platform" is refused. A CSV export now shows "Service Platform" in a Stream column; files made before keep "S&S IT" (STR-15, LIM-683).

DF-1527, SM-744, LIM-683; TC-STR-17, TC-STR-16.

PR #232 by ponkritz.

## v21.13.0 — 2026-12-17

**Added**
- **Interoperability counted from a release tree** (QV-90…QV-94): when the Interoperability connection's query is a tree query (FROM WorkItemLinks), each Release container is one release; Supported = a QA/QE signature under it in the month (Clinical Platform's rule); Completed = every document under it (all work items except folders and nested Release containers) QA/QE-signed, in the month the last of them got its first signature. The Release page's tiles and ⓘ What was counted name the rule in use, its Releases table lists the Release containers with Documents signed "n of m", and Pulse Check, the Monthly pack, the PI Review Meeting and Insights follow. A flat query keeps the title rule; a custom stream Like Interoperability with a tree query is counted the same way. Tasks, Bugs and Artifact Review items the tree query returns under a release count as documents too.
- **Counted as for Interoperability from the tree** (QV-95): as on Clinical Platform, the Releases table shows Counted as and the Completed / Supported tiles filter it; Pulse Check's Counted releases rows link each Release container by its ID.
- **Date range and PI days for Interoperability from the tree** (QV-96): with Pulse Check's Date range (or a PI's own dates) a tree release is Supported by a QA/QE signature on a day of the range and Completed when its last document's first signature is, by UTC day, as Clinical Platform.

DF-1520, DF-1521, DF-1522; LIM-680; TC-QV-75…TC-QV-81; DF-1525.

PR #229 by ponkritz.

## v21.12.0 — 2026-12-17

**Changed**
- **Tool Validations: no dropdowns by default; the calculated columns stay** — the master list's starting columns have no list of values: **Is Tool Validated** and **AI Tool?** are text columns (any text, typed in a text box, never marked "Not in list"), with the same ids so saved values match. The calculated **Validation Status**, **Upcoming PRR** and **Source** (and the hidden Status, Current Month Status and Added in) are back in the starting set, as before TVL-59. A list whose columns were saved keeps them (LIM-660) (TVL-61; TVL-44, TVL-48, TVL-49, TVL-59, TVL-60 amended).
- **Setup → Columns → Remove the value lists…** — shown while a column is a list of values: asks first, naming each list column, then makes every list column a text column for everyone in one save; every tool keeps its value, the aliases go (LIM-681), calculated columns are not changed (TVL-62).
- **Edit mapping… never offers a calculated column** — not even the Validation Status override: a calculated column always shows what the app works out. A value a source wrote into one before is ignored and leaves the file at the next save, as does a stored mapping of a calculated column; a status an owner typed in Edit still wins (TVL-63; TVL-47, TVL-48 amended).

DF-1523, DF-1524; TC-TVL-71…73 (TC-TVL-41, 43…46, 69, 70 amended); LIM-681 (LIM-660 amended).

PR #230 by ponkritz.

**Changed**
- **Tool Validations: a compact page** — the month's counts are compact tiles (**Validations in {Month}**, **Completed**, **Supported** — the number and a short label) in the page's header row beside ↻, ⋯ and Publish, on every tab; the sentence under each tile and What was counted are in one **ⓘ What was counted** next to them. On the **Master list** the note "Tools from Azure DevOps are changed there…" and the due date highlight legend moved into the panel's ⓘ Info (the legend also for the Validation expiry table), and the table's controls — All / In source, search, Reset filters, Filter by column, Group by, Columns, Wrap text, Export — share one wrapping line. The **Expiry list** tab is tidied the same way: no tiles above the table — the counts are on its Status filter (Overdue (n), Due soon (n), No due date (n)) and, with their meaning and the window's last day, in the table's ⓘ — and the window "Expiring in the next N days", the filter, search and the table's controls share its line. Counts, filters and permissions are unchanged (TVL-64; TVL-08, TVL-14, TVL-23 amended).

TC-TVL-74 (TC-TVL-03, 07, 09, 19 amended). UI exception: KPI tiles in the header row and their hints in ⓘ (UI-STANDARDS §1, §9), named in TVL-64.

PR #230 by ponkritz.

## v21.11.0 — 2026-12-17

**Changed**
- **Tool Validations: the status of a tool with no due date** — the product owner's rule (17 Dec 2026) replaces the assumed New validation (OI-28 closed): a tool with no Last Validation Date and no due date is **Validation In-Progress** when it comes from the Tool List [TFS] source (also when it is no longer in the query, and when it is in another source too), and **Need Info** when it comes from other sources only or was added by hand. This applies to a calculated Validation Status column (a value from a source or typed by an owner still wins) and to the Insights field **Status** of the Tool Validations master and expiry lists — a dashboard filter saved on "No due date" for that field no longer matches. The **Expiry list** keeps **No due date** as its grouping (tile, filter, Status column, Export) and shows the status beside it; the PI Review Tools slide keeps its No due date tile and slice. The Validation Status list of the starting columns and the statuses offered in Edit are now Overdue, Due soon, Later, Validation In-Progress and Need Info; a "New validation" saved before is still shown as it is, not marked Not in list (TVL-60; TVL-48, TVL-18, TVL-59 amended; LIM-662).

DF-1275; TC-TVL-70, TC-TVL-45, TC-TVL-69.

PR #228 by ponkritz.

## v21.10.0 — 2026-12-17

**Added**
- **Pulse Check → Period: PI and Date range** (QV-80…QV-83): besides Month, Quarter, Half-year and Year, Pulse Check counts the releases of a **Date range** (From – To, by the UTC day of each stream's own counting date, each release once over the range, against the same number of days just before) or of a **PI** (the PIs and their dates from the Time Writing iteration tree; a PI counts its months as the PI Review Meeting's Releases in the PI does, against the previous PI; **Use the PI's dates** counts its exact days as a Date range). The Counted releases table and its Export follow the period. The choice is kept per person; Month stays the default. Limits: LIM-670…LIM-674.

DF-1480…DF-1489, SM-740…SM-744; TC-QV-65…TC-QV-69.

PR #227 by ponkritz.

## v21.9.1 — 2026-12-17

- **Content / Model Releases: a month without a Windchill release is one quiet line** (CMR): "No Windchill release in {month}." with the steps, the most common folders and the months with releases behind ⓘ Why no release; a folder setup problem still shows the warning with its steps.

PR #226 by ponkritz.

## v21.9.0 — 2026-12-17

**Added**
- **Pulse Check · Counted releases as a data source** — My dashboard's blocks and PI Review's Insights can read the rows of Pulse Check's Counted releases table, month by month over the period: Stream, Counted as, Release, Release type, Month, Date, Source, Data from, State, ID, Documents, Details, Counted (your own Streams not counted; the rows stay), Entered by an Admin and Release key. The rows are those of the Month tab's table, not counted again; a Count for one month is the month's Completed and Supported numbers. A quarter is the sum of its months: a release counted in two months has two rows — a Distinct count of Release key counts it once (LIM-661). Same rights as the other release sources; nothing new is read or written (QV-77; MYD-22 and PIS-01 changed).

DF-1460, SM-720 (re-assessed); LIM-661; TC-QV-60, TC-QV-61.

PR #224 by ponkritz.

## v21.8.0 — 2026-12-17

**Added**
- **Release pages: which releases make up Completed and Supported** — on Digital Platform, Clinical Platform, Interoperability and custom "Like IOCC" streams the Releases table has a **Counted as** column (Completed, Supported, or Listed only — not counted with a short reason), worked out from the same counting as the tiles, so its Completed rows equal the Completed tile and its Completed and Supported rows the Supported tile; it is exported with the table. Clicking the **Completed** or **Supported** tile shows only those rows ("Showing: Completed · Clear"); a counted release without a row of its own in the list is named under the table. Requirements, test cases and the guide follow in their own change (backlog).

PR #225 by ponkritz.

## v21.7.0 — 2026-12-17

**Changed**
- **Tool Validations: no calculated column by default** — the master list's starting columns have no calculated column: **Validation Status** is a list of values (Overdue, Due soon, Later, New validation), **Upcoming PRR** a date and **Source** a text; Status, Current Month Status and Added in are no longer in the starting set (they can still be added as calculated). **Setup → Columns → Edit…** now changes a column's type (text, list, date, number or calculated with its value) for the Tool Owner and the co-owners, except the columns that show a tool's own field; values the new type cannot hold are cleared in the same save after a confirmation. Validation Status and Source can be removed; Upcoming PRR stays. The Expiry list, the due dates, New validation, the Insights fields and the PI Review Tools slide are worked out from the tools' data as before. A list that stores its columns keeps them exactly (LIM-660) (TVL-59; TVL-44, TVL-45, TVL-47, TVL-48 amended).

DF-1450, DF-1272, DF-1275; TC-TVL-69, TC-TVL-41…45.

PR #223 by ponkritz.

## v21.6.1 — 2026-12-17

- **Tool List [TFS] in the Master list's Source column** (TVL-57): the column, its Export and the sources named in a tool's details now show the built-in source as Tool List [TFS], as the tabs and slides already do; nothing stored changes.

PR #222 by ponkritz.

## v21.6.0 — 2026-12-17

**Fixed**
- **A renamed connection can no longer empty the Tool Validations master list** — renaming the Tool List connection so that its name no longer started with "Tool Validations" took it out of the stream without a word; the Validation Documents connection was then read as the tool list, and the automatic append marked the tools "Not in source now", removed tools in no other source and saved that to Git (KB-339). Now the connection editor asks first, in a pop-up that says what will happen, whenever a save would take a connection out of its stream, move it to another one or change a role; Cancel saves nothing (CON-153). The master list remembers its Tool List connection: when the Tool Validations query is read from another connection, nothing is merged and nothing is written to Git, and a notice says why and how to resolve it — rename the connection back, or a Tool Owner or co-owner confirms the new one with **Use this connection as the Tool List…** after its preview (TVL-55). A list saved before this version is merged by itself only while the fetched data still holds every tool of the list (TVL-56). A list that was already emptied is not repaired: restore `tool-validations.json` from its history in the Git data repository (KNOWN-ISSUES, KB-339).
- **Stream mapping shows every connection of a stream, with its role** — CP: Release tree, Names, Other; Tool Validations: Tool List, Validation Documents, Not used; the other streams: Stream query, Other — instead of one row per stream with the further connections under Other views below a notice saying only you see them (KB-340, CON-154). Other views marks a row that is shared with everyone; a stream's connection is removed from its Stream mapping row, and the confirmation names what the stream reads afterwards (CON-155).

LIM-659 (the guard knows the connection by its id, not its query; an older app is not guarded; Add query, Clone and Add connection are not asked about; connections are still tied to streams by name).

PR #216 by ponkritz.

## v21.5.0 — 2026-12-17

**Changed**
- **Tool Validations: each other source is a tab of its own** — the tab **Tool List [Other Source]** and its row of source sub tabs are gone: every other source (another Azure DevOps query, a Windchill export, a manual list — e.g. Tool List [NPSS], Tool List [Windchill], ALM) is a **top tab named after it**, in the order the sources were added, after Validation Documents [TFS] (Tool List [TFS] with one query) and before the owners' tabs and Setup; each keeps its **Table** and **Source** sub tabs. A browser tab that remembered Tool List [Other Source] opens the source it had open (else the first source, else the Expiry list). A new source cannot take the name of another tab ("The page already has a tab named …"); the name "Tool List [Other Source]" is free again. No change to `tool-validations.json`, the merge or the rights (TVL-58; TVL-51 retired; TVL-14, TVL-52, TVL-54 amended).

DF-1440 (new), DF-1300, DF-1301, DF-1302, DF-1304, DF-1305, DF-1306 (dated notes); TC-TVL-68 (new, UAT, replaces TC-TVL-48); TC-TVL-09, TC-TVL-49, TC-TVL-51, TC-TVL-52, TC-TVL-53 amended.

PR #220 by ponkritz.

## v21.4.0 — 2026-12-17

**Changed**
- **Feature ID and Epic ID in PI Review** — the Features table of PI Review heads its ID column **Feature ID** and shows **Epic ID** beside Epic (right-aligned, a link to the Epic). In the PI Review Meeting each Epic bullet of a team divider reads "#110 Audits" (General / Misc by Epic ID, "No Epic" last), Topics for discussion names each Feature of a point as "#204 Title" (every Feature of a grouped point), and a Feature slide's Epic fact reads "#110 Audits" — the same in the HTML file and the .pptx, where {Epic} now carries the ID, also in an uploaded template. The CSV / Excel export of the Features table now heads its first column Feature ID (was ID) and adds Epic ID (PIR-296; changes PIR-04, PIR-44, PIR-246, PIR-247, PIR-283).

DF-299, DF-652, DF-1132, DF-1355; TC-PIR-406.

PR #221 by ponkritz.

## v21.3.0 — 2026-12-17

**Changed**
- **Stream names: Digital Platform, Clinical Platform, Interoperability** — the streams DP, CP and IOCC are shown under their full names everywhere the app shows a stream's name: the Release Details menu (sorted by the shown name, so the three entries moved), Home, the Release pages and their pop-ups, Pulse Check, the Dashboard, Admin → Streams, Role rights, the Monthly pack setup (the default line IOCC is named Interoperability), the PI Review Meeting (settings, HTML deck and .pptx; Content is shown there as Content / Model Releases) and the Insights' Stream column (STR-11, STR-14).
- **Nothing stored changes** — DP, CP and IOCC stay the keys: settings and files in Git, saved filter values and colour pins, pins, the Feature title prefix, connection, view and preset names, queries and path rules. No migration; an earlier app version reads the same setup (STR-12). A CSV export now shows the full names in a Stream column: a script that looks for "DP", "CP" or "IOCC" there must be adapted.
- **The new names claim nothing** — a connection, Other view or export named "Digital Platform …" is not taken as the stream's (name it "DP …"); a custom stream already saved under one of the three names keeps working, with a note to rename it; adding or renaming a custom stream to one of them is refused with the reason (STR-13).
- **Tool Validations: the built-in source is shown as "Tool List [TFS]"** — in the Sources column, Setup → Sources and its pop-ups, the PI Review Meeting's Tools per source and the Insights field Sources; `tool-validations.json` is not changed, a name stored differently is shown as stored (TVL-57).

LIM-600, LIM-601.

PR #215 by ponkritz.

## v21.2.0 — 2026-12-17

**Added**
- **Pulse Check → Counted releases** — one table with every release behind Pulse Check's Completed and Supported counts, all streams together, one row per release and kind, below the counts of the Releases and Current month releases tabs and of the Quarter / Half-year / Year view. The rows come from the same functions that count, so per stream they add up to the numbers on the page; a count an Admin entered for a month without data shows as rows marked “(entered by an Admin)”. Columns: Stream, Counted as, Release (with a link where the data has one), Release type, Date, Month, Source, Data from, State, ID, Documents, Details and Counted; Export (Excel / CSV, formulas neutralised), search, sort, Filter by column, Group by and Columns as in every table. Streams not counted stay listed, greyed. Nothing new is read from Azure DevOps or the on-premises servers (QV-75, QV-76).

LIM-617, LIM-618; OI-51.

PR #217 by ponkritz.

## v21.1.0 — 2026-12-17

- **PI Review Meeting: Still open on the team divider and the Closure slide** (PIR-295): each team divider shows **Still open**, the team's Features in the PI that are not Closed / Done and not carried forward, and names the Features closed outside the PI's dates; the Closure slide has a Still open column per team and for All teams, so In the PI is explained by Closed, Carried forward and Still open.
- **Improvements and AI initiatives hidden by default** (PIR-281, PIR-287): the two list slides no longer show in the default deck; map the Epics with Per-Epic slides (or show the two kinds again in the Slides list). A setup saved with Use the default flow before keeps its own choice.
- **The Epics on a team divider as a bulleted list** (PIR-283), one Epic per line, instead of one comma-separated line.
- **Per-Epic slides list every Feature of the Epic that was in the PI** (PIR-291): closed and moved ones included, also for an Epic outside the teams (General / Misc), with a **Created** column, sorted oldest to newest.

PR #219 by ponkritz.

## v21.0.0 — 2026-12-17

**Changed**
- **The PI Review Meeting has a new default flow** — a team that never saved its Meeting presentation now gets: Title, Agenda, for each team its **divider** and its **Releases** slide, **Closure**, Topics for discussion, Tools, Risks, **Improvements**, **AI initiatives**, the Per-Epic slides set up, and the Action list. Every other slide (Features per team, Summary, the executive slides, Sections per person, Learnings and Struggles per person, Insights, the question slides with Focus areas, …) is still there but **hidden by default**: tick Show in Edit meeting presentation… → Slides, or show it for one PI in Conduct. **A team that saved its Meeting presentation keeps its order and its hidden slides**; the new slides are added to it, shown, and can be hidden there (PIR-281, PIR-282, PIR-288).
- **Team dividers of their own** — a slide per team with its name, its Epics and one count, In the PI; **Show the counts on team dividers** swaps it for the four counts. They no longer depend on Sections per person (PIR-282, PIR-283).
- **Topics for discussion** takes the Learnings of the Features whose advice shows Learnings and the Struggles of those whose advice shows Struggles; Additional Remarks are no longer on it (PIR-246, PIR-247).
- **Teams, not Groups** — the meeting and its setup say Team / Teams (Admin → PI Review setup → Teams, Edit teams…); nothing stored is renamed and General / Misc keeps its name (PIR-292).
- **Tools slides** — the tools per source as a pie with count and share, an expiry status pie, the expiring tools per source, and a Source column for each expiring tool; shown after Topics for discussion (PIR-293, PIR-294).

**Added**
- **Releases per team** — pick each team's streams in Edit meeting presentation…; its slide shows Completed and Supported in the PI per stream, counted as Releases in the PI counts them (PIR-284, PIR-285).
- **Closure slide** — per team and for all teams: Closed in the PI and Carried forward (PIR-286).
- **Improvements** and **AI initiatives** as two slides (PIR-287).
- **＋ Add action… under every slide in Conduct** — adds to the one Action list, saved with Save actions to Git (PIR-289).
- **Per-Epic slides** — any Epic with a slide title: every Feature of the Epic in the meeting with State, Assigned To and Moved to (PIR-290, PIR-291).

Limits: LIM-596…LIM-599. DF-1353…DF-1364, SM-698…SM-703; TC-PIR-385…TC-PIR-393, TC-PIR-395…TC-PIR-404.

PR #218 by ponkritz.

## v20.7.0 — 2026-12-16

**Added**
- **Group dividers: the tick in the Conduct PI Meeting pop-up** — the pop-up "Check the Agenda and the groups of {PI}" now has the tick **Show the counts on group dividers** under the Groups table, so it no longer has to be looked for in Edit meeting presentation…. It is the same shared setting; **Continue** saves it for everyone before the meeting is built (Cancel changes nothing), and it is disabled with the reason without the right to set up the review form. When Sections per person are hidden in the Slides list, the pop-up says that the deck has no group dividers (PIR-280, PIR-237, PIR-272).

PR #214 by ponkritz.

## v20.6.0 — 2026-12-16

**Changed**
- **Features per group is a pie chart in the PI Review Meeting** — the slide after the Agenda now shows one KPI card **In the PI** and a **pie chart** of the Features per group (one slice per group, count and percentage, legend) beside a table **Group | In the PI | Share (%)** with an **All groups** row; the Created during the PI, Closed and Carried forward columns and bars and the note at the bottom of the slide are gone (HTML deck and .pptx). When fewer than two groups have Features, a fixed sentence replaces the pie (the table stays). The four counts on the group dividers (setting **Show the counts on group dividers**) are unchanged, and its help text no longer refers to the slide. This changes what a shared deck shows, so decks built after this release differ from earlier ones (PIR-279, PIR-98, PIR-108, PIR-109, PIR-116, PIR-272).

DF-613, DF-614, DF-1350; TC-PIR-381, TC-PIR-382.

PR #213 by ponkritz.

## v20.5.1 — 2026-12-16

**Dependencies**

- Updated within the current ranges: `vite` 8.4.2 → 8.4.3, `oxlint` 1.97.0 → 1.98.0, `@types/react` 19.3.3 → 19.3.4.
- Security: added `pnpm` overrides for `semver` 5, 6 and 7 (build-time packages of `electron-builder`) to the patched versions 5.7.3, 6.3.2 and 7.8.6 (GHSA-rfgr-cjwv-66j6, moderate, regular-expression denial of service).
- Still open and not fixable by an override: `glob` 7 through `@electron/asar` (moderate, build time only).

PR #212 by ponkritz.

## v20.5.0 — 2026-12-15

**Added**
- **Your own slides from Insights** — in PI Review → Summary the Insights panel takes the Tool Validations master and expiry lists, the releases per stream, the completed releases and the people of the review as data sources (one source for each Insight, role-gated, read only; PIS-01). An Insight can be ticked **Show as a slide in the PI Review Meeting** with a free **Slide topic** and a **Page** number; Insights with the same topic and page share one slide titled "{Topic} – Pg {n}" (PIS-02, PIS-03). They are the new slide kind **Insights** — after Tools, before Risks, hideable and movable, not in a person's own Review, at most 10 slides (PIS-04), limited to the PI's dates (PIS-06), built with the conductor's rights and kept in the snapshot (PIS-07), in the .pptx as figures tables (PIS-08); Tools, Releases and Summary stay and can be hidden (PIS-09). Rights and the older-app limit: PIS-11, LIM-592.
- **Who conducted** — the first slide of the deck made by Conduct PI Meeting or Download .pptx shows "Conducted by {name}", the person who clicked it (PIS-12).

UR-53, SR-60, UC-56; PIS-01…PIS-12.

PR #211 by ponkritz.

## v20.4.0 — 2026-12-15

**Added**
- **Formula columns in the tables of the Azure DevOps views and the Release pages** — the Source data table of a view (QMS-0025, a stream's query output, another view) and the Releases table of a stream's Release page take the same **Formula column** as an On-Demand table: one formula language and one evaluation (`[Column name]`, + − * /, IF, TODAY(), EDATE, EOMONTH, YEAR, MONTH, DAY, DATE, DATEDIF; OND-145…OND-152), the same Formula field with a preview of the first 3 rows. Those who may set up table defaults add, change and remove the columns in the table's Columns panel (Formula columns…); the formulas are shared with the team, kept as formulas only in the new file `table-formulas.json` of the Git data repository, by the view's id. The column shows after the table's own columns, sorts, is searched and exported (CSV formula-safe); a row that cannot be computed shows "—" with the reason; a formula that is not valid, uses an unknown column or forms a cycle is refused. Nothing is written to Azure DevOps. An older app version does not show the columns (LIM-587); Windchill tables, Tool Validations, My views, Group by / Filter by column on these tables and the dashboards' data sources are not included (LIM-588); a name, description or formula that is an e-mail address or looks like a PAT or token is refused at save and dropped when a file already holds it (QFC-18); two people changing the same column — the later save wins (LIM-590); a date-time is the viewer's local calendar date (LIM-591) (QFC-01…QFC-18, UR-52, SR-59, UC-55).

OI-29, LIM-587, LIM-588, LIM-590, LIM-591.

PR #209 by ponkritz.

## v20.3.2 — 2026-12-15

**Changed**
- **QMS-0025 column colour approved** — the product owner approved the soft tint of the four QMS-0025 columns (`--qms-soft`, `--qms-line`) in UI-STANDARDS §10 / §11; the change-log row no longer reads "Pending" (QV-74).

PR #210 by ponkritz.

## v20.3.1 — 2026-12-15

**Fixed**
- **Release Details entries can be pinned** — Customize menu now lists each stream's entry (DP, CP, IOCC, Content, Tool Validations, S&S IT, ECP exports) and the Other views with a **Pinned** box; a pinned one shows under **Pinned** with the same label and icon and opens the same page. A stream that is not set up is listed as "not set up"; its pin shows once it is. These entries cannot be hidden (MYD-36, MYD-07, NAV-52).

PR #206 by ponkritz.

## v20.3.0 — 2026-12-15

**Changed**
- **My hours has exactly the columns of Team Capacity** — the table of My hours on My dashboard shows every column of Team Capacity's table except Team member (Role, Region, Counted from, the capacity and plan figures, Plan status, the ad-hoc plan, the actual figures, Actual free, Actual status and the ad-hoc actual) in the same order, with the same names, units, colours and tooltips, one row per month (this month on top, then the six months before it). The rows come from the same function and the columns from the same definition as Team Capacity, so the two cannot differ. The tiles Overrun and Ad-hoc planned · recorded stay; the tiles Planned, Recorded and Utilization are replaced by the table (MYD-33, MYD-34, MYD-35, MYD-02, MYD-32; LIM-585).
- **My hours on a narrow screen and for two names** (MYD-33, MYD-34) — the table scrolls sideways inside its panel with the Month column kept in view; a person whose work sits under two Assigned To spellings that Team Capacity keeps apart sees a row for each, the name beside the month; the information text says the Overrun and Ad-hoc tiles count training and NPRA hours that the table leaves out.

PR #208 by ponkritz.

## v20.2.0 — 2026-12-15

**Changed**
- **Tool Validations: Tool List [Other Source] with sub tabs** — the one tab per other source gives way to one tab, **Tool List [Other Source]** (shown only when there is another source), with a sub tab for each source — also one of the category Validation Documents — named after it, in the order added. Inside each source the **Table** (its rows as mapped, opens first) and the **Source** (what it reads from, its category, mapping Guessed / Confirmed, merge state, **Edit mapping…**, **Merge into master list…**, **Remove…**) are two sub tabs; **Tool List [TFS]** and **Validation Documents [TFS]** have the same **Table** and **Source** sub tabs. A table page that is also one of the team's own tabs keeps its entry page under the rows of its Table. A tab remembered from before opens the source's Table. Setup → Sources is unchanged. No data changes (TVL-14, TVL-31, TVL-37, TVL-51…TVL-54).

PR #207 by ponkritz.

## v20.1.0 — 2026-12-15

**Changed**
- **The columns that come from the QMS-0025 board share one soft colour** — in the Releases table of every Release page (DP, CP, IOCC, Content, Tool Validations, S&S IT, ECP, the other Windchill pages and custom streams) the **Time Writing Feature**, **Planned (h)**, **Booked (h)** and **QMS-0025 match** columns have one soft tint on their headings and cells (light and dark theme), and each heading explains it with ⓘ "From QMS-0025 (the Time Writing board)". Row colours, Export, the published pages and the Monthly pack are unchanged; the new colours are the tokens `--qms-soft` and `--qms-line` (QV-74, UI-STANDARDS §10 and §11; LIM-589).

PR #205 by ponkritz.

## v20.0.0 — 2026-12-15

**Added**
- **Columns of the Tool Validations master list are configurable** — the Tool Owner and the list's co-owners add, rename, reorder, hide and remove columns under **Setup → Columns** (text, list of values, date, number or calculated). The list starts with Tool ID, Tool Name, Intended Use, Is Tool Validated, Validation Status, AI Tool?, Last Validation Date, Frequency of Validation, Upcoming PRR and Source (TVL-44, TVL-45). Is Tool Validated offers Validated, Not Validated and Validation In-Progress, AI Tool? Yes and No; a source value outside a list is shown as it is and marked unknown (TVL-49). Upcoming PRR and Validation Status are calculated and a source's value or an owner's replaces them (TVL-48). Edit mapping…, Export and the On-Demand data source follow the columns (TVL-47, TVL-50). A source value outside a list stays as it is and is marked unknown, or is read through the column's aliases (the owners define them, none are shipped); renaming or removing a list value rewrites the tools that have it (TVL-49). Version is hidden in the starting set and shown beside the tool name and in Export; a Tool ID can also be typed text (TVL-34, TVL-44). A tool without a Last Validation Date is a New validation (TVL-48, OI-28).

**Changed**
- **Breaking:** `tool-validations.json` becomes **schema 2** at the first save by this version (an automatic append or merge by an owner included): `columns`, `values`, `mapping.columns` (TVL-46). A schema 1 file is read as before and upgraded then. An older app version **cannot read the list any more** — it shows the list it read last and cannot save it, so it never overwrites the columns. Update every installed app first; one that read the file before the upgrade can still write the old format over it (LIM-583). The master list's saved table views (Version is now hidden) start again from the new columns.

PR #204 by ponkritz.

## v19.15.0 — 2026-12-15

**Changed**
- **General / Misc is optional in the PI Review Meeting** — it is no longer included by default. A tick box **Include General / Misc in the PI Review Meeting** in Admin → PI Review setup → Groups brings it back; until then the deck leaves out its Features (Agenda, Features per group, divider, person sections, Releases per Epic), while the Summary, Review and the confirmation still show them. A named group with no Feature keeps its divider ("People: none") (PIR-97, PIR-270, PIR-275…PIR-278, SET-56, LIM-582).

DF and SM rows and TC-PIR cases follow in the same pull request.

PR #203 by ponkritz.

## v19.14.1 — 2026-12-15

**Documentation**
- **UI/UX check: uniformity, usability, readability**. All 215 UI files on `main` at `93edfda` were read in full and checked in the browser, in light and dark at 1,300 and 390 px. 361 findings merge into 332: 2 Critical, 7 High, 120 Medium and 203 Low. 22 of them block a group of users (keyboard, screen reader, dark mode, phone, high contrast).
- **The report** covers:
  - the status of the 12 known UI problems from 2026-12-12 (none fixed);
  - the shared building blocks whose single fix reaches every page;
  - patterns across pages;
  - gaps in UI-STANDARDS and the skills;
  - decisions for the product owner;
  - ordered recommendations.
- **Files:** the report is `docs/reviews/2026-12-14-ui-ux-review.md`, and the 12 slice reports with the full evidence are in `docs/reviews/2026-12-14-ui-ux-reports/`.
- No code is changed.

PR #202 by ponkritz.

## v19.14.0 — 2026-12-14

**Added**
- **The team's actions in the PI Review Meeting** — the whole meeting (Open PI Meeting on PI Review, Conduct PI Meeting's HTML file and its copy in Git, Download .pptx and the downloads in Conduct) has question → action slides near their topics (Service and capacity, Our objectives, Quality health, Learnings, Risks, Improvements and AI initiatives), then Focus areas for the next PI and the Action list. In Conduct the holders of PI Review Meeting: conduct type the Actions, focus areas and actions under the slides and keep them with **Save actions to Git** in `pi-review-testing/PI-<pi>.json` (what was saved on PI Review Testing shows here); everyone else sees them read only; a deck of your own slides has none. The action slides move and hide in Arrange slides like any section. The Improvements and AI initiatives slide lists the open improvements and AI initiatives, and Conduct offers Record risk…, Record improvement… and Create Feature… under the slides (PIR-255…PIR-260, PIR-262).

**Removed**
- **PI Review Testing** — the preview page, its menu entry and its row in Admin → Role rights are retired now that its actions are in the real meeting; an old link opens PI Review, an access.json that still names it is read without error, and nothing is deleted from Git (PIR-261; PRT-01…PRT-21, UR-50, SR-57 and UC-53 retired).

LIM-575, LIM-576; LIM-547 closed; LIM-542, LIM-543, LIM-548 changed. Test cases TC-PIR-359…TC-PIR-369 and TC-PIR-375 (TC-PRT-01…17 retired into them); DFMEA and security rows: see the PR.

PR #198 by ponkritz.

## v19.13.0 — 2026-12-14

**Changed**
- **Every filter bar, controls row and toolbar has one control height** — on all pages (the table toolbars with Columns / Wrap text / density / Export and Group by, the filters of Tool Validations, People, PI Review, My PI Review, Insights, Pulse Check, Team overview and the Release pages, the page actions and the panel headings' buttons) every field, select, filter button, segmented control and button is 36 px high, stands on the line of its row with the bottoms aligned, and a button's label never wraps; the row wraps onto a further line only when it must. One shared rule replaces the PI Review-only one; in every table the cells are vertically centred, the headings stand on one bottom line with their ⓘ beside the label, and the Edit / Hide buttons of a row are one height (28 px) on one line; nothing a page shows, filters or exports changes (UI-43, UI-40; UI-STANDARDS §6, §7; KB-298; TC-UI-39).
- **Tabs look like tabs** — the section and result tabs of every page (PI Review, Pulse Check, Team overview, Backlog Health, Documentation, Tool Validations, the Admin pages …) are boxed tabs on a visible rule, the chosen tab on the page surface with an accent bar, with a hover tint and a visible focus ring, in light and dark (UI-44; TC-UI-40).

**Fixed**
- **The PI Review filters are one height on one row** — the PI picker, Person, Review and Reset filters of the Summary (and the Features tab) are 36 px high with their label above and their bottoms aligned, instead of a ragged row with Reset filters on two lines (PIR-250; KB-298; TC-PIR-346).

PR #201 by ponkritz.

## v19.12.0 — 2026-12-14

**Changed**
- **The other sources of the Tool Validations master list merge by themselves** — another Azure DevOps query, a Windchill export or a manual list has its new and changed tools added to the master list as soon as its data changes (a row added, changed or hidden, an export imported, the query fetched, **Edit mapping…** saved), by whoever may change the list; if someone without the right changed it, the next Tool Owner or co-owner who opens Tool Validations merges it. Tools gone from a source are never marked or removed automatically — that stays with **Merge into master list…**. Saved to Git as a background job (Retry after a failure), one merge at a time. A source whose mapping is still **Guessed** waits ("Not merged yet: confirm the mapping"); its tab shows "Merged automatically …" afterwards. **Merge into master list…** stays for on-demand use (TVL-41, TVL-42, TVL-43; TVL-05 and TVL-12 changed; LIM-581). Tests TC-TVL-38…40; DFMEA and security rows: see the PR.

PR #200 by ponkritz.

## v19.11.0 — 2026-12-14

**Added**
- **Date functions in Formula columns** — a formula of an On-Demand table can add months to a date:
  `=EDATE([Validation date], [Frequency (months)])` gives the next validation date. Also `EOMONTH(date, months)`,
  `YEAR`, `MONTH`, `DAY`, `DATE(year, month, day)` and `DATEDIF(start, end, "M" / "Y" / "D")`, as in Excel; a month-end
  stays in the month (31 Jan + 1 month is 28 Feb), an impossible date or a wrong kind of value is refused with the
  reason, and an empty input shows "—" (OND-152; OND-146 changed: `[Date] + n` still adds days). An older app version
  does not know the functions and refuses such a formula (LIM-555). Tests TC-OND-156…158; DFMEA and security rows: see the PR.

PR #199 by ponkritz.

## v19.10.0 — 2026-12-14

**Added**
- **PI Review Meeting: a divider per group** — with groups, the Sections per person get a group divider in front of the first person of each group, in the groups' order (General / Misc last): the group's name and short name, its Epics and its people; each person keeps one section, after the divider of their first group, and the people now follow their first group, then their name (PIR-270, PIR-271; changes PIR-158). Without groups nothing changes (PIR-166).
- **Show the counts on group dividers** — a new tick box in Admin → PI Review setup → Meeting presentation, off by default, adds the four numbers of Features per group (In the PI, Created during the PI, Closed, Carried forward) to each group divider (PIR-272; changes PIR-58).
- In the .pptx and in the team template's look the group dividers are the deck's own slides on the Feature slide's layout; slide 2 stays the person divider, and there are no new placeholders (PIR-273; changes PIR-159, PIR-171). The dividers move and hide with the person section they stand in front of, show and hide with Sections per person, and are not in a scoped Review (PIR-274; LIM-580). TC-PIR-370…374 (UAT 370; the changed cases); DFMEA and security rows: see the PR; LIM-580.

PR #197 by ponkritz.

## v19.9.0 — 2026-12-14

**Changed**
- **PI Review leaves out the Features in the State New** — a PI review is due only for Features that have started, so a
  Feature in the State "New" (letter case ignored) is no longer listed, counted or reviewable anywhere in PI Review: the
  Features tab and its Summary, My PI Review, the review reminder, the Scrum Master's completion pop-up, the move after
  the meeting, the PI review store's check and PI Review Testing. Every other State counts; a Feature appears with the
  next fetch once it leaves New (PIR-253; PIR-03, PIR-17, PIR-216, PIR-223, PIR-232 changed).
- **The PI Review Meeting counts without them** — Features in the PI, review completion, Features not reviewed, Features
  per group, Closed in the PI, Carried forward, Created during the PI, Repeat carry-overs, the moved Features, the
  previous PI's figures and the Long-running Features slide leave the New Features out; hours, releases and tools are
  unchanged. A deck built again can show lower counts than one saved before (PIR-254; PIR-52, PIR-57, PIR-91, PIR-235 changed).
- Only the State named "New" is left out; a team's own not-started State under another name still counts (LIM-574).

TC-PIR-355…TC-PIR-357 (TC-PIR-357 UAT; TC-PIR-06, TC-PIR-289, TC-PIR-293 changed); DF-1150…DF-1153; KB-296 (open, left for later); LIM-574; no security rows (no trust boundary, write path or format changed).

PR #196 by ponkritz.

## v19.8.0 — 2026-12-14

**Changed**
- **PI Review setup: Dates and reminders** — the tab Review start is now **Dates and reminders** (its links still open it) with the panels **PI Review start date (locked)**, **Team reminder — complete your reviews** (its summary names both ends: from N days before the PI ends, until the day before the PI Review meeting), **PI Review meeting dates** and the new read-only **Completion reminder — Scrum Master, Admin, Tool Owner**, which states the fixed rules of the completion pop-up (SET-42, PIR-217, PIR-218, PIR-252).
- **The PI Review start date is locked** — shown read-only with "Locked"; nobody has Edit start date… any more; the saved date (21 Sep 2026 by default) is still used (PIR-33, PIR-29, PIR-251; LIM-573).
- **Alternating section highlight on Admin pages** — every second panel of an Admin page or tab with two or more panels has a light tint, in light and dark mode — not on My settings or Look & feel (UI-42; UI-STANDARDS §2, §11). Test cases: TC-SET-42, TC-PIR-347, TC-PIR-348, TC-UI-38 (new); TC-SET-13, TC-SET-27, TC-PIR-34, TC-PIR-298, TC-PIR-306 (changed). DFMEA and security rows: see the PR.

PR #195 by ponkritz.

## v19.7.1 — 2026-12-14

**Fixed**
- **The Risks slide of the PI Review Meeting no longer cuts a risk's text** — the Description, the Features and the set-up fields wrap to their full text, up to 12 lines a cell (until now 4, then "…"); only longer text is cut, with the full text as its tooltip (PIR-204; KB-297; TC-PIR-358).

PR #194 by ponkritz.

## v19.7.0 — 2026-12-14

**Added**
- **PI Review: Review filter on the Features tab** — Reviewed / Not reviewed / Not read, by the Summary's one shared rule (the Assigned To's own review headed for the PI); cleared by Reset filters (PIR-249).
- **PI Review → Summary: Person and Review filters** — Person (Unassigned included) and Review (Reviewed = every Feature reviewed; Not reviewed = at least one pending or not read) with Reset filters; the table, its Total row ("Total of the people shown"), the status line, Export, the first three tiles and the charts follow the filters, Days to the PI Review meeting and the not-read warning stay for the whole PI (PIR-250).

TC-PIR-344…TC-PIR-346; DF-1145; no security rows (read-only filters on data already shown: nothing read, written or stored for them).

PR #193 by ponkritz.

## v19.6.0 — 2026-12-14

**Changed**
- **Between Sprints: the last ended Sprint** — when no Sprint's dates hold today (UTC), every place that picks today's Sprint takes the Sprint that ended last (the latest finish date before today, the team's Sprints first), marked "(today is between Sprints)": the Sprint preselected on New Feature, New User Story, Time Writing's User Story and work Task, Create Feature from an improvement or AI initiative and the Create Features pop-ups of DP, IOCC and Content; the Sprint of new Time Writing stories and month Tasks (before: the project root); Sprint check's Find current Sprint and Move Time Writing items to the current Sprint. Between Sprints the Create Features and Record Feature pop-ups offer the last ended Sprint (preselected) and the next dated Sprint. Only a Sprint that ended at most 30 days ago is used; without one, nothing changes. The moves and the Create Features / Record Feature jobs check the Sprint again right before writing and write nothing, naming the Sprint now in use, when it is no longer valid (NAV-59; changed NAV-51, ATM-07, BKL-08, BKL-26, BKL-27, BKL-60, BKL-61, DPF-04, CNB-02, RFE-03).

**Fixed**
- Between two Sprints, new Time Writing items went to the project root and the forms found no current Sprint (KB-295; LIM-572).

TC-NAV-59 (UAT; TC-BKL-49, TC-BKL-50 changed); DF-1133 ff.; SM-659…SM-661; KB-295; LIM-572.

## v19.5.0 — 2026-12-14

**Changed**
- **The review completion pop-up also goes to the Admin and the Tool Owner** — on the last 3 working days before a PI's PI Review meeting, the pop-up with the review completion and who has not reviewed yet (until now for the Scrum Master only) is shown to anyone with the Scrum Master, Admin or Tool Owner role who may open PI Review; Product Owners, People Managers and Team Members still do not get it (PIR-230; TC-PIR-321; SM-650).

PR #191 by ponkritz.

## v19.4.0 — 2026-12-13

**Changed**
- **Repeat carry-overs: choose the Epics, and a tag for exceptions** — Admin → PI Review setup → Meeting presentation now holds **Epics that count for Repeat carry-overs** (nothing ticked = every Epic, so existing setups keep today's slide) and one Azure DevOps tag, **Leave out of Repeat carry-overs: Features tagged** (e.g. "Not a carry-over"; empty = no exception). A Feature of an Epic not chosen, or carrying the tag, is never listed — neither as a carry-over nor as long-running; the slide says how many Features each rule left out. The tags are read from the fetched data; nothing is written (PIR-239…PIR-241; PIR-53, PIR-58, PIR-206 changed).
- **Releases in the PI: Completed, Supported and each month** — per ticked stream the **Completed** and **Supported** counts over the PI and one column per month of the PI, beside a breakdown of the Completed releases by the stream's own category: Release Classification (DP, CP and the others, as before), Type of Release (IOCC), Periodic Review / New Validation (Tool Validations: "—" until the source of those values is known, OI-27); a release without a number counts as not classified (LIM-571). A release counts in the month its Release page counts it, for the PI that holds that month's 15th day, for every stream — this can move a release at the PI's edges to the neighbouring PI against an earlier deck (LIM-570). Supported "—" with the reason for a stream that has none; a Windchill stream's releases count as both; DP, CP and IOCC use the counts an Admin entered for a month without data. Releases per Epic takes the same month rule (PIR-242…PIR-245, PIR-248; PIR-54, PIR-161, PIR-208, PIR-209 changed).
- **Topics for discussion: only Discuss during Meeting, one page per person** — only the Features whose advice means Discuss during Meeting (Learnings and Struggles); each person on a new slide with one table of their Learnings, Struggles and Additional Remarks, the same and similar points joined as on Learnings and Struggles per person; nothing is cut (PIR-246, PIR-247; PIR-60, PIR-99, PIR-195 changed).

LIM-566…LIM-571; OI-27; DF-1124…DF-1132, SM-657, SM-658; TC-PIR-333…TC-PIR-343 (TC-PIR-52, TC-PIR-57, TC-PIR-61, TC-PIR-102, TC-PIR-108, TC-PIR-221, TC-PIR-243, TC-PIR-263, TC-PIR-285, TC-PIR-287, TC-PIR-288 changed).

PR #190 by ponkritz.

## v19.3.0 — 2026-12-13

**Added**
- **Check the Agenda and the groups before the PI Review Meeting is built** — Conduct PI Meeting, Download .pptx and Open PI Meeting with the whole deck (PI Review, and PI Review Testing) first open a pop-up: the Agenda sentence with its placeholders filled, the groups in their order with their Epics and Features in the PI (moved Features included: with groups the pop-up first reads which Features moved to a later PI, with the build's own history read, which the build then does not repeat; a failed read says how many were not checked and why), General / Misc last with its ticked Epics, and the Epics of the PI in no group (their Features fall into General / Misc); without groups it says there is no Agenda slide. **Continue** builds as before, **Cancel** builds nothing; **Edit groups…** and **Edit meeting presentation…** open the existing editors for the holders of "PI Review: set up the review form" (disabled with the reason for everyone else), and the pop-up shows the values saved. A scoped deck (a Team Member's or Product Owner's own slides, My PI Review) opens at once without it (PIR-234…PIR-238; PIR-40, PIR-181 and PRT-15 changed).

TC-PIR-327…TC-PIR-332; DF-1113…DF-1123; R-69; SM-653…SM-656; LIM-564, LIM-565.

PR #189 by ponkritz.

## v19.2.0 — 2026-12-13

**Added**
- **Review completion pop-up for the Scrum Master** — on the last 3 working days (Monday to Friday) before a PI's PI Review meeting, a Scrum Master who may open PI Review gets a pop-up on the first opening of the tool that day: "Review completion for {PI}: {P}%", "{r} of {f} Features reviewed ({P}%).", the meeting line and **Not reviewed yet** (each person with Features still to review, most first, Unassigned last; "Every Feature of {PI} has its review." at 100%), with **Close** and **Open PI Review** (PI Review → Summary on that PI). The figures are PI Review → Summary's; the statuses come from the PI review store first, the other Features' Discussions are read from Azure DevOps in the background, only when it is due. Once a day per person and PI on each computer (local storage); at 100% only **once** per person and PI, not on the later window days — if the PI drops below 100% again it shows once a day and the 100% mark is cleared, so a return to 100% shows once more; only a PI that PI Review offers: never a PI before **PI Review starts from** (judged by its number, LIM-563); nothing in View as, with the sample, without the connection and PAT, without a meeting date or while a status is unknown; it writes nothing else (PIR-230, PIR-231, PIR-232).
- **One start pop-up at a time** — the completion pop-up shares the start slot with the PI review reminder and the move pop-up; the monthly risk question waits for it (PIR-233; PIR-219 and PIR-221 changed).

TC-PIR-320…TC-PIR-326 (TC-PIR-324 UAT); DF-1109…DF-1112; R-68, SM-650…SM-652; LIM-558 (accepted by the product owner, 13 Dec 2026), LIM-559, LIM-563.

PR #188 by ponkritz.

## v19.1.0 — 2026-12-13

**Added**
- **People and access change log** — every saved change of People and access (people's details, app access roles, role rights, the default role, Tool Owners, access managers, Default Time tracking started, Capacity roles) is logged with who, when and old → new in the Git data repository, one file per year (`people-access-log/<YYYY>.json`, continued in `<YYYY>-2.json` when a file is full — a save is never refused for a full log), never deleted; each person's drawer shows their **History** and People & access a **Change log** table (filters What, Role, Who; Export with formulas neutralised; an ⓘ on what the log proves), both only for people with Edit people or Edit roles and members — for everyone else the log is not read (PAL-01…PAL-09).
- **Fill the log from Git history…** — the Tool Owner fills the log once from the Git history of access.json and the people files, after a confirmation naming the commits and requests; progress and Stop in Background jobs; at most 1,500 versions per run, the next run continues; entries marked "from Git history", attributed to the app user of the commit, else its author name; running it again adds nothing twice (PAL-10…PAL-12).
- One shared History block (`ChangeHistory`) for the On-Demand row drawer and the person drawer; Background jobs can offer **Stop** on a running job.

**Changed**
- **Every save in People & access is a Git save** — written to Git at once in one commit with its log entries (merged by person and field with a save made meanwhile; a change over a newer access.json is still refused and then nothing is written); no Git bar and no separate Save to Git for these changes; the drawer's profile and roles are one commit; Same person as… on Team Capacity too. Disabled with the reason without a writable Git token, with the sample, in View as, before the roles are loaded, and — for the profiles — while the planning data is still one file (**Move to one file per part** above the People list) (PAL-04; GIT-17, CON-131, CAP-15, CAP-33, CAP-49, CAP-59, CAP-60, CAP-70).

Test cases TC-PAL-01…TC-PAL-14 (TC-PAL-14 UAT, day 7); updated TC-CAP-05, TC-CAP-09, TC-CAP-22, TC-CAP-30…TC-CAP-33, TC-CAP-37, TC-CAP-39, TC-CON-63, TC-CON-91, TC-GIT-10, TC-GIT-42, TC-NAV-57, TC-SET-05. DFMEA DF-1096…DF-1108. Security R-65, R-66, R-67; SM-643…SM-649. OI-26 (closed: a full year file goes on in `<YYYY>-2.json`); LIM-560, LIM-561, LIM-562 (accepted by the product owner, 13 Dec 2026).

PR #187 by ponkritz.

## v19.0.0 — 2026-12-13

**Changed**
- **An ad-hoc Task gets its Original Estimate when it is created** — a month Time Writing Task created after its month's planning lock is still tagged `ad-hoc`, and is now created with an Original Estimate: the hours typed for the month, else the Epic setup's default, on every path that creates a month Task (New Feature and Complete children, ＋ Time Writing Task, Time Writing's rows to add and Add a new activity, DP / IOCC / Content bulk creation). The estimate and any typed Completed Work go in the create request itself (web app and desktop app) and are read back; afterwards the estimate is locked like every Task's in that month, and a Task made before the lock keeps its locked estimate. Ad-hoc estimates count in the month's planned hours. Planned Tasks and the actuals lock are unchanged (MON-26; changes MON-20, MON-25, BKL-28, BKL-32, BKL-34, BKL-56, DPF-16, ACT-03, ACT-04).

**Added**
- **Ad-hoc plan and actual, with their share** — Team Capacity shows the tiles Ad-hoc plan (h) and Ad-hoc actual (h) next to Planned work and Actual work and four Team workload columns (per member, group subtotals, Total row and CSV export) (CAP-86); My dashboard's My hours shows Overrun on its own and the ad-hoc planned and recorded hours with their share, also per month of its table (MYD-32); Time Writing marks ad-hoc Tasks — also a row to add after the lock, before Save — and shows the ad-hoc totals of the saved hours under Your activities (ACT-53). A share is "—" when its total is 0 h, and every ad-hoc figure is "—" for a month of Historical hours. The figures use one new colour token, `--adhoc`.

DF-1090…DF-1093 (new); DF-08, DF-35, DF-37, DF-119, DF-372, DF-832, DF-1072 revisited; SM-640 (new), SM-06, SM-39, SM-621; TC-MON-12, TC-MON-13, TC-CAP-57, TC-MYD-17, TC-ACT-47.

PR #186 by ponkritz.

**Changed**
- **Every mandatory field is marked** — in every form (pop-ups, drawer edits, inline forms, settings editors) the label of a required field ends with a red **\***, and a form with a required field shows **"\* Required"** once at its top; the "(optional)" tag on labels is gone (a field without \* is optional), as are "— required" and "(required)". A required box is tinted until it has a value (`--required-soft`, light and dark) and, left empty after use, gets a red border and "Required: fill this in."; screen readers announce the field as required, the \* is not read out. What a form checks, saves and refuses is unchanged. UI-STANDARDS §3 "Required and optional" is replaced by **Required fields**, approved by the product owner on 2026-12-12; new shared blocks `RequiredMark` and `RequiredLegend`; the Backlog column choice says "Title (always shown)" (UI-41).

TC-UI-37.

PR #186 by ponkritz.

**Changed**
- **New Feature on one page, Epic first** — New Feature opens with only the **Parent Epic**; once it is chosen the sections **Feature**, **Acceptance Criteria (Feature DoD)**, **User Stories** and **Time Writing** appear below it on the same page. There are no steps or Continue buttons any more; the footer has Cancel and **Create Feature**, and while it is greyed out one line says what is missing. Enter in a field never creates the Feature; choosing another Epic starts its fields again. Complete Feature children keeps its form (BKL-63; changes BKL-13, BKL-23, NAV-36, QV-31; retires BKL-16, BKL-29, BKL-30).
- **The Epic's title fields before the title** — the Feature section shows the Epic setup's title fields first, then the **Feature title built from them** (still editable: changed by hand it no longer follows the fields, and a line says so; an Epic without title fields asks you to type it), then Assigned to | Priority, PI → Sprint, Start | Target date and the line "Created as New, in the Area of the Parent Epic". No State or Area fields and no FEATURE marker (BKL-64; changes BKL-52).
- **The PAT out of the form** — with a saved PAT the PI → Sprint list loads by itself (no ↻ Reload); without one, or when the saved one cannot read the Sprints, one line with a password PAT field and **Load Sprints** stands in place of the Sprint list; **Use another PAT** beside PI → Sprint loads them with another one. The PAT stays in this browser's or the desktop app's storage only (BKL-65).
- **Time Writing months: a Task only for a month with hours** — the month Tasks tick box is gone. The Time Writing section lists one row per month from the Start date's month to the Target date's month with Original Estimate (h), Completed Work (h), the Task each month gets and a Total. A month gets its Task only when it has hours; the Epic's default estimate is filled in and counts, so clear a month that needs no Task. The Time Writing User Story is always created, also when no month has hours. A month whose planning has locked works the same way: its Task is tagged ad-hoc and gets its estimate when it is created. **Before, a new Feature always got the first month's Task, even without hours: under an Epic without a default estimate it now gets one only when you type hours** — add later months with ＋ Time Writing Task (BKL-66; changes BKL-14, BKL-28, BKL-31, BKL-32, ACT-16; retires BKL-48).
- **Create Feature on a DP release** — no tick box: the Time Writing rows follow the same rule, with the Epic's default filled in for the first month only (editable); kept as filled in that is one month Task, as DP Create Features without its tick box (DPF-17, DPF-18).
- **User Stories with one ⓘ** — the Epic's stories to tick, Track hours per User Story and Your own User Story; the former "Always: …" sentence and the Paths and assignment chip are one ⓘ beside the heading (BKL-67).

DF-1094 (new); DF-82, DF-119, DF-64, DF-61, DF-390, DF-372, DF-08 revisited; SM-641 (new), R-01, R-02, SM-02, SM-36, SM-40, SM-232, SM-640 reviewed; TC-BKL-52…TC-BKL-56 (new), TC-BKL-07, TC-BKL-19, TC-BKL-37 retired.

PR #186 by ponkritz.

**Added**
- **Formula columns on On-Demand tables** — a new column type **Formula** in Set up columns… of the Table and Table with Insights pages: a value computed for each row from other columns of the row, typed like in Excel — `+ − * /` (also `×`, `÷`) and brackets on Number and Currency columns, dates (`[Date A] - [Date B]` days between, `[Date] + n`, `TODAY()`), conditions (`IF`, `= <> < <= > >=`, `AND`, `OR`, `NOT`) and `&` to join texts (OND-145, OND-146). Those who may set up the page's columns type the formula, click the table's columns into it and see a live preview on the first 3 rows (OND-147); a formula that is not valid — syntax, unknown column, wrong types, a cycle between formula columns — is refused with a plain reason (OND-148). A row without a value shows "—" with why (empty input, division by zero) (OND-149). The values show in the table only — sorted, filtered, exported (CSV / Excel) and in the published interactive HTML page, not in Insights or Dashboards (OND-150). Only the formula is saved to Git, with the columns by id; a malformed formula read from a file is named with its reason (OND-151). Update every app before using Formula columns: an older version drops the formula when it saves the page (LIM-555, LIM-556).

DF-1075…DF-1080, SM-622; TC-OND-146…TC-OND-155.

PR #186 by ponkritz.

**Fixed**
- **Slides on screen sanitised before they are shown** — the PI Review Meeting deck and PI Review Testing's deck now run every slide through one sanitiser before it is shown in the app: only the elements and attributes the slides are made of are kept, and anything that could run or load (scripts, frames, forms, pictures, links, `on…` handlers, URLs other than the template's own pictures) is removed, even if a Feature title, a typed note or a text of the team template held such markup. The slides look exactly as before (PIR-189, PRT-15; independent review finding M10-036; KB-294).

DF-1095, SM-642, R-64; TC-PIR-319, TC-PRT-17.

PR #186 by ponkritz.

**Changed**
- **Tests only: the low-severity gaps of the M10 review** — new unit tests for the PI review store (entryFromComment's refusals and the form setup, the strict reads of a person's file and `checked.json`, the limits of the record merge and `mergeStoreText`'s dispatch of `checked.json`, the exact texts of the check's result, the request de-duplication and scope guards of the reads, and the `usePiReviewStore` hook's problems; DSC-02, DSC-03, DSC-04, DSC-07, DSC-08, DSC-09), for the shared records (a merge over an unreadable base, an id drawn again, a Feature or Epic without a usable ID, the list while it is read, the failure text and time stamp of a save; REC-02, RSK-02, RSK-06, RSK-07, RFE-02) and for their fields (the built-in Features, Tool and Benefit removed, a merge with one side without a setup, a move meeting an added field, changedAt without changedBy; RCF-07, RCF-09, RCF-10). M10-043 to M10-049. No change to the app.

TC-DSC-46…TC-DSC-50, TC-REC-18, TC-RCF-22.

PR #186 by ponkritz.

**Changed**
- **Tests only: three test-design findings of the M10 review** — TC-PRT-02 fixes the browser's clock and runs both outcomes in known states: the sample's meeting opens with Save to Git refused (PRT-12), and a role without the conduct / post rights sees the disabled Open PI Meeting with its reason (PRT-15; M10-031). TC-DSC-14 scans every `.ts` / `.tsx` file under `src/` for static imports of the PI review store, follows the static import graph from the main script and holds the known list of static importers, naming `piReviewReminder.ts` and `piReviewMove.ts` as exceptions still to be decided (DSC-14; M10-032, M10-067). TC-PRT-01 seeds the last weekly check and asserts every write to Git, not only two folders (PRT-21, DSC-13; M10-037). No change to the app.

TC-PRT-01, TC-PRT-02, TC-DSC-14.

PR #186 by ponkritz.

## v18.13.18 — 2026-12-13

**Fixed**
- **PI Review Testing: ↑ / ↓ keep the keyboard focus** — in Conduct, moving a section or a slide to the top or the bottom no longer drops the focus to the page: it moves to the other arrow, as in the PI Review Meeting, which now shares the same code (independent review M10-035; PRT-17, KB-292).

TC-PRT-16.

PR #177 by ponkritz.

## v18.13.17 — 2026-12-13

**Fixed**
- **Paste values… keeps a "No" row** — "No.", "Nr." or "#" is taken for a number heading only in the first row above a numbered row, so a pasted Yes/No list keeps "No" (independent review M10-038; RCF-22, KB-289).
- **Adaptive dropdown renames no longer chain** — renaming A to B and B to C in one save turns A into B and B into C, never A into C (independent review M10-039; RCF-03, KB-290).
- **A full records file says what helps** — "The risks file is full (1,000 entries, removed ones included, or 900,000 bytes): ask the Tool Owner." (the same for improvements and AI initiatives); the old advice to remove entries and save again freed nothing, because removed entries still count. The limits are unchanged (independent review M10-040; RSK-06, IMP-04, AII-05, LIM-445, KB-291).

DF-993, DF-953, DF-895; TC-RCF-20, TC-RCF-21, TC-RSK-13.

PR #176 by ponkritz.

## v18.13.16 — 2026-12-13

**Fixed**
- **The PI review check compares against the store as it is in Git** — the check reads every PI folder fresh, so a review stored by someone else since the page read the folder gets its removal marker when its comment is gone from Azure DevOps; and while a PI folder cannot be read, holds more than 1,000 files or has a file that is not used, the Features it compares are not recorded as checked: the result names them ("not recorded as checked: …") and the next check tries them again (KB-287, independent review M10-033; DSC-09).

TC-DSC-44.

PR #175 by ponkritz.

**Fixed**
- **A Feature title with many emoji no longer makes a PI review file unusable** — titles (300), review texts (20,000) and form-setup field names (100) are cut the way the strict read counts them (UTF-16 units), never inside an emoji, and the check reads each person's file back strictly before its commit: a file the read would refuse is not written, and its Features are named in the result and checked again next time (KB-288, independent review M10-034; DSC-02, DSC-03, DSC-09).

TC-DSC-45.

PR #175 by ponkritz.

## v18.13.15 — 2026-12-13

**Fixed**
- **A PI review you post is stored in Git even when Azure DevOps returns it without your name** — it is stored under your display name as the app knows it, instead of being left in Azure DevOps only (DSC-05, KB-285).

TC-DSC-05.

PR #173 by ponkritz.

## v18.13.14 — 2026-12-13

**Tests**
- **Saving a PI review to Git after its post is tested on its other paths** — the PI's folder that cannot be listed, a folder of more than 1,000 files (and exactly 1,000), the comment read back from Azure DevOps (stored with its author's display name and dates; a failed read back falls back to the text posted) and a text without the review heading: nothing is written where it must not be, and the job says why (independent review M10-006; DSC-03, DSC-05, DSC-06). Test-only change; no code changed.

TC-DSC-39…TC-DSC-42.

PR #172 by ponkritz.

## v18.13.13 — 2026-12-13

**Dependencies**
- postcss 8.5.34 → 8.5.35 (patch update within range).
- Not fixed: glob 7.2.3 (moderate, GHSA-c6wh-w8c3-cv3g), used only at build time by @electron/asar through electron-builder. The patched glob (14.0.6+) drops the callback API that @electron/asar 3.4.1 calls, so an override would break desktop packaging. It goes away when electron-builder moves to @electron/asar 4.

PR #181 by ponkritz.

## v18.13.12 — 2026-12-13

**Tests**
- **The weekly check of the PI reviews at app start is tested** — started when due (no check record, 7 or 8 days) with its new lastCheck written; not started when not due, with sample data, in View as, without the PAT or Git storage, with a read-only token or while a check runs; one commit of the check record only when nothing changed; and end to end, with the last check 8 days ago, opening the app stores a review written in Azure DevOps and shows the result in Background jobs (independent review M10-005; DSC-10, DSC-09, DSC-07, DSC-06). Test-only change; no code changed.

TC-DSC-34…TC-DSC-37.

PR #171 by ponkritz.

## v18.13.11 — 2026-12-13

**Tests**
- **The PI Review Meeting's use of the PI review store is tested** — the check that cannot run (View as, no PAT, a read-only Git token), stops or cannot start, the check that ends, the Discussion taken from the store and which Features the store covers; before, only the happy path ran, through the meeting's E2E (independent review M10-019; DSC-13, DSC-08, DSC-09). Test-only change; no code changed.

TC-DSC-29…TC-DSC-33.

PR #170 by ponkritz.

## v18.13.10 — 2026-12-13

**Fixed**
- **A unit test no longer fails at random on a busy machine** — the template-scan speed test checks that the time grows linearly instead of a fixed 5-second limit (PIR-111, KB-293; test only).

TC-PIR-256.

PR #180 by ponkritz.

## v18.13.9 — 2026-12-12

**Tests**
- **The PI review check's failure paths are tested** — a commit Git refuses, a check record that cannot be read, is not used at the start or breaks before the commit, a person's file or the record past its limits, and a weekly check without a display name: each checks whether the check stopped, its result text, the writes made and that the progress is cleared (independent review M10-018; DSC-03, DSC-07, DSC-09, DSC-10). Test-only change; no code changed.

TC-DSC-23…TC-DSC-28.

PR #169 by ponkritz.

## v18.13.8 — 2026-12-12

**Fixed**
- **PI reviews: the rules that read a Feature from Azure DevOps instead of the store are tested** — unit tests for a PI folder of more than 1,000 files, a file of the PI that cannot be read, and a PI folder that cannot be listed: each asserts the state the store reports and that the PI's Features are read from Azure DevOps. The behaviour is unchanged; test-only change (DSC-03, DSC-08; independent review finding M10-017).

TC-DSC-20, TC-DSC-21, TC-DSC-22.

PR #167 by ponkritz.

## v18.13.7 — 2026-12-12

**Fixed**
- **PI Review Testing: the overview no longer says "No action written yet." before the team's file is read** — it shows "Loading the file of this PI from Git…" until the file is read, and says why when it is not read (synthetic sample, Git storage not connected) (PRT-20, KB-284).

TC-PRT-15.

PR #166 by ponkritz.

## v18.13.6 — 2026-12-12

**Fixed**
- **Two end-to-end tests no longer fail at random in CI** (test only):
  - TC-RCF-12 waits for the risk fields to be drawn in the order set up, instead of reading them once when the pop-up opens (RCF-04).
  - TC-OND-144 removes the publish time before it checks that no hidden total is in the published file. A time such as "…:57.271Z" contained "57.27" by chance (OND-144).

TC-RCF-12, TC-OND-144.

PR #174 by ponkritz.

## v18.13.5 — 2026-12-12

**Fixed**
- **PI Review Testing: the open deck no longer rebuilds on every keystroke or job update** — the slides are built again only when the meeting, the typed notes or the improvement / AI initiative lists change, not when another background job reports progress (PRT-15, KB-283).

TC-PRT-14.

PR #165 by ponkritz.

## v18.13.4 — 2026-12-12

**Fixed**
- **Number fields of records keep the number you typed** — "1,5" is no longer saved as 15: it is refused with "use a dot for decimals (1.5)"; "0x1F", "1e3" or "0b11" are refused instead of being saved as another number. Commas are accepted only between thousands ("1,500.25") (RCF-04, KB-282).

TC-RCF-03.

PR #163 by ponkritz.

## v18.13.3 — 2026-12-12

**Fixed**
- **PI reviews: no full re-read at every start while the check record is broken** — while `checked.json` in Git storage cannot be used, the weekly check does not start by itself; the warning that names the file now says so, and Check now still works (DSC-10; KB-281).

TC-DSC-19.

PR #164 by ponkritz.

## v18.13.2 — 2026-12-12

**Fixed**
- **PI reviews: a review that could not be stored is tried again** — the check no longer records a Feature as checked when its review could not be written to Git storage (the file not used or full), so the next check reads it again; the reason is named once (DSC-09; KB-280).

TC-DSC-18.

PR #162 by ponkritz.

## v18.13.1 — 2026-12-12

**Fixed**
- **PI reviews: no review hidden by a file that cannot be used** — while one person's file of a PI in Git storage cannot be used, PI Review, My PI Review and the Meeting read that PI's Features from Azure DevOps as before, instead of showing the stored reviews without the ones in that file (DSC-08; KB-279).

TC-DSC-17.

PR #161 by ponkritz.

## v18.13.0 — 2026-12-12

**Changed**
- **Menu and Home** — QMS-0025 sits right under Home, in no group; My dashboard is the first entry of My work. The sidebar headings are in sentence case with a small square of their area's colour, on a flat sidebar. On Home the links inside the tiles are plain text (no pill), and the buttons read **Risk** (red), **Improvement** (green) and **AI Initiative** (multi-colour) (NAV-58; changes NAV-53, NAV-42, RSK-01, IMP-01, AII-01).

TC-NAV-58.

PR #160 by ponkritz.

## v18.12.9 — 2026-12-12

**Documentation**
- **Independent review of the four modules of M10-001** — all six reviewer roles on `piReviewStore.ts`, `records.ts`, `PiReviewTestingPage.tsx` and `recordFields.ts` (89 findings, M10-002…M10-090: 2 Critical, 3 High, 31 Medium, 53 Low), with a proposed split per file; linked from the 12 Dec review (§14) and the reviews README. Documentation only; no code changed.

PR #157 by ponkritz.

## v18.12.8 — 2026-12-12

**Fixed**
- **PI review store: no review hidden by a removal marker written by mistake** — the check no longer marks the stored reviews of a Feature as removed because the last fetch still says it has no comments: such a Feature is read, markers come only from a Discussion read in full, and a review read from Azure DevOps replaces a marker written by mistake by an earlier version (DSC-09; KB-277).

DF-1074; TC-DSC-16.

PR #159 by ponkritz.

## v18.12.7 — 2026-12-12

**Fixed**
- **PI Review Testing: typing before the file is read no longer wipes the team's notes** — an Action, focus area or action typed while the file of the PI was still being read (or before Git storage was connected) is now shown and saved merged onto the file, so the team's Actions, focus areas, action list and slide arrangement are kept (PRT-12; KB-275).

DF-1073; TC-PRT-13.

PR #156 by ponkritz.

## v18.12.6 — 2026-12-12

**Fixed**
- **CI: the desktop check always ends** — the start of the packaged desktop app in the validation job prints each step, bounds reading the page and closing the app, stops after 5 minutes naming the step and kills the app, instead of hanging until the job is cancelled (CI-15; KB-276).

TC-CI-12.

PR #158 by ponkritz.

## v18.12.5 — 2026-12-12

**Fixed**
- **A Git save that fails stays in the queue with Retry** — a queued save to a shared Git file (shared lists, historical hours, the menu layout, Tool Validations, the Monthly pack and meeting templates, default views, records setup, On-Demand pages) that failed twice with no answer or a server error, or with a refused token, was dropped although the message said "Your change is kept here — press Retry"; every failed save now stays in the file's queue as failed, with "Not saved to Git: 1 change kept in the queue" and Retry (GIT-17, GIT-27; independent review M02-003, KB-273).

DF-141, DF-328; TC-GIT-47.

PR #154 by ponkritz.

## v18.12.4 — 2026-12-12

**Fixed**
- **Month locks enforced where hours and Tasks are written** (independent review 12 Dec 2026, theme T3; KB-274) — the planning and actuals locks of a month were checked only by the Edit form: ＋ Time Writing Task could write 40 h Original Estimate and 8 h Completed Work into a month locked for plan and actuals, New Feature / Complete children wrote Completed Work into an actuals-locked month and the setup's default estimate (also DP / IOCC bulk) onto Tasks of a planning-locked month, and Time Writing saved an emptied hours field as 0 h into a locked field. Every writer of a month Task's hours now runs the Edit form's lock check at the moment of the write, with the same reason ("Original Estimate of a month Task is locked (planning has locked for the month). Unlock the period in Settings to change it." / "Completed Work is locked (actuals have locked for the month). …"); typed hours for a locked month are refused before a Task is made; a Task made after the planning lock gets no default estimate; Time Writing refuses an emptied locked field (MON-25; changed MON-14, MON-20, MON-22, BKL-28, BKL-32, BKL-56).

DF-1072, DF-08, SM-621; TC-MON-11.

PR #153 by ponkritz.

## v18.12.3 — 2026-12-12

**Fixed**
- **The Edit form asks for the right of each field it changes** — a change made with Edit on a Feature, User Story or Task now needs "Change the state" for State, "Move to another Sprint or PI" for the Sprint or PI, "Enter planned and actual hours" for Original Estimate and Completed Work, and "Edit the fields of a work item" for the other fields, checked before anything is sent to Azure DevOps. Before, "Edit the fields" alone let a role change the State, the Sprint and the hours. Without those rights the State and Sprint fields of the Edit form are disabled and a line says which right is missing; a title or description change still needs "Edit the fields" only. Found by the independent review of 12 Dec 2026 (M01-005 / M02-001, CR-P1-03 / CR-PB-02) (CON-94, CON-105).

KB-272, DF-1070, SM-619, PT-18; TC-CON-113, TC-CON-58, TC-CON-66.

PR #152 by ponkritz.

## v18.12.2 — 2026-12-12

**Documentation**
- **Independent review: file-size findings re-checked on later `main`** — the 2026-12-12 review read commit `92d34d4` while about 40 pull requests merged. Its 28 file-size findings are re-checked against `5f8802f` in a new §14: 2 partly fixed by the `useGitStorage` and `App` splits, 2 moved by the splits and not re-traced, and 24 still open. 11 of the files or chunks are larger than at the review, including the Documentation chunk at 6.0 MB. One new finding (M10-001) covers four large modules added since the review. The report no longer states that no finding can be out of date. No code is changed.

PR #155 by ponkritz.

## v18.12.1 — 2026-12-12

**Fixed**
- **The PI Review Meeting writers no longer save on the cached roles file** — the meeting file, its slide arrangement and the two PowerPoint templates (the meeting's and the Monthly pack's) are saved to Git only once this Git storage's access.json has been read in this session; with only the copy kept in the browser from an earlier visit, or after a failed read, they are refused with "Not saved: the access roles (access.json) have not been read from Git storage …" instead of using rights that may have been removed (CON-101, PIR-47, PIR-110, PIR-187, PCK-08; KB-271; independent review M08-013, M08-101).
- **The fail-closed guard is now tested** — on a fresh module that was never set, in its fixed refusal order (no Git or no token, sample, View as, read-only token, roles not read, no right), through useAccess with a cached and a failed access.json, and through Git storage's four writers run for real; TC-PIR-200 now states what is tested and what is not.

DF-710, SM-430; TC-PIR-200.

PR #151 by ponkritz.

## v18.12.0 — 2026-12-12

**Changed**
- **Tool Validations: tools come from the sources only — no adding by hand** (the product owner's decision of 11 Dec 2026) — the Master list has no **＋ Add tool…** any more, and the app refuses a new tool in its logic too ("Tools come from the sources only: add it to a source, e.g. a manual list (Setup → Sources)."). A tool validated outside Azure DevOps goes into a source — the Tool Validations query, another query, a Windchill export or a manual list kept as a table page. **Edit** and **Remove** of a listed tool are unchanged (Azure DevOps tools stay locked). **Existing tools added by hand are removed:** an entry linked to no source is shown as "Added by hand" with a warning and its own filter, and is removed from the master list, with its dates and notes, at the next fetch of the Tool Validations query or Merge into master list…; to keep one, add it to a manual list first. **Remove** of a source now removes, in the same save, the tools only it held (its pop-up names them); a tool another source holds stays (TVL-40, TVL-01, TVL-03, TVL-10, TVL-11, TVL-30, TVL-39).

DF-1069, DF-1067, SM-618; TC-TVL-37, TC-TVL-06, TC-TVL-07, TC-TVL-27, TC-TVL-36.

PR #148 by ponkritz.

## v18.11.3 — 2026-12-12

**Documentation**
- **Independent review of the whole code base** — all six reviewer roles read every source, script, CI and test file in full (23 slices, 488 files; 141 reports, 2,947 findings merged into 2,361: 53 Critical, 222 High, 973 Medium, 1,113 Low). The report gives verdicts on the three CLAUDE.md constraints, 22 cross-cutting themes, the known issues and backlog items re-checked, decisions needed from the product owner and ordered recommendations; the complete findings table is a separate file, and the 141 reviewers' full reports with the evidence for every finding are kept beside them (`docs/reviews/2026-12-12-independent-review.md`, `docs/reviews/2026-12-12-independent-review-findings.md`, `docs/reviews/2026-12-12-reports/`). No code is changed.

PR #150 by ponkritz.

## v18.11.2 — 2026-12-12

**Dependencies**
- Daily update within the current ranges: @types/node 24.19.4 → 24.19.5.
- Still accepted, no fix available: GHSA-c6wh-w8c3-cv3g (glob 7.x, moderate) in the build-time packager electron-builder (KB-16).

PR #149 by ponkritz.

## v18.11.1 — 2026-12-12

**Changed**
- **App shell split into modules** — `src/App.tsx` is split into smaller modules (its start-up reads, loads, data sources, side menu, page switch, page pop-ups and Home tiles), with no change in behaviour: the same pages, menu, pop-ups, texts and on-demand chunks (NFR-08).

TC-PERF-01.

PR #145 by ponkritz.

## v18.11.0 — 2026-12-12

**Added**
- **PI Review Meeting: Tools slides** — right before the Risks, one slide when it fits, else two of one kind: **Total tools** of the Tool Validations master list, **Completed in the PI** (validation date within the PI's dates, both days included; "PI dates unknown" without them), the number of tools **per source** (Tool List sources only; a tool in two sources counts in each), then the **expiry**: Overdue, Due in the next N days (the team default window) and No due date, and at most 8 expiring tools, the overdue ones first (most days overdue first), then those due soon; "+ n more — see Tool Validations → Expiry list." for the rest. The master list is read, never written, when the meeting is built; not read or empty says so in one sentence. In Open PI Meeting, Conduct PI Meeting's HTML file, Download .pptx and PI Review Testing; moved or hidden as one like any slide; an arrangement saved before gets them before the Risks (PIR-227, PIR-228, PIR-229).

DF-1068; TC-PIR-316, TC-PIR-317, TC-PIR-318.

PR #147 by ponkritz.

## v18.10.1 — 2026-12-12

**Changed**
- **Git storage code split by concern (internal, no change in behaviour)** — the one Git storage hook (`src/useGitStorage.ts`) is split into parts by concern: what is tracked of the shared files, the save queue, the planning data, the check for newer files, the shared setup files, the connection setup, the records, the PI Review Meetings and templates, the On-Demand page files, the row-file pages and locks, and the snapshots (`src/useGitTracking.ts` … `src/useGitSnapshots.ts`). The same files are read and written at the same paths with the same commit messages, in the same order; the parts loaded on demand stay on demand (GIT-15, GIT-17, GIT-18, CON-109, OND-31, RSK-05, DSC-01, SPD-33, NFR-08).

TC-GIT-46, TC-SPD-12, TC-CON-93, TC-STR-10.

PR #146 by ponkritz.

## v18.10.0 — 2026-12-11

**Changed**
- **Tool Validations: a tool in no source any more is removed from the master list** — when a fetch of the Tool Validations query, a Merge into master list… or a source changed to Validation Documents leaves a tool in none of its sources, it is removed from the master list in that save, with its dates and notes, instead of staying as "Not in source now". A tool another source still holds, and a tool added by hand, stay. The merge pop-up names the tools removed and the commit counts them; entries left "Not in source now" are removed at the next merge (TVL-39, TVL-04, TVL-05, TVL-32).

DF-1067; TC-TVL-36.

PR #144 by ponkritz.

## v18.9.0 — 2026-12-11

**Added**
- **Tool Validations: a manual list on a new table page** — ＋ Add source… → Manual list now creates its table page for you (New table page, chosen first; An existing table page as before): the page is created hidden from the menu, as a Tool List with the columns Tool, Version, Validation date and Validity (months) already mapped, and its rows are entered on the source's tab (TVL-38).

**Fixed**
- **Tool Validations: a page no longer shows twice** — a table page that is one of the tabs added under Setup → Tabs and also a manual-list source (Setup → Sources) now has one tab, the source's: its mapping and Merge into master list… first, then the table to enter its rows. Removed as a source, the page is a tab again (TVL-37).

DF-1065, DF-1066; TC-TVL-34, TC-TVL-35.

PR #143 by ponkritz.

## v18.8.2 — 2026-12-11

**Fixed**
- **Faster on a slow computer** — after anything but a click or key press, the app now runs a render's effects in the next task, as React did, instead of waiting for the next animation frame; a chain of renders (a read, then what it fills in) no longer waits for a frame at every step (NFR-10).

DF-1058; TC-PERF-02.

PR #142 by ponkritz.

## v18.8.1 — 2026-12-11

**Changed**
- **Smaller, faster-loading app** — the app (web and desktop) and the published file's viewer are now rendered with Preact through `preact/compat` instead of React; the code stays written against the React API, and a compatibility module keeps the behaviour the app relies on (effects after a click or key press, focus, attributes). The main script falls from about 926 KB (294 KB compressed) to about 718 KB (233 KB); the viewer script from about 420 KB to about 214 KB. Nothing you see, store or exchange changes (NFR-10, NFR-08, OND-98).
- **Preact pinned to one version** — `preact` 11.3.0 is pinned exactly, because the compatibility module reads one internal field of Preact; a unit test fails if an update renames it (LIM-549).
- **Windchill "Open next page" link checked** — a view's next-page link read from Git or a backup is shown only when it is an https address; anything else gets no link (PT-17, KB-06).

DF-1058…DF-1064, SM-615…SM-617, R-63, LIM-549, LIM-550; TC-PERF-02, TC-CON-11.

PR #140 by ponkritz.

## v18.8.0 — 2026-12-11

**Changed**
- **One switch per desktop installer** — the Actions variable `BUILD_INSTALLERS` is replaced by two: `BUILD_WINDOWS_INSTALLER` builds and publishes the Windows installer, `BUILD_MACOS_INSTALLER` the macOS disk image; each is switched on or off on its own, and a version's release carries the installers that were built. This repository resumes the installers (they were off from 7 to 11 Dec 2026) by setting the variables it wants (CI-14, LIM-439).

TC-CI-10, DF-883.

PR #141 by ponkritz.

## v18.7.1 — 2026-12-11

**Dependencies**
- Daily update within the current ranges: @rolldown/pluginutils 1.1.1 → 1.1.2 (from vite), form-data 4.0.6 → 4.0.7 (one copy instead of two).
- Accepted, no fix available: GHSA-c6wh-w8c3-cv3g (glob 7.x, moderate) in the build-time packager electron-builder, added to KB-16.

PR #139 by ponkritz.

## v18.7.0 — 2026-12-10

**Changed**
- **PI Review Testing (preview) builds the full PI Review Meeting** — Open PI Meeting builds the whole PI Review Meeting of the chosen PI exactly as PI Review → Open PI Meeting does (setup, Slides order, hidden kinds, executive and Feature slides, discussion modes, Story reviews, team template, Review / Conduct) and adds question → action slides in the same look right after their topic, with Focus areas and the Action list before the template's closing slide (PRT-15, PRT-16). The preview's own figure, title, theme and risk slides are gone (PRT-02…PRT-05, PRT-07, PRT-08, PRT-13 retired; LIM-540, LIM-541, LIM-544 closed).
- **Its own slide arrangement** — in Conduct the action slides are sections of their own, moved and hidden like any slide; the arrangement is saved with the Actions in `pi-review-testing/PI-<pi>.json`, never in the real meeting's arrangement (PRT-10…PRT-12, PRT-17; LIM-548).
- **Downloads** — Download .pptx and Download HTML give the deck with the typed Actions, focus areas and action list in this arrangement, named `PI-Review-Testing-…` and not saved to Git (PRT-19; LIM-547). Record risk…, Record improvement… and Create Feature… stay on screen under their slides (PRT-18); the page shows what is typed at a glance (PRT-20).
- **The PI Review Meeting is unchanged** — the one optional extension point `Meeting.extra` (none by default) leaves its deck, HTML and .pptx byte for byte the same (PRT-21).

DF-1050…DF-1052, DF-1056, DF-1057, R-62, SM-610…SM-612, SM-614; LIM-540…LIM-544, LIM-547, LIM-548; TC-PRT-01…TC-PRT-12.

PR #138 by ponkritz.

## v18.6.0 — 2026-12-10

**Added**
- **Summary of review completion on PI Review** — PI Review now has two tabs: **Features** (the page as before, shown first) and **Summary**. For the PI of the page's PI picker the Summary shows four tiles (Review completion (%), Features reviewed, People with pending reviews, Days to the PI Review meeting) and the table **Review completion by person** — one row per Assigned To with Features, Reviewed, Pending, Not read, Complete (%), Moves to next PI (Yes) and Last review, a Total row, sort, Columns and Export. A review counts by the same rule as My PI Review and the PI review reminder; a Feature not read yet is shown as Not read, never guessed (PIR-223, PIR-224).
- **Charts on the Summary** — the Tool Owner and the roles allowed "Build On-Demand Dashboards" add charts over the Summary's rows with ＋ Add chart…, change them with ⋯ and Arrange on the page, as on Team Capacity; saved for everyone in `dashboards/builtin-pireviewsummary.json` (settings only, no names or figures) and shown to everyone who sees PI Review (PIR-225, PIR-226).

DF-1053, DF-1054, DF-1055, SM-613, LIM-545, LIM-546; TC-PIR-310…TC-PIR-315.

PR #137 by ponkritz.

## v18.5.0 — 2026-12-10

**Added**
- **PI Review Testing (preview)** — a new page under Data Insights, right after PI Review and marked **Preview**, to try a shorter quality PI review beside the existing PI Review Meeting, which is unchanged: nine slides for a chosen PI, one question each with at most three figures taken from what the meeting already works out (or **Not available** with the reason, never invented), Quality health shown as not in the tool yet, the top themes of Learnings and Struggles, the open risks with **Record risk…**, the open improvements and AI initiatives with **Create Feature…** and **Record improvement…**, up to three focus areas and an action list; each question slide ends in an **Action** box. **Save to Git** keeps the Actions, focus areas and action list in a file of their own per PI, `pi-review-testing/PI-<pi>.json`, display names only (PRT-01…PRT-14).
- **Who sees it** — a new menu area in Admin → Role rights, "PI Review Testing (preview)", for Tool Owner, Admin and Scrum Master by default; `access.json` is now written with `permissions` 15, and an older file gives the page to those of the three roles it lists (PRT-01).

DF-1050, DF-1051, DF-1052, R-62, SM-610, SM-611, SM-612; LIM-540…LIM-544; TC-PRT-01…TC-PRT-11.

PR #136 by ponkritz.

## v18.4.2 — 2026-12-10

**Fixed**
- **Moves to between two PIs** (product owner, 10 Dec 2026) — when the last PI has ended and the next PI is dated later in Azure DevOps (PI 26.4 ended 11 Dec 2026, PI 27.1 from 10 Jan 2027), Moves to in Write review… (PI Review, My PI Review), the bulk review and the Close pop-up is now that next dated PI, from the dates, with the line "Between PIs — from the Azure DevOps dates." and no warning; before, the form said the PI dates were missing and suggested a PI by number. The number fallback and its warning stay when no later PI has dates, an undated PI lies between by number, or two PIs hold today; "PI Review starts from" still applies (PIR-25, PIR-18, PIR-33; KB-270, LIM-101).

DF-315; TC-PIR-309.

PR #135 by ponkritz.

## v18.4.1 — 2026-12-10

**Dependencies**
- vite 8.4.1 → 8.4.2 (with rolldown 1.3.4 → 1.4.0 and @oxc-project/types 0.160.0 → 0.161.0).
- electron 44.12.1 → 44.12.2 (desktop app, patch release).
- form-data 4.0.7 added for axios (wait-on, a test tool); electron-builder keeps 4.0.6.
- `pnpm audit`: unchanged — one moderate advisory, GHSA-c6wh-w8c3-cv3g (glob, build tool only, through electron-builder → @electron/asar), still without a fix that the asar package accepts.

PR #134 by ponkritz.

## v18.4.0 — 2026-12-09

**Added**
- **PI Review meeting date** — the Scrum Master and the Tool Owner set the date of each PI's PI Review meeting on Admin → PI Review setup → Review start (PI Review meeting, Edit meeting dates…), saved to Git with the PI Review form setup; an app before this version drops the dates when it saves the form setup, so update everyone with Force Update (PIR-218, LIM-530).
- **The reminder until the day before the meeting** — with a meeting date the PI review reminder goes on until the day before the meeting (also after the PI's end date) and shows both "PI X closes on … — in N days." and "PI Review meeting on … — in N days." (PIR-219).
- **Move to the next PI after the meeting** — from the day after the meeting, a pop-up asks each person to move their Features whose own review for the PI says Move to next PI: Yes to the PI the review names; Move N Features sets the Iteration Path of each Feature and its open User Stories (nothing else), Later asks again on the next opening; needs "Move to another Sprint or PI", dev.azure.com only (PIR-220, PIR-221, PIR-222, LIM-531, LIM-532).

DF-1040, DF-1041, DF-1042, DF-1043; R-61, SM-600, SM-601; LIM-530, LIM-531, LIM-532; TC-PIR-299…TC-PIR-308.

PR #133 by ponkritz.

## v18.3.1 — 2026-12-09

**Changed**
- **The PI review reminder pop-up shows only the count and the date** (PIR-214): "N Features to review for PI X" and
  "PI X closes on <date> — in D days.", then Later and Open My PI Review. The explanation below it ("Write the PI
  review of each of your Features … until your reviews are written") is removed, as the product owner asked. The
  notice on every page is unchanged (TC-PIR-296).

PR #132 by ponkritz.

## v18.3.0 — 2026-12-09

**Added**
- **PI review reminder** — when a PI is about to close (10 calendar days before its end date in Azure DevOps by default), everyone with Features assigned to them that are still Not reviewed on My PI Review for that PI gets a pop-up each time they open the tool ("3 Features to review for PI 26.4", Later / Open My PI Review) and a notice on every page, until their reviews for that PI are written; it stops after the PI's end date and shows nothing while the count is not known (PIR-214, PIR-215, PIR-216).
- **Review reminder days** — the Scrum Master and the Tool Owner set the number of days (1–60) on Admin → PI Review setup → Review start, saved to Git with the PI Review form setup; an app before this version drops the value when it saves the form setup, so update everyone with Force Update (PIR-217, LIM-522).

DF-1030, DF-1031, DF-1032, SM-590; LIM-520, LIM-521, LIM-522; TC-PIR-292…TC-PIR-298.

PR #131 by ponkritz.

## v18.2.1 — 2026-12-09

**Fixed**
- **E2E "TC-SPD-16: a failed fetch is shown as Last fetch failed" no longer fails when the stored failure time ends in .401 seconds.** The check that a failed fetch
  stores the time only (no reason: no "401", "denied", PAT or host) searched the whole stored entry, its `failedAt`
  time included, so a time such as `07:23:15.401Z` matched "401". The check now leaves the time out; the time itself
  is still checked to be a plain ISO time. Test-only change (TC-SPD-11, SPD-32, CI-12). The release run of v18.2.0 failed
  on it, so v18.2.0's web app was deployed but its tag and release were skipped.

PR #130 by ponkritz.

## v18.2.0 — 2026-12-09

**Added**
- **Content / Model Releases: the release folder below the group folder** — Admin → Streams → Stream mapping → Model releases from Windchill has a **Release folder** setting: N folders below the group folder (1 by default, as before), with the folder of the Location it gives ("Releases are read from folder 6 of the Location."). With 2, the folder below the group folder is a grouping folder (e.g. a product line or a year), shown in a Grouping folder column of the Windchill documents tab and not part of the release; the next one is the release and its sub folder the release number; documents in a group or grouping folder are counted rows, not releases. Every count of the stream (Release page, Pulse Check, the Monthly pack, the PI meeting, Create Feature) and S&S IT's exclusion use it. Saved with the shared setup in Git and read strictly (CMR-19, CMR-20).
- **The zero breakdown names the depth** — when no Windchill release is counted, the breakdown says when the documents are in the group folder but none has a folder at the set depth, and how many releases another depth would count in the month, with where to set it (CMR-21).

DF-1020, DF-1021, SM-580, KB-260; TC-CMR-19, TC-CMR-20 (UAT), TC-CMR-21.

PR #129 by ponkritz.

## v18.1.0 — 2026-12-09

**Changed**
- **The highest access applies for a person with several roles** (product owner, 9 Dec 2026: "Highest role / Access should be applied") — a person gets every menu area and action that **any** of their roles allows; a role's **Deny** now removes a right only when **none** of the person's roles allows it (before, any role's Deny won). A Tool Owner who is also a Team Member therefore keeps editing the fields of risks (the **Fields of risks** row in the Risks page ⚙) when Team Member denies *Risks: change, close, reopen and remove anyone's risk*. A person with one role and the default role (email not listed) are unchanged; access.json is read and written as before (CON-94, CON-104, CON-130).
- **Role rights says so** — the text above the matrix says that a person with several roles gets the most any of them allows and that a Deny applies only when no other role of the person allows the right; **Check access** names a Deny that does not apply ("Allowed by Tool Owner. The Deny of Team Member does not apply: another of their roles allows it.") (CON-94).
- **Admins: review your Denies.** A Deny is no hard block any more for someone who holds another role that allows the right; to withhold a right from a person, take it from (or deny it on) every role they hold (LIM-510).

DF-1000, DF-112; R-60, SM-570, SM-76, SM-502; LIM-510; TC-CON-58, TC-CON-90.

PR #128 by ponkritz.

## v18.0.0 — 2026-12-09

**Added**
- **Examples for each dropdown value** — in Edit… of a dropdown field of risks, improvements or AI initiatives (the title's list, Fixed and Adaptive dropdowns, the Status, the Tool) every value has an optional Examples text (up to 300 characters; no e-mail address, no token). Record … and Change… show them under each value of the open list and, once a value is picked, as "Examples: …" under the field; a Fixed dropdown with examples is the searchable list. The page's table and CSV export are unchanged (RCF-18, RCF-19, RCF-20).
- **Paste values…** — fills a dropdown's values and examples from a pasted Markdown table (header, separator and number column skipped), rows copied from Excel or Word, or "Value — Examples" lines; same names get the examples, new values are appended, nothing is removed; a preview counts both first (RCF-22).

**Changed**
- **Record pop-ups: just the field and its count** — the Record pop-up and Change… show no help sentences under the fields; a text with a limit shows its character count ("35 / 2,000"), the rules are in one ⓘ About these fields (RCF-21; RSK-02, RSK-04, IMP-02, AII-02, AII-03, RCF-04 changed; UI-STANDARDS §3).

**Breaking**
- **A kind whose dropdown values have Examples cannot be opened by v17.3.1 and older** (they write nothing over it): update every web and desktop client first. A list without examples is written as before (RCF-20, RCF-09 changed; LIM-504).

DF-990…DF-994, SM-560, R-51, LIM-504; TC-RCF-16 (UAT), TC-RCF-17, TC-RCF-18, TC-RCF-19.

PR #125 by ponkritz.

**Added**
- **Create Feature from an improvement or an AI initiative** — the managers of improvements and of AI initiatives who may create work items set the **Epic for created Features** once per kind (the item ⚙ on the page, or Admin → Pages & reports → Risks, improvements, AI initiatives, with the Epic picker) and then use **Create Feature…** on an entry: the Feature under that Epic, titled like the entry, assigned to the person chosen, its Description the **Feature DoD** typed, the entry's description and "Created from Improvement <id> in the Demand Planning app", with one User Story per **action item** typed in the pop-up (the field **Action items (optional)**, the button **Create Feature and 3 action items**); Create Feature… is offered on open entries only — a closed improvement or a Stopped AI initiative is reopened first; writes go to dev.azure.com only (RFE-01…RFE-05).
- **The column Feature** — the created Feature's ID (a link), its State and "n of m closed" for its User Stories; once the Feature is Closed or Done the managers are offered **Close…** (AI initiatives: **Set to Stopped…**), which ends the entry only after they confirm (RFE-06, RFE-07). **↻ Read the created Features again** stands among the table's buttons on the one row of its controls, before Columns / density / Export (`DataTable` `actions`, UI-40, RFE-06).

**Changed**
- **Data format (breaking):** a kind's file holding the Epic or a created Feature is written as **schema 4**; an app version before this one cannot open it (LIM-500). Files without them are written as before (RFE-08).

UC-52, UR-49, SR-56, UI-40; DF-980…985, R-55, SM-550…553, LIM-500…503; TC-RFE-01…07.

PR #125 by ponkritz.

## v17.4.0 — 2026-12-09

**Fixed**
- **Model releases from Windchill showed 0 in every month** — Content / Model Releases now reads the same S&S IT export, columns and Location column as the S&S IT page (CMR-18); splits the Location on "/" and "\\" and compares folder names with their inner spaces collapsed, non-breaking spaces included (CMR-15).
- **More Windchill date forms** — a zone in parentheses ("(UTC)"), an IANA name ("Etc/UTC", "Europe/…"), "+0000 UTC", "Coordinated Universal Time", "… at 9:15 AM" and "27-10-2026" are read, as written (no time-zone conversion); every value read before reads the same (CMR-16). The date reading is shared with S&S IT and ECP, so their exports read these forms too: the same logic everywhere.
- **The date column** — a column named "Last Modified" dates the documents first; otherwise a modified or date column that is not a person or flag column ("Modified By", "Creator", "Modifier", "… User"), otherwise as before (CMR-17). This rule is shared with S&S IT and ECP too.

**Added**
- **Why no Windchill release is counted** — when the month's Windchill count is 0 while the export has documents, the Content / Model Releases page and its Windchill documents tab show where the documents drop out (read, with a Location, at the folder level, in a group folder, in a model folder, with a readable date, in the month), the most common folder names at the level, the months that do have releases and the date column, and say when the folder level may be one too deep (CMR-14).

DF-971, DF-972, DF-973, SM-546; KB-255; TC-CMR-14…18.

PR #127 by ponkritz.

## v17.3.3 — 2026-12-09

**Dependencies**
- Updated within the current ranges: oxlint 1.96.0 → 1.97.0 (with its platform bindings).
- Open, not fixable here: GHSA-c6wh-w8c3-cv3g (glob ≤ 14.0.5, moderate) through electron-builder → @electron/asar 3.4.1, which calls glob 7's callback API (`promisify(glob.glob)`) that glob 14 no longer has. Build-time only, for the desktop packager.

PR #126 by ponkritz.

## v17.3.2 — 2026-12-09

**Fixed**
- **E2E TC-GIT-28 no longer fails at random** — the scenario's mocked GitHub now answers from the first page load on
  (a `routes` option of `openPage` in `e2e/helpers.mjs`), instead of being added after it and reloading. Before, the
  first start's late requests reached the mock while the page reloaded, so its listing of the on-prem view data
  (`azure-data`) satisfied the wait for the start-up reads, and the tested page's own listing could then land in the
  window that must hold only Stream-mapping reads. The assertion (GIT-36: the load never reads `azure-data`) is
  unchanged; test-only change (TC-GIT-28, CI-12).

PR #124 by ponkritz.

## v17.3.1 — 2026-12-08

**Changed**
- **Risks, Improvements and AI Initiatives: the table's controls on one line** — the filters (each with its name in the button, e.g. **Status: All**), **Search**, **Reset filters**, **Filter by column** and **Group by**, then **Columns**, **Wrap text**, the density and **Export** on the right stand on one line of one height (36 px, `--control-height`); the Search box is no longer taller than the other controls; the line wraps only where the window is too narrow, there are more filters or the table is grouped. The On-Demand tables, Team Capacity and the other tables are unchanged (UI-40, UI-37, REC-10; LIM-497).

TC-UI-36.

PR #123 by ponkritz.

## v17.3.0 — 2026-12-08

**Added**
- **Review filter on My PI Review** — next to State, **My review** (**Their review** for another person) filters by the review status: Reviewed, Not reviewed, Not reviewed — review for another PI, Not read, Reading… (those present, in that order); nothing ticked = all; the count, Export, Select every row shown and Update review follow the rows shown, and Reset filters clears it (PIR-212).

**Changed**
- **The top of My PI Review** — the intro is one short sentence; the switch Features assigned to me / My Epics (as Product Owner) is at the top of the page on the row of the page actions; the rest of the explanation (who sees what, Review…, Edit review…, Update review for …, where an Admin grants another person's view) is in the table's ⓘ Info, and beside the disabled Person only the short reason stays (PIR-213; PIR-24, PIR-71, PIR-211 amended).

TC-PIR-290, TC-PIR-291.

PR #121 by ponkritz.

## v17.2.0 — 2026-12-08

**Added**
- **DP milestone Sprints: Last run and Next run on this computer** — the panel in Admin → Streams → Bulk creation shows when the job last checked or ran in this browser or desktop app, who was signed in (display name) and its totals ("3 moved and closed, 1 IQOQ moved, 1 failed" or "Nothing due"), with **Show in Background jobs →**, and one sentence for the next run from the job's own rules ("Already checked today on this computer — next at the first fetch tomorrow", "Not on this computer: Automatic updates are Off", …). Kept in local storage only (`demand-planning-dp-milestone-last-run-v1`), never in Git or a backup (DMS-22, DMS-23).

DF-970, SM-545, LIM-496; TC-DMS-16, TC-DMS-17.

PR #119 by ponkritz.

## v17.1.0 — 2026-12-08

**Fixed**
- **Content / Model Releases: Windchill releases in the month of their documents' Last Modified, as for S&S IT** — a Last Modified written with a time-zone name ("2026-10-02 09:15:23 CEST", "… UTC", "… GMT", "+01:00"), a two-digit year ("10/5/26 9:15 AM", "01-Oct-26"), year first with slashes or dots ("2026/10/01 09:15"), a leading weekday or Java's "Thu Oct 01 09:15:23 UTC 2026" is now read, as written (the day is never moved), so those model releases are counted in their month on the Releases table, the tile, Pulse Check and the Monthly pack. The same reading applies to S&S IT, ECP and every other Windchill export (one date column per export, unchanged; every value read before reads the same) (CMR-13, CON-71; KB-254).
- In a month without any release the page keeps its tabs (Windchill documents included), and "Show: All months" is offered also without the Azure DevOps data (CMR-13).

**Added**
- **Windchill documents tab: "Dated by" and undated documents** — the tab says which column dates the documents ("Dated by: Last Modified") and warns "n documents without a readable Last Modified date: not counted in any month — for example “…”" (or that the export has no date column); ⓘ What was counted names the column and the number (CMR-13).

DF-969; TC-CMR-13.

PR #122 by ponkritz.

## v17.0.0 — 2026-12-08

**Added**
- **A list for the title of risks, improvements and AI initiatives** — in Edit fields…, Edit… on the title now offers **Type: Text (one line) or Adaptive dropdown**; as an Adaptive dropdown the title gets **starting values** (＋ Add value, ↑ ↓, Remove; up to 200 of up to 80 characters) entered in Settings. The Record pop-up and Change… offer the titles recorded before, then the starting values; a person picks one or types a new title, which is offered to everyone after the save. Nothing is pre-filled; titles recorded before are left as they are, and the page filters by the title too (RCF-15).
- **The title's values never change titles** — renaming or removing a starting value, or changing the title back to Text, only stops offering it; no entry's title is changed or deleted and Save to Git asks nothing for it (RCF-16).

**Changed**
- **"Risk category"** — the default name of the risks' title field is now Risk category (was Risk): the form, the page's column and export, the field list and the Risks slide use it while the risks' fields were never saved. Fields of risks already saved to Git keep their name — a manager renames it in the Name box of Edit… on the title. Record Risk, the page Risks and the Risks slide keep their names (RCF-17).

**Breaking**
- **Update every web and desktop client first**: once a kind's title is an Adaptive dropdown, v16.0.0 and older cannot open that kind's file — they record and change nothing in it and write nothing over it (LIM-492). A title left as Text is written as before.

DF-958, DF-959, DF-960, SM-541, R-51, LIM-492; TC-RCF-12, TC-RCF-13, TC-RCF-14, TC-RCF-15.

PR #120 by ponkritz.

**Added**
- **Data and Insights tabs on Risks, Improvements and AI Initiatives** — each records page now has the tabs **Data** and **Insights (n)** (REC-10, REC-13).
- **Columns, Group by, Filter by column and Save view for everyone on the records table** — show, hide and reorder the columns; group and filter by the Status, the Fixed dropdowns and the other list fields, as the other tables of the app (REC-10).
- **An order of the entries for everyone** — the holders of the kind's manage permission move entries with **↑** / **↓** on each row (keyboard-accessible, the focus stays on the moved row). The order is saved at once in the kind's own file and shown to everyone by default; a header sort still sorts the view and **Reset layout** returns to the order. While the table is sorted or grouped, the arrows wait with the reason. A new entry goes to the end; a removed entry leaves the order (REC-11, REC-12).
- **Insights over the page's entries** — the On-Demand Insights tab (charts, summary tables, pivots, narratives, filter row, colours, Export PDF) by every shown field, the Status, Recorded by, Recorded and Last changed (Closed for improvements). Everyone sees the charts; the managers of the kind set them up, saved for everyone in the kind's file. The tab loads only when it is opened (REC-13, REC-14).

**Changed**
- **The Risks slide follows the order** — once the managers have set an order, the PI Review Meeting's Risks slide lists the open risks in it (REC-16).
- **Two saves meanwhile** — the records merge as before; the order merges as one entry (the later order wins whole, LIM-495); the charts take the side that changed them, else merge chart by chart (REC-15, GIT-17).
- **A chart names a value by its label** — after a manager renames a Fixed or Adaptive value or a status, a chart filter naming the old label matches nothing until edited (LIM-494).

**Breaking**
- **Update every web and desktop client first**: once a kind's file holds an order or charts (schema 3), earlier versions cannot open that kind's file — they record and change nothing in it and write nothing over it (REC-17, LIM-493). A file without them is written as before.

DF-961…DF-968, SM-542, SM-543, SM-544, R-52, LIM-493, LIM-494, LIM-495; TC-REC-10…TC-REC-17 (TC-REC-11, TC-REC-13 UAT).

PR #120 by ponkritz.

## v16.1.0 — 2026-12-08

**Added**
- **State filter on My PI Review** — the filter row has **State** after Person: the Azure DevOps States of the Features listed (as on PI Review), nothing ticked = all States; the count, Export and the Features ticked for Update review follow the rows shown, "No Feature matches the filters." when none is left, and Reset filters clears it (PIR-211).

TC-PIR-289.

PR #117 by ponkritz.

## v16.0.0 — 2026-12-08

**Changed (breaking)**
- **Fields of risks, improvements and AI initiatives, set up by their managers** — Admin → Pages & reports → Risks, improvements, AI initiatives → the kind → **Fields of …** (also in the page's ⚙): the holders of the kind's manage permission add up to 30 fields — Text, Long text, Fixed dropdown, Adaptive dropdown, Date, Number, Assigned To —, give dropdowns their values, rename, order (↑ ↓), hide or remove any field but the title and the Status, and rename or add Status values (Open, Closed and Stopped stay). The fields show in that order in the Record pop-up, Change…, the page's columns and CSV export and, for risks, the PI Review Meeting's Risks slide (at most five, the others named); the page gets a filter for each dropdown and Assigned To field. Removing a field or a value that entries use asks first ("Delete values of …?"), then saves in one commit with an entry in Changes; the Git history keeps the old values (RCF-01…RCF-14, UC-51, UR-48, SR-55). On the pages Risks and Improvements the Status column now follows the field order (after Features, before Recorded by; RSK-08, IMP-05 changed).
- **Breaking — the data file of a kind changes format once its fields are saved**: `risks/risks.json`, `improvements/improvements.json` or `ai-initiatives/ai-initiatives.json` becomes schema 2 with the field setup and the values of the added fields; app versions before this one refuse that kind's file ("another schema") and write nothing over it — update everyone with this release. A kind whose fields are never saved keeps its file byte for byte (RCF-01, RCF-09; RSK-05, IMP-03, AII-04 changed).
- **Breaking — who sets the fields changes**: the field modes (Optional / Required / Hidden) move from the Records setup (Shared setup in Git) to Fields of …, edited with the kind's manage permission (by default Tool Owner, Admin and Product Owner); the Records setup keeps On / Off. Modes saved before are taken over until a kind's fields are first saved (RCF-06; REC-01, REC-07, REC-08, AII-02, AII-03, PIR-204 changed).

DF-950…DF-957; R-51, SM-536…SM-540; LIM-486…LIM-491; TC-RCF-01…TC-RCF-12 (TC-RCF-12 UAT); changed TC-REC-01.

PR #116 by ponkritz.

## v15.47.1 — 2026-12-08

**Fixed**
- **Releases in the PI reads the Windchill exports** — the PI Review Meeting's Releases in the PI no longer says "Releases of Windchill exports are not read by the meeting": every ticked Windchill stream (S&S IT, ECP — each of its exports —, a custom Windchill stream) counts the releases of its imported export exactly as Pulse Check counts them for a month, each release once over the PI; a Windchill release goes by its months, kept when one of them is a month of the PI (the month whose 15th is inside the PI's dates). A stream without an imported export shows "—" with "No Windchill export imported for <stream>"; Releases per Epic lists the releases as Completed (PIR-208; PIR-54, PIR-161 changed).
- **Content / Model Releases counts in the meeting as on its page** — its Azure DevOps and model releases together, each once, and S&S IT no longer counts the documents counted for Content / Model Releases (PIR-209).
- **No Release Classification for a Windchill row** — the column shows "—" without a note; DP, CP and the other Azure DevOps streams are unchanged (PIR-210).

DF-948, DF-949; SM-535; LIM-485 (LIM-216, LIM-311 updated); TC-PIR-285…TC-PIR-288 (E2E `pi-meeting-executive.e2e.mjs`).

PR #115 by ponkritz.

## v15.47.0 — 2026-12-08

**Changed**
- **PI Review Meeting: Repeat carry-overs over a set number of PIs, and long-running Features** — the slide lists each Feature of the PI carried forward in at least N PIs in a row (N: the new Meeting presentation setting "Repeat carry-overs: at least (PIs in a row)", 2 to 8, default 2 as before) or long-running by the months per Epic of "Long-running after (months)", whatever its stream; each Feature once, with why it is listed, its created date and months open (PIR-206; PIR-53, PIR-58, PIR-85 changed).
- **PI Review Meeting: Assigned To on the risk slides** — Repeat carry-overs and Long-running Features show the Feature's Assigned To (display name only; an e-mail or none "—") instead of the Product Owner, in the HTML deck and the .pptx; the other slides keep the Product Owner (PIR-207; PIR-57, PIR-68 changed).

DF-946, DF-947; SM-534; LIM-484; TC-PIR-283, TC-PIR-284.

PR #114 by ponkritz.

## v15.46.0 — 2026-12-08

**Changed**
- **Content / Model Releases** — the Content stream is renamed **Content / Model Releases** everywhere it is named (Release Details, Pulse Check, the Monthly pack, Admin → Streams, My settings); "Content" stays its earlier name and the key of every stored setting and Git file, so connections, Epics, naming patterns and Monthly pack lines set up for Content keep working, also with earlier app versions (CMR-01, CMR-02, CMR-10, CMR-12; UC-50, UR-47, SR-54).

**Added**
- **Model releases from the S&S IT Windchill export** — the Tool Owner sets a Location folder level and the group folder names (Admin → Streams → Stream mapping); each model folder in a matched group folder is a release, its sub folder (e.g. "1.0", "v2.0") the release number when a document lies in one, counted once (CMR-05); the matching documents of the S&S IT export feed Content / Model Releases: one Releases table with a Source and a Group column and a Windchill documents tab, one count in every place the stream is counted, and the same QMS-0025 match, Create Feature and bulk Create Features under the stream's one Epic; new Features are titled with the release name only, Features titled "Content | …" keep matching; the matched documents no longer count for S&S IT (CMR-03, CMR-04, CMR-06…CMR-09, CMR-11). Limitations LIM-480…LIM-483.

Test cases TC-CMR-01…TC-CMR-12 (TC-CMR-06 UAT, E2E `content-model-releases.e2e.mjs`); DFMEA DF-940…DF-945; security SM-530…SM-533 (R-03, R-04, R-05).

PR #110 by ponkritz.

**Added**
- **Record Improvement and Record AI Initiative** — next to **Record Risk**, Home has the buttons **Record Improvement** and **Record AI Initiative** (in the classic view: the profile menu, in the same order). Both open the Record pop-up of the risks for their kind: one block per entry with a **title** that suggests what was recorded before or takes your own words, a **description** and the **Features** it applies to, **＋ Add another …**, then **Save to Git** (IMP-01, IMP-02, AII-01, RSK-01).
- **An AI initiative** also has its **Tool** — a list that learns: the tools recorded before, most used first, then ChatGPT, Claude and In-house tool, ending with **Other — type your own**; what you type is the tool, and it is suggested to everyone from then on —, its **Status** (Idea, Trial, In use, Stopped; a new one starts at Idea) and its **Benefit** in one line. The tool is a name only: the app connects to no AI tool (AII-02, AII-03).
- **Risks, Improvements and AI Initiatives are pages under Data Insights** — each lists every entry of its kind with who recorded it, with search, sort, export, **Record …** and, per row, **Change…**, **Close** / **Reopen** (risks and improvements) and **Remove…**. The Record pop-up holds the form only, with a link **See all …** to the page; the count of the former tab "All AI initiatives (n)", which disagreed with its table, is gone with the tab (REC-01, REC-02, REC-03; RSK-08, IMP-05, AII-06 changed).
- **Rights per page** — in Role rights each page has a menu area (**Risks**, **Improvements**, **AI Initiatives**; by default every role) and a permission to change, close and remove **anyone's** entries (`risks.manage`, `improvements.manage`, `initiatives.manage`; by default Tool Owner, Admin and Product Owner), in the new group **Risks, improvements and AI initiatives** (permissions 14). They replace the rights PI Review Meeting: conduct gave; a roles file saved before gives them also to the roles that held that permission, so nobody loses a right. The recorder still changes their own entries, and everyone still records from Home (REC-04, REC-05; RSK-09 changed).
- **Setup per kind** — Admin → Pages & reports → **Risks, improvements, AI initiatives** (or the page's ⚙), for the holders of **Shared setup in Git** (by default Tool Owner and Admin): **On / Off** per kind — off hides its Home button, profile-menu entry and page, and for risks the monthly question (the PI Review Meeting keeps its Risks slide of the risks recorded before); nothing recorded is removed — and **Description**, **Features** (and for AI initiatives **Benefit**) each **Optional**, **Required** or **Hidden**. Shared with the team in `records-setup.json` in Git; until it is set, everything is as released (REC-06, REC-07, REC-08; RSK-10, PIR-204 changed).
- **A file per kind in Git storage** — `improvements/improvements.json` and `ai-initiatives/ai-initiatives.json`, with display names only: saves are queued and merged by id (a removal always wins), the files are read strictly, and an e-mail address or anything that looks like a PAT or token is refused in every text field. Nothing is written to Azure DevOps (IMP-03, IMP-04, AII-04, AII-05).

**Unchanged**
- **The risks file** — `risks/risks.json` keeps its path and format and is read exactly as released: a hidden or newly required field never changes or refuses an entry recorded before (RSK-05, REC-07). The monthly question asks about risks only, and the PI Review Meeting has no slide of improvements or AI initiatives (IMP-06, AII-07).

**Technical**
- The mechanics of the three kinds are shared (`src/records.ts` with a descriptor per kind; one pop-up, `RecordDialog`); the pop-ups, the three pages and the setup load on demand, and the main script stays under the limits of NFR-08 (REC-09).

DF-897, DF-902…DF-909, DF-911, DF-912…DF-918; R-47, SM-496, SM-498, SM-499, SM-500, SM-501…SM-506; LIM-448, LIM-449, LIM-450, LIM-467, LIM-468, LIM-469, LIM-470; TC-IMP-01…TC-IMP-06, TC-AII-01…TC-AII-07, TC-REC-01…TC-REC-09; re-checked TC-RSK-01, TC-RSK-02, TC-RSK-08, TC-RSK-09, TC-RSK-10, TC-PIR-279.

PR #110 by ponkritz.

## v15.45.0 — 2026-12-08

**Added**
- **PI reviews stored in Git, one file per person** — the PI reviews are kept in the Git data repository (`pi-review/discussions/PI-<pi>/<name>.json`, display names only), written by every review posted from the app and by a check against Azure DevOps once a week or on **Check now** in My PI Review, so PI Review, My PI Review and the PI Review Meeting show them at once instead of reading every Discussion (DSC-01…DSC-14; changed SR-44, PIR-01, PIR-05, PIR-07, PIR-42; LIM-461…LIM-466).

DF-930…DF-939, R-50, SM-520…SM-524; TC-DSC-01…TC-DSC-15 (TC-DSC-15 UAT); changed TC-PIR-06, TC-PIR-07, TC-PIR-42, TC-PIR-34, TC-PIR-46, TC-PIR-62.

PR #112 by ponkritz.

## v15.44.1 — 2026-12-08

**Fixed**
- **Reading the Discussions is faster** — a Feature or User Story that has no comments (as the last fetch says) is no longer requested from Azure DevOps, and the others are read 6 at a time instead of 3; when Azure DevOps asks the app to slow down, the progress line now says how long it waits. This speeds up Read all Discussions, My PI Review and Conduct / Open PI Meeting (PIR-205, PIR-06; TC-PIR-282, TC-PIR-04; LIM-460; DF-910).

PR #111 by ponkritz.

## v15.44.0 — 2026-12-07

**Added**
- **PI Review Meeting: Learnings and Struggles per person as a table** — each person gets one or two slides with their Learnings and their Struggles as points; the same point made on several Features is one point, with the titles of those Features beside it, and points of similar wording are joined (PIR-201, PIR-202; TC-PIR-276, TC-PIR-277, TC-PIR-281).
- **PI Review Meeting: Risks slide** — the open risks of the PI's Features, and those without a Feature, with who recorded them and when; when the risks cannot be read the slide says so (PIR-204; TC-PIR-279).
- **Record Risk** — on Home and in the profile menu: record one or more risks (a title, an optional description, the Features they apply to), saved to Git storage in `risks/risks.json` and seen by everyone with their recorder's name. The title offers the titles recorded before, most used first, or your own. All risks lists them; the recorder and the people who conduct the PI meeting can close or remove a risk. Once a month the app asks whether you see any risks (RSK-01…RSK-11; TC-RSK-01…TC-RSK-12).

**Changed**
- **PI Review Meeting: the slides per Feature are hidden by default** — the per-person tables take their place; a team that saved its Meeting presentation keeps what it saved, and Sections per person can be shown again in the setup (PIR-203; TC-PIR-278).

PR #109 by ponkritz.

## v15.43.0 — 2026-12-07

**Changed**
- **PI Review Meeting: saved presentation settings are stored in full** — when the Meeting presentation is saved, `pi-review-form.json` now holds every value (footer, title, subtitle, colours, slide order, title page and the rest), not only those that differ from the defaults. A default changed in a later version therefore no longer changes the deck of a team that saved its settings. Files saved before load as before and are written in full at their next save; a team that never saved its Meeting presentation still follows the defaults of the version in use. Two saves made at about the same time still merge key by key (PIR-200, PIR-58; decision D7; TC-PIR-275; LIM-340; DF-884).

PR #108 by ponkritz.

## v15.42.0 — 2026-12-07

**Changed**
- **Desktop installers are built only where asked for** — CI builds and publishes the Windows installer and the macOS disk image only in a repository whose Actions variable `BUILD_INSTALLERS` is `true`. This repository does not set it: every pull request and merge is still validated and now also **checks the desktop app without an installer** (packaged as a folder, then started: the window opens, the app renders, the page cannot reach Node.js — CI-15, TC-CI-11), tested end to end, tagged, released (without installer files) and deployed as the web app, while the `desktop-latest` release keeps the last installers published here, so a desktop app installed from this repository finds no newer build. A copy of the repository that sets the variable builds its own installers and must point its desktop app at its own `desktop-latest` release (CI-14, CI-01…03, CI-10; TC-CI-10; LIM-439; DF-883).

PR #106 by ponkritz.

## v15.41.3 — 2026-12-07

**Changed**
- **Smaller first download, second step** — the main script is 899 KB (282 KB compressed) instead of 950 KB (297 KB): the code that writes to Azure DevOps (saving hours, creating and closing items), the one-file-per-row pages and row locks in Git, the Month Task jobs, the guided tour and the values shown in the ⚙ pop-ups load at their first use instead of with the first screen; what the app reads at start is unchanged. A write whose code cannot be loaded fails with its ordinary error (NFR-08; TC-PERF-01; DF-882).

PR #105 by ponkritz.

## v15.41.2 — 2026-12-07

**Changed**
- **Smaller first download** — the main script is 950 KB (297 KB compressed) instead of 1,532 KB (about 485 KB), which was over the 1 MB limit: My dashboard (with its charts and block editor) and the pop-ups opened by a click (Setup guide, Settings search, Add page, My menu, View as, page settings) load when first opened, so a start view of My dashboard shows "Loading the page…" for a moment first; the shared logic the first screen does not need (Tool Validations, the dashboards' data sets, the Monthly pack, the DP milestone plan, the publish scheduler, the synthetic sample, page files in Git, the PI Review form setup) loads just after it or at its first use; nothing else changes. A build check fails above 1,000,000 bytes (300,000 compressed) (NFR-08; TC-PERF-01; DF-404, DF-882).

PR #60 by ponkritz.

## v15.41.1 — 2026-12-07

**Changed**
- **CI actions updated** (Dependabot): `actions/checkout` v7.0.1, `actions/setup-node` v7.1.0, `pnpm/action-setup` v6.1.1, `actions/upload-artifact` v7.0.2, `actions/download-artifact` v8.0.2, `actions/configure-pages` v6.0.0 and `actions/upload-pages-artifact` v5.0.0, each still pinned to its commit SHA. No change to the app (CI-09…CI-12).

PR #103 by ponkritz.

## v15.41.0 — 2026-12-07

**Changed**
- **The on-prem views' data from Git loads after start, file by file.** In the web app the copies of the on-prem views saved to Git are no longer read before the app is usable: they wait until the shared connection setup is in place and the Time Writing fetch at start has ended (at most 60 seconds), then load one file after another when the browser is idle, each shown as soon as it is read. The app answers clicks while they come in; the Git storage read at start no longer includes them (GIT-47, FET-21, SPD-33; LIM-438).

DF-881; TC-GIT-46.

PR #102 by ponkritz.

## v15.40.0 — 2026-12-07

**Changed**
- **DP milestone Sprints once a day per person.** Each DP release's Feature is matched once a day on each computer and kept in that browser (release keys and IDs only); later plans that day — each fetch, the DP column, the Admin panel — use it, so they take milliseconds instead of seconds on a large board. The job runs at most once a day per person; a milestone set to Done during the day is handled the next day (DMS-21, DMS-10; LIM-437).

DF-880, SM-492; TC-DMS-15, TC-DMS-14.

PR #101 by ponkritz.

## v15.39.0 — 2026-12-07

**Changed**
- **DP milestone Sprints: Status Done is enough to close.** A PRD, SFV or DT User Story is now closed when its milestone's Status (DRPCStatus, DRfHStatus, DDTStatus) is Done, even without a date. With a date and a Sprint that holds it, the story is still moved to that Sprint first. Without a date, with a date in the future, or with no Sprint (or several) for the date, it is closed where it is, not moved, and the column and the job name the reason. IQOQ is unchanged (DMS-02, DMS-05, DMS-06).

DF-858, DF-860; TC-DMS-02, TC-DMS-04.

PR #100 by ponkritz.

## v15.38.1 — 2026-12-07

**Fixed**
- **The web app froze after each Time Writing fetch** since v15.38.0: DP milestone Sprints worked out its plan for everyone, on every page, also with the switch Off. It is now worked out only while the switch is On or Release Details → DP or the Admin panel is open, the job reuses it, and the matching is 3–4× faster with the same results (DMS-20, KB-253).

DF-879; TC-DMS-14.

PR #99 by ponkritz.

## v15.38.0 — 2026-12-07

**Added**
- **DP milestone Sprints** (preview, **Off by default**) — for each DP release the app can keep the milestone User Stories under the release's Feature on the Time Writing connection by itself: when **PRD** (DRPC), **SFV** (DRfH) or **DT** (DDT) is Done, its User Story (e.g. "PRD : Review of Deliverables (…)") is moved to the Sprint whose dates hold the done day and closed; every **IQOQ** story is only moved, to the latest of those Sprints, for a person to verify and close. Only New or Active stories are changed, a story with open Tasks is moved but not closed, and a release or story that is not clear (no or two Features, no or two stories, different done days, several Sprints) is skipped with the reason — nothing is written on a guess (UC-45, UR-42, SR-49, DMS-01…DMS-09).
- **The switch and the preview** — **Admin → Streams → Bulk creation → DP milestone Sprints**: Automatic updates On / Off and an optional day "Only milestones done on or after", shared and saved straight to Git by the roles with *Stream options*. Off writes nothing and shows the totals with **Show the list**; switching On is confirmed with those totals (DMS-14…DMS-16).
- **Who it runs for** — as the background job **DP milestone Sprints**, without a button, for a person whose roles allow *Change the state*, *Move to another Sprint or PI* and the new right **DP milestone Sprints** (by default Tool Owner and Admin; the roles file is now written as permissions 13), after each fetch, each story once per page load; never with the sample, in View as, for a read-only role or without Git storage. The milestone dates are only read (the DP server may be on-premises); every write goes to dev.azure.com through the existing State / Iteration Path change. Background jobs names every story moved, closed or failed, and each changed story gets an audit entry (DMS-10…DMS-13, DMS-17, DMS-19).
- **Release Details → DP: the column Milestone User Stories**, after Milestones — per milestone the story's number, State and Sprint and what is due or why it is skipped; searched and exported with the table (DMS-18).

**Changed**
- **A date between two Sprints uses the last Sprint before it** — for the milestone User Stories (DMS-05) and for **Sprint from** when a DP release's Feature is created (EPS-10): a date in a gap, such as the days in December without a Sprint, gives the last Sprint that finished before it, with a note; a date inside a finished Sprint still keeps the default Sprint on creation. Only User Stories, never the Feature.

**Known limits**
- Not yet run against a live Azure DevOps organisation: a process rule may refuse a close or a finished Sprint, which is then reported per story (LIM-431). The column is text without links (LIM-432); Show the list cuts long lines unless Wrap text is ticked (LIM-433); creation's rule for a date inside a finished Sprint is unchanged (LIM-435); the plan is shown only where the Time Writing PAT is, and the job needs Git storage (LIM-436).

DF-856…DF-878, DF-391; R-45, R-02, R-03; SM-486…SM-491, SM-280; LIM-431…LIM-436; TC-DMS-01…TC-DMS-13, TC-EPS-08

PR #98 by ponkritz.

## v15.37.0 — 2026-12-07

**Added**
- **Every load of a connection is measured, whatever its source** — besides every Azure DevOps fetch, a load of a connection's copy from Git is measured too (Load from Git, the fallback of a fetch that cannot run, the on-prem view data read at start in the web app, Load on-prem data from Git, Load everything from Git): duration, items, requests to Git and longest freeze. Each measurement names its **source**, Azure DevOps or Git copy; each source keeps its own last 5 measurements and its own Normal / Heavy class (SPD-29, SPD-30, SPD-31; SPD-01, SPD-03, SPD-04 amended).
- **Every connection is listed** — My settings → Connection speed has one row for every connection saved on this computer, with a column **Source**. A connection without a measurement shows why: "Last fetch failed {date and time}" (with the reason while the app stays open), "No PAT on this computer" or "Not fetched on this computer yet". A failed fetch still records no measurement; only its time is kept until the next fetch that succeeds (SPD-32; SPD-08 amended).
- **Git storage at start is measured** — the read of the shared files at start, from loading the planning data until the connection setup, the on-prem view data (web app) and the Windchill exports have been read: duration, requests and longest freeze, the last 5 kept (SPD-33).
- **How long each page takes to draw** — every page opened is measured from the start of drawing it until it is on screen, with the longest freeze; not while the guided tour runs, when the page is left before it is on screen or while the window is hidden. Data a page reads after it is on screen is not included (SPD-34).
- **Tables Git storage and Pages** in My settings → Connection speed, below the connections: the latest read or draw, the median of the measurements kept and the longest freeze; pages with the slowest median first. No class and no override (SPD-36).
- Everything measured stays on this computer — `demand-planning-connection-speed-v1` and the new `demand-planning-page-speed-v1` in local storage: IDs, times and numbers only (the key of an On-Demand page repeats its name, as its ID does), never in the app state, a backup, a snapshot, Git or SharePoint (SPD-35, SPD-03). The class and the override still change no fetch and no load (SPD-07 amended).

**Fixed**
- The history of a finished item without a close date is no longer read again at every fetch when it holds no move into a finished state: the read is remembered per item version in this browser, and the two local records of the history reads hold at most 5,000 entries each (FET-24, KB-252).

Limitations LIM-424…LIM-430. DF-843…DF-855; R-44, SM-479…SM-485; TC-SPD-09…TC-SPD-16, TC-FET-13, TC-FET-14.

PR #97 by ponkritz.

## v15.36.0 — 2026-12-07

### Added

- **The desktop app asks before its window is left** (ACT-52, ACT-49): closing, reloading or updating the desktop app while Time Writing has unsaved hours, a save is still pending or a background job is running now shows a box **Leave Demand Planning Hub?** with **Stay** (the default) and **Leave**. Before, unsaved Time Writing hours were dropped without a question (LIM-420, closed). TC-ACT-43, TC-ACT-46; DF-841.

PR #96 by ponkritz.

## v15.35.0 — 2026-12-07

**Changed**
- **Time Writing: an unsaved row has its own colour** — every row the Save button counts (hours that differ from the saved value, a row ticked to add) is amber over the whole row, in the light and the dark theme, and says **Unsaved**; the mark goes when the row is saved, typed back or unticked. On the screen only: not printed, not exported (ACT-39, ACT-40).
- **Time Writing: only the rows being saved are locked** — while a save runs, the rows it writes are read-only and say **Saving…**; every other row stays editable, and the page is no longer read-only as a whole. What is changed meanwhile is kept and saved with the next Save (ACT-41, ACT-42; changes ACT-06).
- **One save at a time** — while a save runs, Save reads "Saving…" and ＋ Add a new activity, Close Features, Close Tasks and Edit hours… are disabled, with the reason next to Save; nothing is queued (ACT-44).

- **Time Writing asks before unsaved changes are lost** — with unsaved changes, opening another page, changing the month or the person, starting View as and Take the tour ask **Discard the unsaved Time Writing changes?** (Keep editing / Discard changes). In a browser, closing or reloading the tab brings the browser's leave warning; the desktop app does not ask yet when its window is closed, reloaded or updated (LIM-420). A save that runs goes on in the background; a row of it that fails after Discard changes does not keep its hours and is named in Background jobs (ACT-45, ACT-46, ACT-47, ACT-49, ACT-50, ACT-51; closes LIM-417).

**Fixed**
- **A row whose save failed keeps what was typed** — its hours and its tick stay, the row stays marked Unsaved, is named in the result and is written by the next Save; before, every typed value was cleared after a save. A Task that was added but whose hours failed is counted as added and named "Task #… added, its hours not saved" (ACT-43, KB-250).
- **Typed hours and ticks no longer carry over to another month or person** — a change of the month or the person starts Time Writing anew and empty (also the result message, the Leave to add fold, the suggestions filter and Close Features / Close Tasks); before, a row ticked in one month showed ticked in another and Save would have added it there (ACT-48, KB-251).

LIM-416, LIM-418, LIM-419, LIM-420…LIM-423 (LIM-417 closed); TC-ACT-32…TC-ACT-45 (TC-ACT-32 and TC-ACT-38 are UAT).

PR #95 by ponkritz.

## v15.34.1 — 2026-12-07

**Dependencies**
- Updated within the current ranges: oxlint 1.95.0 → 1.96.0, vite 8.3.8 → 8.4.1; transitive: rolldown 1.2.19 → 1.3.4, @oxc-project/types 0.156.0 → 0.160.0 (the wasm runtime packages @napi-rs/wasm-runtime, @emnapi/* and @tybys/wasm-util are no longer needed).
- Open, not fixable here: GHSA-c6wh-w8c3-cv3g (glob ≤ 14.0.5, moderate) through electron-builder → @electron/asar 3.4.1, which pins glob 7 (asar 4 is ESM-only). Build-time only, for the desktop packager.
- Test set-up: the end-to-end suite starts its preview servers with vite's `--bypass-lock`; from vite 8.4 a second preview process for the same project is refused, and the suite serves the build once per test file.

PR #94 by ponkritz.

## v15.34.0 — 2026-12-06

**Added**
- **Connection speed** — every fetch of an Azure DevOps connection is measured on your computer: how long it took, how many items and requests, and the longest time the page stopped responding. **My settings → Connection speed** lists each connection with its last fetch and a class, **Normal** or **Heavy** with the reason (median of the last three fetches over 5 s, more than 2,000 items, or the page not responding for more than 0.5 s; back to Normal after three fetches in a row under all three), and an override per connection (Automatic, Always cache, Never cache). Measurements, class and override stay in this browser or desktop app — numbers only, never in Git or a backup — because speed differs from computer to computer and network to network. The three thresholds are shared: **Admin → Capacity & time → Thresholds → Connection speed**. For information only: in this version the class and the override do not change how a connection is fetched (SPD-01…SPD-08).

**Changed**
- **A save of one item no longer fetches the whole Time Writing backlog** — after setting an item to Active or closing it, the Edit form, a state check, Move Feature to a PI, Move to the current Sprint, Move Time Writing items, a public holiday's hours and Save on Time Writing with hours only, the saved items are read back from Azure DevOps as before and put into the loaded data. Saves that create items, close several, change a parent or have a failed write are still followed by the full refresh (SPD-09, SPD-10; ATM-06, ATM-09).

LIM-409…LIM-415.

PR #93 by ponkritz.

## v15.33.1 — 2026-12-06

**Changed**
- **Code clean-up, no change in behaviour** — code, exports and style rules that nothing uses are removed (review findings DEF-72, UX-52, UX-99, SE-59), comments say what the code does now instead of its history, and helpers that existed in several byte-identical copies are kept once. No requirement, screen, file format or write path changes.

SOFTWARE-COMPONENTS.md lists the files as they are now; no new test case, DF, R or SM row.

PR #92 by ponkritz.

## v15.33.0 — 2026-12-06

**Changed**
- **Guided tour points at the exact buttons** — the tour now has fifteen steps, each outlining the one button or field it names: ↻ Refresh, Setup · n/4, your initial, then the month in the top bar, ＋ Add a new activity, the Planned (h) / Actual (h) columns and Save n activities on Time Writing, the type filter, Edit and Close <type> on My Tasks [Board], and ＋ Add block… on My dashboard — no longer a whole page or the whole top bar. Each text says what clicking the button does; the tour still only points and changes nothing (TOUR-04, TOUR-10, SR-47; UI-STANDARDS §4c).
- **Quick start names each button and where it is** — the top bar from left to right, then the buttons of Time Writing, My Tasks [Board] and My dashboard, with four close-ups that outline them; its clip outlines each button in turn (DOC-16).

DF-819; TC-TOUR-03, TC-TOUR-06, TC-DOC-06.

PR #91 by ponkritz.

## v15.32.0 — 2026-12-06

**Added**
- **Guided tour** — a short tour of the app for first-time users: on the very first open of the app in a browser or the desktop app, before setup, it starts by itself once, before Get started (which opens right after it while a setup step is open); **Take the tour** in the profile menu runs it again at any time. Nine steps, as in the Quick start — Home, the menu, the top bar, Background jobs, your profile and My settings, the reason line of a greyed-out button, Time Writing, My Tasks [Board] and My dashboard — each opening its page and highlighting the real element with a pop-up (Step n of 9, Back, Next / Finish, Skip tour; Escape skips). A step not available to your role or data is shown in the middle of the screen. Works with no data, the synthetic sample and real data, at phone width, with keyboard and screen reader. When it ends you are back on the page you started from. The tour writes nothing; it only remembers in local storage that it has been shown (UR-40, SR-47, TOUR-01…TOUR-09; LIM-408; UI-STANDARDS §4c).

PR #90 by ponkritz.

## v15.31.1 — 2026-12-06

**Changed**
- **User guide up to date with v15.29.0** — a new "What's new — v10.25.1 to v15.29.0" chapter, and the chapters brought in line with the app as it is now: Git storage in My settings → Servers and PATs, the Admin pages, Time Writing's Leave and holidays block, the Close pop-up, Team Capacity's status columns and filters, Capacity & time's settings, publishing report pages, Hours per User Story, Table (Query) pages and the PI Review Meeting slides. Every screenshot and clip is made again from this build with synthetic data; the screenshot script follows the renamed Admin pages (DOC-12, DOC-13, DOC-14).

TC-DOC-04.

PR #89 by ponkritz.

## v15.31.0 — 2026-12-06

**Added**
- **Quick start** — a short guide for first-time users on the Documentation page (second tab, after the User guide): connect and set up, find your way around, and the daily work, each with screenshots and a link to its user-guide chapter, and a silent clip of the first steps made from the synthetic sample; the user guide's Getting started shows the same clip (DOC-16, DOC-01).

TC-DOC-06.

PR #88 by ponkritz.

## v15.30.0 — 2026-12-06

**Added**
- **Schedule publish on report pages** — the publish pop-up of Team Capacity, Team overview, the KPI tracker, each stream's Release page, Snapshots and Backlog Health has a **Schedule** part (Off / Daily / Weekly at a time, Save schedule), kept on this computer with the ticked tabs and the People's figures choice. A due schedule publishes the next time the page is open here, once however many runs were missed, with the filters on screen then; the file says "(scheduled publish)". A failed run shows a warning on the page with **Remove schedule** (PUB-18, PUB-19, PUB-20; PUB-12, PUB-13, PUB-17 amended; LIM-401 retired, LIM-407).

DF-806…DF-811, R-42, SM-477; TC-PUB-10…TC-PUB-13.

PR #87 by ponkritz.

## v15.29.0 — 2026-12-06

**Changed**
- **Git storage is in My settings → Servers and PATs** — the data repository, your Git token and Load everything from Git are now with the Azure DevOps servers and PATs (all set on this computer only), no longer in Admin → Data & history; old links, the Get started step and Search settings open the new place (SET-55, SET-28).

TC-SET-41, TC-SET-13.

PR #86 by ponkritz.

## v15.28.0 — 2026-12-06

**Added**
- **Hours per User Story for a whole Epic** — Admin → Feature setup → Hours per User Story has **Hours per User Story · Epics**: switch an Epic on and all its open Features track hours per User Story, also new ones ("On (Epic)"); a Feature switched off on its own stays off. Closed, done and removed Features and Epics are not listed and never track (BKL-62, BKL-57; LIM-406).

**Fixed**
- **Assigned to no longer runs into State** on the Edit form of a User Story, Feature or Task: the person picker fits its column in every pop-up (UI-39; KB-249; TC-UI-35).

DF-805, SM-476; TC-BKL-51, TC-UI-35.

PR #84 by ponkritz.

## v15.27.1 — 2026-12-06

**Dependencies**
- Updated within the current ranges: electron 44.11.6 → 44.12.1, fake-indexeddb 6.2.8 → 6.2.9; transitive: axios 1.21.1 → 1.22.0, undici 7.30.2 → 7.30.5, postcss 8.5.33 → 8.5.34, source-map-js 1.2.4 → 1.3.0 (proxy-from-env no longer needed).
- Open, not fixable here: GHSA-c6wh-w8c3-cv3g (glob ≤ 14.0.5, moderate) through electron-builder → @electron/asar 3.4.1, which pins glob 7 (electron-builder 26.18.x pins asar 3.4.1; asar 4 is ESM-only). Build-time only, for the desktop packager.
- Test fix: TC-ACT-28 checks the contrast of the editable hour field; from the 6th of a month the plan of the month is locked (default plan lock day 5) and its disabled Planned field failed the check on every branch.

PR #85 by ponkritz.

## v15.27.0 — 2026-12-05

**Changed**
- **Team overview is published whole** — Publish interactive HTML… on Team overview now writes all its tabs into one file: the pop-up lists the tabs under **Tabs**, all ticked (untick one to leave it out); each table is named "Tab — Table", the file's filters say which tabs it holds, and the tab you have open is published as you see it (PUB-16, PUB-04, PUB-15; LIM-405).
- **A shorter publish pop-up** — the publish pop-up of a report page shows only the essentials: the counts, the filters, what is not in the file, People's figures and the file; the full notes stay in the file's header (PUB-17, PUB-08, PUB-12, PUB-13).

DF-804, SM-474, SM-475; TC-PUB-08, TC-PUB-09, TC-PUB-06.

PR #83 by ponkritz.

## v15.26.1 — 2026-12-05

**Fixed**
- **Publish now on a report page** (Team Capacity, Team overview, the KPI tracker, the Release pages, Snapshots, Backlog Health) no longer fails with "The file could not be chosen: … contains invalid characters." — the page's file target now has an id the browser's file picker and the desktop app accept (PUB-11, OND-73; KB-248, TC-PUB-07).

PR #82 by ponkritz.

## v15.26.0 — 2026-12-05

**Added**
- **Publish a report page as interactive HTML** — Team Capacity, Team overview, the KPI tracker, each stream's Release page, Snapshots and Backlog Health each have **Publish interactive HTML…** in their page actions: one offline file, in the same viewer as the On-Demand files, with the page's KPI tiles and its tables as shown (the rows after the page's and the table's filters, with their Total rows; Team overview's tables as their text is shown); charts are not redrawn (UR-39, SR-46, PUB-01, PUB-04…PUB-06, PUB-11, PUB-12, PUB-15; LIM-402).
- **Who publishes** — a new permission *Publish report pages as interactive HTML* (permissions 12), by default Tool Owner, Admin, Product Owner and Scrum Master, on the pages they can see; an older `access.json` gives it to those of the four roles it lists (PUB-02, PUB-03).
- **People's figures** — on pages with figures per team member the publisher chooses **Totals only** (default: only a table's Total row; Team overview's person rows left out) or **By team member, with names**, and **Hide figures from fewer than 3 people** (ticked by default) (PUB-07…PUB-10; LIM-403, LIM-404).
- Report pages are published now only — no schedule (PUB-13, LIM-401).

**Fixed**
- An `access.json` of permissions 2 or later no longer gives a right added in a later version to a role the file does not list (CON-103: a role missing from the file still has no rights).

Validation: TC-PUB-01…06 (TC-PUB-06 UAT, E2E `publish-report-page.e2e.mjs`); DFMEA DF-800…DF-803; security SM-473; known issues LIM-401…LIM-404.

PR #81 by ponkritz.

## v15.25.0 — 2026-12-04

**Team Capacity**
- **One "not completed" bucket for plan and actuals.** A member whose own planned work is below 50 % of their available hours — no planned work included — has the Plan status **Planning not completed** (highlighted row); *Planning not updated* is no longer a separate status. The Actual status below 50 % of the planned work in its window is now **Actuals not completed**. The tile is **Not completed (people)**, counting both: Planning and Actuals. The shares stay in Utilization bands; saved settings are kept (CAP-85, changes CAP-72, CAP-82, CAP-83, CAP-84).

PR #80 by ponkritz.

## v15.24.1 — 2026-12-04

**Time Writing**
- Each public holiday is shown **once**: as its row of the **Leave and holidays** block. The separate card "Holidays already added for you" is gone; the block's heading row now gives your region, the total holiday hours and "do not add them as leave", with the ⚙ to Holidays and common activities (ACT-38, changes CAP-73 and SET-48).

PR #79 by ponkritz.

## v15.24.0 — 2026-12-04

**Time Writing**
- Every holiday of your month and region is now a row of the **Leave and holidays** block, also when its Task is assigned to someone else or to nobody, with **Edit hours…** on the row (the same pop-up and rights as under Holidays). These rows are shown only: never saved, closed or counted as your work (ACT-37, extends ACT-31 and CAP-76).

PR #77 by ponkritz.

## v15.23.2 — 2026-12-04

**Tables and filters**
- An open filter list (such as **Status** on Team Capacity), person list or view actions menu is no longer cut off at the bottom of its panel when the table is short or empty; it shows whole, over what follows (UI-38).

PR #78 by ponkritz.

## v15.23.1 — 2026-12-04

**Time Writing**
- The **Leave and holidays** block of Your activities has one outline on all four sides — the right side was missing — with rounded corners, instead of a thick left edge and lines above and below (ACT-35, changes ACT-33).
- The Leave and holidays block is **teal instead of purple**, so it contrasts with the work rows and with every band and status colour; in the **dark theme** it is lighter than the page. All its text stays at 4.5:1 or more in both themes; Tool Validations' purple is unchanged (ACT-36).

PR #76 by ponkritz.

## v15.23.0 — 2026-12-04

**Team Capacity**
- Two status columns instead of one Status (CAP-84): **Plan status** — No capacity, Planning not updated, **Planning not completed** (planned work above 0 h but below a share of the available hours, 50 % by default), or Overloaded / Balanced / Capacity by the plan utilization — and **Actual status** — No capacity, Actuals not updated (in its window, CAP-82), or Overloaded / Balanced / Capacity by the actual utilization (actual work ÷ available hours).
- New setting **Planning not completed below (% of available)** in the Utilization bands (Admin → Capacity & time, or the ⚙ on the Actual work tile); a whole number 1–100, 50 by default and for settings saved before.
- One **Status** filter with Plan and Actual options; Group by offers Plan status and Actual status (a saved grouping by Status groups by the Plan status); Export and the page's Insights carry both (CAP-80, CAP-81, CAP-82, PGB-39).

PR #75 by ponkritz.

## v15.22.1 — 2026-12-04

**Dependencies**
- Build-time packages updated within their ranges: @vitejs/plugin-react 6.3.0 → 6.3.1, concurrently 10.0.7 → 10.1.0. `pnpm audit`: no known vulnerabilities before or after.
- The SWBOM is regenerated. vite stays at 8.3.8 (8.4.x breaks `vite preview` when several start at once), oxlint stays at 1.95.0 (1.96.0 adds React rules with new warnings), playwright stays at 1.56.1 (matches the installed browser).

PR #74 by ponkritz.

## v15.22.0 — 2026-12-03

**Changed**
- **Team Capacity: Group by on the filters' line** — on **Team workload** the filters are the table's own toolbar and **Group by** (then by, Expand all / Collapse all) follows **Reset filters** on the same line, wrapping on narrow screens, instead of a row of its own; choices, subtotals, saved views and Export are unchanged. Built once into the shared table for any table with Group by only and its own filter bar; the On-Demand tables and the member's Time Writing table (no filter bar) keep their Group by row (UI-37, CAP-66, CAP-80).
- **Team Capacity groups by Role, then Region by default** — Team workload opens grouped by Role and within it by Region, each group with its subtotals and open; a grouping you or a view for everyone chose, also **No grouping**, is kept and wins; Reset layout goes back to Role / Region (CAP-80, UI-37).
- **Team Capacity: no Product owner filter** — the filter is removed (it narrowed the planned and actual work to the streams of the chosen Product Owners' Epics, never the capacity); use the Stream filter. The Product Owner filter of PI Review, Release Details and Team overview is unchanged (CAP-66, CAP-72, PIR-69).

DF-783; TC-UI-33, TC-CAP-37, TC-CAP-50, TC-CAP-51; UI-STANDARDS §5, §7, §12 (product owner, 3 Dec 2026).

PR #73 by ponkritz.

## v15.21.2 — 2026-12-03

**Changed**
- **Time Writing: Your activities on the top row** — the title **Your activities for <month>**, **＋ Add a new activity**, **Close Features**, **Close Tasks** and the save button now share the page's top row with the page ⚙ (last at the right) instead of leaving that row empty; the row is part of the sticky header, with the cards right below it, however far you scroll. The intro sentence and the table stay in the card; every button, check box and Save work as before. On narrow screens the row wraps and scrolls with the page (ACT-34, ACT-22, ACT-20).
- **Time Writing: leave and holidays in their own colour, not the dark theme** — the divider, now **Leave and holidays**, and the rows below it are drawn as one group in a purple tint with a purple edge down the left, in both the light and the dark theme, instead of the opposite theme; your work rows look as before (ACT-33, product owner, 3 Dec 2026).
- **Time Writing: training stays with your work rows** — only leave and public holidays sit below the divider; your training Tasks of the month and the Training rows to add (unticked, with their Training pill) are listed and sorted with the work rows above it. The fold is now **▸ Leave to add (n)**. Export lists the work and training rows first, then leave and holidays. Hours, Save and capacity are unchanged (ACT-33, product owner, 3 Dec 2026).

ACT-33, ATM-24, ACT-31; DF-795, DF-787; TC-ACT-29, TC-ACT-28, TC-ACT-26.

PR #72 by ponkritz.

## v15.21.1 — 2026-12-03

**Changed**
- **Fetch results in Background jobs** — the result of **⟳ Time Writing** ("Time Writing fetched from Azure DevOps and saved."), of **↻ Refresh** / **Fetch all** ("n of m connections fetched and saved."), of the single-backlog Refresh and of **Save preview** / **Discard** is an entry of the top-bar Background jobs, named after what was fetched, no longer a notice above every page; a failed fetch is an entry that needs a look. Warnings about the data shown stay above the page. Nothing that is fetched or saved changed (FET-25, FET-22; KB-245, LIM-399).
- **UI standard §1** — a page's own controls row (source, period or filter bar) shares the row of the page actions (`Page` `bar`), ⚙ last; approved by the product owner on 3 Dec 2026 (UI-33).

TC-FET-12, TC-FET-10, TC-FET-02.

PR #71 by ponkritz.

## v15.21.0 — 2026-12-03

**Added**
- **Tabs on an existing page** — a page's ⋯ → ＋ Add tab… adds a tab with its own name and page type (a table, a Table (Query) or an On-Demand Dashboard, kept as a hidden page with the page's co-owners); ⋯ → Tabs… renames, reorders and removes tabs. The tabs are saved in the page's file in Git; files without them load as before, and tabs an older app version dropped are named with Put the tabs back (PGB-33…PGB-35, PGB-37, PGB-38; LIM-398).
- **＋ Add insights** — on a page's ⋯, choose the page the insights go to, then build the block in the dashboard block editor: a dashboard gets the block, a table page gets it in its Insights tab (PGB-36).
- **Charts on Team Capacity** — the Tool Owner and the roles allowed to build dashboards add KPI tiles and charts over the Team workload rows (with its filters) and arrange them on the page — moved and sized for everyone, saved in `dashboards/builtin-teamcapacity.json` (PGB-39).

**Fixed**
- **The Add page pop-up stuck on "Saving to Git…"** — a start file the app cannot read is named before anything is saved, every way out of the save clears the busy state, and Close leaves a save that goes on in Background jobs (KB-244; PGB-32). Every GitHub request without an answer is given up after 2 minutes and said in plain words (GIT-46).

DF-788…DF-793, SM-470…SM-472; TC-PGB-24…TC-PGB-30, TC-GIT-45.

PR #70 by ponkritz.

## v15.20.0 — 2026-12-03

**Added**
- **Group by on Team Capacity** (3 Dec 2026: "Add Group by Option in Team Capacity") — Team workload groups by Role, Region or Status (no grouping by default; part of the table's view, also for everyone): each group row shows its member count and, under the columns, the subtotals of its members — the hours summed, the Plan and Actual utilization worked out from the sums in the band colours — so the groups add up to the Total / team row. A member's Time Writing table groups by Type, Epic ID or Feature ID with the hours of each group. The page's filter bar stays the one filter (no Filter by column on these tables); Export is unchanged (CAP-80). **Every table**: a grouped table can show group subtotals under their columns, and offer Group by without Filter by column (UI-35).
- **Actuals not updated on Team Capacity** (3 Dec 2026: "If the actuals is below 50% of plan then it qualifies for Actuals not updated. And make this 50% Configurable..") — from the last 7 days of the month until the actuals closure of Month locks, a member whose actual work is below the share of their planned work for the month gets the Status **Actuals not updated** (amber pill; after No capacity and Planning not updated, before Overloaded / Balanced / Capacity; never without planned work or outside that window). The share is the new **Actuals not updated below (% of plan)** of the Utilization bands — a whole number 1–100, 50 by default and for settings saved before — changed in Admin → Capacity & time, the page ⚙ or the new ⚙ on the Actual work tile (CAP-82; LIM-396).
- **Actual hours highlighted** — each member's Actual work, Actual utilization and Actual free cells are amber when Actuals not updated, red or green by their actual band otherwise; the **Actual work (h)** tile is tinted the same way for the team (blue with capacity); the last tile **Not updated (people)** shows **Planning** and **Actuals** side by side in the space of one tile (CAP-83). **Every page**: a KPI tile can carry a band tint, two counts can share one tile, and a table column can highlight its cells (UI-36; UI-STANDARDS §5, §9).

**Changed**
- **Team Capacity Status on the Utilization bands** (product owner, 3 Dec 2026) — Overloaded, Balanced and Capacity follow *Overloaded above* and *Has capacity below* of Admin → Capacity & time, as the colour of the utilization does, so they never disagree; with the default bands nothing changes (CAP-81).
- **UI standard** (product owner, 3 Dec 2026): a table's filters are its table toolbar; KPI tiles per row (seven or eight in two even rows of four); every utilization in the shared colours of the Utilization bands (UI-STANDARDS §7, §9, §11; pages still to convert in LIM-395).

DF-783, DF-794; TC-CAP-51, TC-CAP-52, TC-CAP-53, TC-UI-31, TC-UI-32.

PR #69 by ponkritz.

## v15.19.0 — 2026-12-03

**Fixed**
- **A regional holiday is not leave** — a holiday (or common-activity) Feature under the Team Holidays and Training Epic is never a person's leave Feature, even when its story or Task is assigned to them: Time Writing no longer offers PTO, Training, Sick Leave and Unplanned Leave under it, and a Feature mapped as holidays is never suggested as a missing month Task. The holiday's Task in Your activities reads **Public holiday**, its hours are changed only under Holidays (Edit hours…), and it is taken off the capacity once, as the region's holiday. The Leave and training rows are now rows of the Your activities table, so their hours sit under Planned (h) and Actual (h) (ACT-31, ACT-30, ATM-24, ATM-27; KB-242).

**Changed**
- **A User Story or Task under your own Feature of Team Holidays and Training** — Add a new activity → User Story and Task offer the Team Holidays and Training Epic and your own Feature under it (never a holiday Feature or someone else's); the form says to name the type in the title. Time Writing task and Feature keep leaving the Epic out (ACT-32, ACT-04).
- **Leave, training and holidays as a section of their own** — in Your activities a divider "Leave, training and holidays" follows the work rows; every leave, training and public holiday row of the month (and the rows to add) sits below it whatever the sort, drawn in the opposite theme — dark rows on a light page, light rows on a dark page — with the app's own colour tokens. Export follows the same split: the work rows first, then the absence rows (ACT-33).

DF-784, DF-785, DF-787; TC-ACT-26, TC-ACT-27, TC-ACT-28.

PR #66 by ponkritz.

## v15.18.1 — 2026-12-03

**Fixed**
- **Release pages without the empty space at the top** — on DP, CP, IOCC, Content, Tool Validations, S&S IT, ECP and custom streams, Show: Selected month / All months, the Product Owner filter (its label now beside the field), ↻, ⋯ and ⚙ Settings for {page} sit on one row, with the warnings about the data under it and the tiles straight after; no row holding only ⚙ any more. In the Releases panel the State / Type / People strip lines up with the title and the table toolbar (QV-73, QV-70, KB-243).
- **Pulse Check, Team overview and My Tasks [Board]** — their period and streams bar, filter row or "Work assigned to" shares the row of the page ⚙ instead of a second row under it (UI-33, KB-243).

TC-QV-55, TC-UI-29.

PR #68 by ponkritz.

## v15.18.0 — 2026-12-03

**Changed**
- **Publish interactive HTML: you decide how the Time Writing hours are published** — on a dashboard over the hours, the publish pop-up and a schedule's setup offer **Time Writing hours: Totals only, without names** (default) or **By team member, with names** (never pre-selected, with a warning in the pop-up and a "Named team members' hours" banner in the file), **Hide figures from fewer than 3 people** (ticked by default) and, while the synthetic sample is loaded, **Publish the sample hours, marked as sample data** (a "Sample data" banner). The rules of OND-143 are the defaults. The choices are remembered per dashboard on this computer; a scheduled publish uses those saved with its schedule, else the safe defaults; the file's header states the choices used (OND-144, OND-143).

SM-141, SM-464, R-41, DF-786, LIM-60; TC-OND-145.

PR #67 by ponkritz.

## v15.17.1 — 2026-12-03

**Fixed**
- **Team Capacity back on the UI standard** (product owner, 3 Dec 2026) — the page no longer runs past the window: the Team workload filters line up with the panel title and wrap onto a second line when they do not fit, Reset filters stands beside them at their height, and Columns, Wrap text, the density pick list and Export stay fully visible; the eight tiles stand in two even rows of four; the utilizations (the Planned work and Actual work tiles and the Plan / Actual utilization columns) are coloured by the Utilization bands as on Team overview (↑ red, green, ↓ blue) and every Status is a coloured pill (CAP-66, KB-241).
- **Every table**: the density pick list (Comfortable / Compact) is as tall as the Columns and Export buttons beside it; a filter bar or a notice placed straight in a table panel lines up with its title (Version history too). **Team overview**: the Planned utilization tile shows a balanced value in green and a spare one in blue, as its Utilization card already did (KB-241).

TC-CAP-50.

PR #64 by ponkritz.

## v15.17.0 — 2026-12-03

**Changed**
- **Person leaves out the people not part of the team** — the top bar's **Person** (Time Writing, My Tasks [Board], Sprint check, Team / Individual) and **My PI Review's Person** no longer list a person marked **Not part of the team** in People & access; people who left or are not in Azure DevOps stay, and **Me** is always offered. A person already chosen stays shown until another is picked (NAV-57).

DF-782; TC-NAV-57.

PR #65 by ponkritz.

## v15.16.0 — 2026-12-03

**Changed**
- **Time Writing hours in a published dashboard, as totals without names** — Publish interactive HTML… of an On-Demand Dashboard now publishes its blocks over the Time Writing hours **only as totals by stream, Feature and month**: the file holds the summed hours those blocks show, never a person's rows, and no team member, region or role. A block by team member, region or role (or filtered by them, or an Average), one whose settings name a team member, and every hours block when the publisher ticked a team member, region or role in the filter row are left out; the pop-up and the file's header say which and why, and that the hours are published as totals without names. Blocks over a Tool Validations list are now named as such in the notes (product owner, 3 Dec 2026, option 2; OND-143, OND-92, DSH-16).
- **Small groups hidden** — a figure of the Time Writing hours that comes from **fewer than 3 people** (a name and its work e-mail count once) is published as **"fewer than 3 people"** and its hours are not in the file; every total that includes one — a row, column or grand total, a sub-total, a KPI tile, a share — reads the same, so it cannot be worked out by subtraction, and charts leave it out instead of drawing 0 (product owner, 3 Dec 2026: "Hide under 3 people"; OND-143).
- **Sample hours refused** — while the synthetic sample is loaded, blocks over the Time Writing hours are not published; the pop-up and the file say so (product owner, 3 Dec 2026: "Refuse sample hours"; OND-143).

DF-781, SM-141, SM-464, R-41, LIM-60; TC-OND-144.

PR #63 by ponkritz.

## v15.15.0 — 2026-12-03

**Changed**
- **Historical hours on Team Capacity** (product owner, 3 Dec 2026: "Add Historical Data into Team Capacity") — Team Capacity counts the imported Historical hours by the rule of the report pages: a month before the cut-off shows the imported planned and actual hours, leave and holidays (Azure DevOps Time Writing Tasks of that month left out), a month from the cut-off on Azure DevOps only — never both. The people of the history are listed for those months (also someone who has left, with the profile from People); imported Expected hours count as planned work, so the person is not flagged Planning not updated; a member's imported rows read "(Historical hours)" without a link; the intro and ⓘ name the source (CAP-79, HIS-05).

DF-780; TC-CAP-49.

PR #62 by ponkritz.

## v15.14.0 — 2026-12-03

**Removed**
- **The Testing menu, Planning Overview and Capacity vs Actual** — at the product owner's request (3 Dec 2026: "Delete the menu Testing and both the pages under it.") the **Testing** heading, shown to the Admin role only, and its two trial pages are gone: not in the menu, on Home, in the search, in Customize menu or among the pages with a ⚙. A pin, a hidden-page entry or a page count kept for them from an earlier version is left out without an error. Nothing is deleted from the Git data repository and no shared setting changes: Utilization bands, Standard deductions, Funded hours per day and Holidays and common activities stay as they are for the pages that still use them (NAV-56; ACT-01, OVW-01…OVW-08, CVA-01…CVA-06, UC-29, UC-30, UR-26, UR-27, SR-30 and SR-31 retired; SET-50, SET-52, FET-23, CAP-68, CAP-74, UC-28, UR-25 and SR-29 changed). The built-in menu group Testing is removed as well: an older shared menu layout that still names it is read without an error, its group entry is dropped and a page placed in it is listed under On-Demand (PGB-02, PGB-04 changed). Test case TC-NAV-56; TC-OVW-01…03 and TC-CVA-01…03 retired; DFMEA DF-779 (DF-55, DF-56 retired; DF-54, DF-62, DF-138 changed); security SM-463 (SM-34, SM-35 retired; SM-33 changed).

PR #61 by ponkritz.

## v15.13.0 — 2026-12-03

**Changed**
- **Training on My Tasks [Board]** (product owner, 3 Dec 2026: "Training is not showing up in My Tasks Board - the whole Feature is not showing up") — your training under the Team Holidays and Training Epic is now listed like your other work: your training User Stories, your Tasks and Bugs under them, and your own Feature there while it holds pending training of yours; opened with ▸, that Feature shows its training stories only. On the board that Feature offers no Close Feature, Complete children or ＋ Time Writing Task, and a training User Story under it closes alone, so your leave is never closed or written to from the board. PTO, Sick Leave and Unplanned Leave stay off the board (ATM-34; ATM-04 reworded).
- **Unchanged**: leave and training are still not counted in "tasks missing", not moved by Sprint check and not judged by its State checks; My dashboard's My open work still leaves out all work under that Epic (MYD-03), so its counts can be lower than the board's.

PR #59 by ponkritz.

## v15.12.0 — 2026-12-03

**Changed**
- **The settings icons are orange** — every ⚙ that opens settings (the item ⚙ "Change <setting>", the page ⚙ "Settings for <page>" and the ⚙ PI Review Setup) is now drawn in orange instead of the accent colour, so it is easier to find: its own tokens `--settings-icon`, `--settings-icon-hover` and `--settings-icon-soft` for the light and the dark theme, different from the accent colour and from the amber of warnings; contrast 4.30:1 light and 7.69:1 dark on a tile or panel (at least 3:1 required). Nothing else changes: the same buttons, the same pop-ups, a disabled ⚙ stays muted, no ⚙ in print (SET-54).

UI-STANDARDS §6 and §11 (approved by the product owner, 3 Dec 2026). DF-775; TC-SET-40.

PR #58 by ponkritz.

## v15.11.1 — 2026-12-03

**Fixed**
- **Time Writing: a leave or training row says what it is** — under the Team Holidays and Training Epic every row of a person shows the same Feature title, and the pill said only "Leave" or "Training", so a PTO row and a Sick Leave row looked the same. The pill now names the type — **PTO**, **Sick Leave**, **Unplanned Leave** or **Training** — read from the row's User Story title, else from the month Task's title, in Your activities and in the Leave and training suggestions; "Leave" only when neither title says which. A User Story with a title of its own (a named training, for example) shows that title in the small line under the row. Display only: no Azure DevOps item, hours figure or export changes (ACT-30).

TC-ACT-25.

PR #57 by ponkritz.

## v15.11.0 — 2026-12-03

**Changed**
- **Settings right where they count** — a tile, panel or figure that depends on a shared setting has a small ⚙ next to its name that opens **only that one setting** in a pop-up (e.g. Time Writing's and Team Capacity's Standard deductions, the Month locks from Time Writing's "last day" tile, each Team overview insight's own thresholds), shown only to people whose role may change it; in **View as** the ⚙ follows the viewed rights and every editor in its pop-up is read only — nothing is saved (SET-46, SET-48…SET-51, SET-53). The item ⚙ is not printed and is never part of an export, a snapshot or the Monthly pack.
- **Settings for <page> lists the page's settings** — the ⚙ at the top right of Time Writing, My Tasks [Board], My dashboard, Team overview, Team Capacity, Planning Overview, Capacity vs Actual, Pulse Check and each Release Details page lists the individual settings used on that page, each one click away, instead of whole Admin sections as tabs (SET-52; SET-32…SET-36 retired).
- **One editor per setting** — the Capacity and absence form is split into Standard deductions, Funded hours per day, Team Holidays and Training Epic, Utilization bands and NPRA maximum, each edited and saved on its own (**Edit…** per row in Admin → Capacity & time → Capacity), the same in Admin and in the pop-ups; a save writes only that setting, with one Changes entry that states the value as stored (not rounded), and a typed value that cannot be saved is refused with the reason instead of being replaced by a built-in value (SET-47). Only capacity values read from the browser store, Git or a backup are still replaced by their defaults (SET-03 reworded, OI-05).
- **Settings icons in the accent colour** — every ⚙ that opens settings (the ⚙ next to a tile or title, the ⚙ at the top right of a page, ⚙ PI Review Setup) is drawn in the app's accent colour, in the light and the dark theme, so it stands out from the other buttons (SET-54).
- **UI standard** — UI-STANDARDS §6 gains "Setting of an item" and "Colour of the settings icons"; "Settings of a page" is a list instead of tabs (§9, §11 and the UI skills follow).

DF-515…DF-518, DF-771…DF-776; SM-310, SM-461, SM-462; TC-SET-31…TC-SET-40 (TC-SET-17…TC-SET-20 retired); LIM-394, LIM-205, LIM-206, OI-05, OI-22.

PR #56 by ponkritz.

## v15.10.0 — 2026-12-03

**Added**
- **Time Writing items in the current PI + Sprint** — a new Time Writing story and month Time Writing Task (every page: New Feature and Complete children, bulk Create Features, Time Writing, ＋ Time Writing Task) are created in the PI + Sprint current on the day they are created, as operational details, and are not moved later; the Edit form still keeps their iteration. Without a current Sprint (iterations unreadable, no Sprint around today) they go to the project root as before and the result says so (BKL-60; BKL-28, BKL-14 and BKL-56 changed).
- **Move Time Writing items to the current Sprint** — Sprint check shows how many of your open Time Writing stories and month Tasks of this month and later are still at the project root and moves them once to the current PI + Sprint, after a pop-up naming the items and the Sprint, as a background job (Iteration Path only; needs the right to move items to another Sprint) (BKL-61).

**Changed**
- **Time Writing items are listed, not counted** — Time Writing stories and month Tasks never count as work: not in Sprint check's Move to current PI + Sprint, no State check rule triggered or satisfied by one (an Active Feature whose only Active story is its Time Writing story is flagged), and not in Backlog Health's tile numbers, tab counts or "n of m" counts. They stay traceable: listed in In older Sprints and Unassigned after the other rows and below a State check, marked "Time Writing · not counted" (in the CSV the Work Item Type says so); the tile hints add "+ k Time Writing, not counted". Work User Stories that hold a month Task count as work (ATM-33, CON-152).

DF-765, DF-766, SM-458; TC-BKL-49, TC-BKL-50, TC-ATM-26, TC-CON-112.

PR #54 by ponkritz.

## v15.9.0 — 2026-12-03

**Added**
- **Version history** — the Documentation page has a **Version history** tab, right before Release notes: every version of the app as a table with **Date**, **Version**, **Kind** (Added, Changed, Fixed …), **Changes** and **PR**, one row per release, newest first, with a Kind filter, search, Reset filters and Export (DOC-15).

DF-767; TC-DOC-05.

PR #53 by ponkritz.

## v15.8.0 — 2026-12-03

**Changed**
- **Release counts and Signed by me removed from My dashboard** — for everyone (product owner, 2 Dec 2026): My dashboard's built-in sections are now My hours, My open work and My streams and releases. A saved layout or a shared default that still lists the two sections opens without them, keeps the order of the rest and shows no warning. The release counts stay on the CP / DP / IOCC pages, in Pulse Check, in the Monthly pack and under Admin → Streams → Release counts (MYD-31; MYD-13 retired; QV-58, MYD-14 changed).

**Removed**
- The Signed by me panel and its signature counting (`SignedByMe`, `mySignatures`, `my-signatures.test`) and the My dashboard Release counts panel (`ReleaseCountsPanel`); the Admin entry of release counts is kept (MYD-31).

DF-768 (DF-106 retired); TC-MYD-16 (TC-MYD-06 retired), TC-MYD-01, TC-MYD-04, TC-MYD-07, TC-QV-39.

PR #55 by ponkritz.

## v15.7.0 — 2026-12-03

**Changed**
- **v3 is the default calculation** — without a default chosen in Admin → Capacity & time → Calculation profiles, capacity is now worked out with **v3 — Current with standard deductions**: the monthly standard deductions (Travel, Breaks, Meetings) come off every capacity figure — Time Writing's Capacity tile, the dashboards, Team Capacity, the Monthly pack and the PI deck. A v2 default saved before this release reads as v3, so everyone gets the deductions (184 h − 40 h holidays − 10 h deductions = 134 h); a profile an Admin makes the default with **Make default** from now on is kept (CAP-77, CAP-78, CAP-75; KB-240).

DF-763; TC-CAP-47, TC-CAP-48.

PR #52 by ponkritz.

## v15.6.0 — 2026-12-02

**Added**
- **Change a holiday's hours on Time Writing** — each holiday listed under "Holidays already added for you" has **Edit hours…**: a pop-up changes its hours (for example a half day) for everyone in its scope. A holiday of your own region needs no further right; one for everyone or another region needs "Holidays and common activities". The hours follow the month's locks — Original Estimate and Completed Work while planning is open, only Completed Work after the planning lock, nothing after the actuals lock — and are written to the holiday's month Task in Azure DevOps (CAP-76, CAP-73).

DF-764, SM-457; TC-CAP-46.

PR #51 by ponkritz.

## v15.5.0 — 2026-12-02

**Added**
- **Calculation v3 with standard deductions** — a new built-in calculation profile, **v3 — Current with standard deductions**: the Travel, Breaks and Meetings hours per person per month come off every capacity figure (Time Writing, My dashboard, Team overview, Pulse Check, Planning overview, Monthly pack, PI Review Meeting, Team Capacity), pro-rated for a person employed part of the month; Time Writing's Capacity hint names them; any profile can tick **Standard deductions** and a typed formula can read [Standard deductions] (CAP-74, CAP-67, KB-239).

**Changed**
- **Calculation versions** — the built-in profiles are now named **v1 — Old Calculation**, **v2 — Current** (formerly "Current (v4)", still the default) and **v3**; Team Capacity follows the default profile, so with v2 it no longer takes the standard deductions off until v3 is made the default (CAP-75).

DF-763; TC-CAP-44, TC-CAP-45.

PR #49 by ponkritz.

## v15.4.0 — 2026-12-02

**Changed**
- **PI Review setup is an Admin page of its own** — right after PO & Team mapping, with one tab each, shown one at a time: **Review start** (PI Review starts from), **Review form**, **Meeting presentation**, **Groups** (moved from PO & Team mapping) and **PowerPoint template**. Each tab keeps its right ("PI Review: set up the review form"), its panel, its pop-up and its save to Git. **Feature & PI setup** is now **Feature setup** (Setup per Epic, Lists, User Story templates) and **PO & Team mapping** keeps Product Owners and Team members. Old links, Search settings, the ⚙ PI Review Setup of My PI Review and PI Review (the tab Review form) and a page remembered on the old PI Review form or Groups open the new tab (SET-42, SET-26, SET-27, SET-28, SET-39).
- **Three levels of Admin navigation** — an Admin section can now have sub-sections shown as a second row of tabs, each with its own rights and remembered per section; no section uses them yet, and the Meeting presentation stays one tab (SET-43; LIM-391).

DF-762, SM-456; TC-SET-27, TC-SET-28.

PR #50 by ponkritz.

## v15.3.0 — 2026-12-02

**Added**
- **Hours in the Close pop-up** — under each Time Writing Task being closed, its Original Estimate and Completed Work can be changed and are saved just before it closes; a locked month's hours are read only, with the reason; a Task whose hours could not be saved stays open (BKL-58).
- **The hours confirmation stands out** — "I have updated my Time Writing hours" is a highlighted box until ticked, and the reason Close is disabled is shown next to it (BKL-59).
- **Holidays already added for you** — Time Writing lists the public holidays already counted for the person in the month (everyone's and their region's), with hours, and says not to add them as leave; a warning when the region is not set (CAP-73).

DF-760, DF-761, SM-455; TC-BKL-47, TC-BKL-48, TC-CAP-43.

PR #48 by ponkritz.

## v15.2.0 — 2026-12-02

- **Hours per User Story** (BKL-55…BKL-57; TC-BKL-44…TC-BKL-46; DF-759; SM-454). A Feature can be switched to track hours per User Story — in the New Feature form ("Track hours per User Story") or later in Admin → Feature & PI setup → Hours per User Story (Tool Owner, Admin and Scrum Master by default, the right "Edit the shared Feature setup"); kept in Git as story-hours.json. On such a Feature, ＋ Time Writing Task on a User Story row puts the person's month Task "{Month} | {Story}" under that story, reused, never a second one; Feature totals, capacity and utilization are unchanged.

PR #47 by ponkritz.

## v15.1.0 — 2026-12-02

- **PI Review Meeting: Learnings and Struggles per person** (PIR-199; TC-PIR-274). The meeting (HTML deck and .pptx) has a new slide kind after the Struggles: one slide per Assigned To with their Learnings and Struggles side by side; the same point written for several Features is shown once with all their Feature IDs; at most two slides per person, the rest counted in a last point. The existing Learnings and Struggles slides are unchanged and can be hidden in the meeting presentation setup.

PR #46 by ponkritz.

## v15.0.1 — 2026-12-02

**Dependencies**
- Security fixes in build-time packages (`pnpm audit` before: 13 — 1 critical, 10 high, 2 moderate; after: none), by overrides in pnpm-workspace.yaml: cross-spawn → 7.1.2 (GHSA-ghv9-86vm-4v8m, critical; via cross-env), tar → 8.0.4 (GHSA-25mm-r35j-6hgm, GHSA-mhqm-9wj8-w7r4, GHSA-jmj2-9c5q-vw73, GHSA-hqgx-p3r3-2cfg, GHSA-gvrf-jx37-rjv5, GHSA-6wwr-g865-f46r, GHSA-4pf9-5fpx-xmr6, GHSA-3wwj-8j6r-q339, GHSA-98v3-7xjr-fg83; via electron-builder's node-gyp), minimatch → 11.0.10 (GHSA-cf2h-pxjq-68xw, GHSA-c859-jr93-m5j4, GHSA-hqmv-qgp3-jx75; via electron-builder).
- The SWBOM is regenerated. oxlint stays at 1.95.0: 1.96.0 adds React rules that report 12 new warnings in the app, to be handled on their own.
- vite stays at 8.3.8 (8.4.0 breaks `vite preview` when several start at once).

PR #45 by ponkritz.

## v15.0.0 — 2026-12-01

**Changed**
- **The shared planning data is one file per part** — Git storage keeps the planning data as seven JSON files in the folder `setup/` next to the configured data file: `people.json`, `capacity.json`, `baseline-rules.json`, `release-scopes.json`, `setup-links.json`, `table-defaults.json` and `release-sources.json`, each with a small header (`"schema": 1, "part": …`) and sorted, indented JSON, so a Git diff shows exactly what changed. The same data, normalisers and rules as before (GIT-41, GIT-03, GIT-14).
- **Moved once by the first Save to Git** — the first save after the update writes all seven files in one commit (refused as a conflict when someone else moved first or the single file changed meanwhile) and says so in Background jobs; later saves commit only the files that changed, so a People change saves only `setup/people.json` and two people saving different parts no longer conflict. The app reads the part files once one exists (a missing one loads as empty and is named in the Git storage notice) and the single file only before the move (GIT-42…GIT-44). No token or PAT ever lands in a part file (GIT-45).
- **What older apps see** — `planning-data.json` is never written again and stays in the repository unchanged: desktop and web apps older than this version still open and read it, but see the planning data as it was at the move, and a save from them writes only that old file, which this version no longer reads. Update every computer (Force Update, the desktop updater); a later release removes `planning-data.json` (LIM-380, OI-23). The desktop app reads no Git file itself, and the JSON backup, snapshots and exports are unchanged.

DF-757, DF-758, SM-453; TC-GIT-39…TC-GIT-44 (TC-GIT-42 UAT); LIM-380, OI-23.

PR #44 by ponkritz.

## v14.34.0 — 2026-12-01

**Added**
- **Team Capacity lists everyone in the team** — the members of the Time Writing connection's team are listed beside the people with Tasks in the month and those added in People, also someone with no Time Writing yet (full month of capacity); people marked Not part of the team, in a role not counted or not employed in the month stay out, and two spellings of one person (team list and Assigned To) are one row (CAP-71).
- **Planning not updated** — a person with available hours in the month but no planned work of their own (whatever the Stream and Product owner filters) is highlighted: Status "Planning not updated" in a warning pill, a tinted row, a tile counting them and a Status filter; a month of leave is not flagged (CAP-72).

DF-755; TC-CAP-42, TC-CAP-37.

PR #43 by ponkritz.

## v14.33.3 — 2026-12-01

**Fixed**
- Team Capacity counts a new joiner from their own Time tracking started when the team list keeps the person under another spelling without a date ("Surname , First") and People hold the date under "Surname, First" (or the same work e-mail): the dates are taken from that other entry, region and role stay, and the person is one row (CAP-68, KB-238).

PR #42 by ponkritz.

## v14.33.2 — 2026-12-01

**Fixed**
- Team Capacity and every capacity figure find a person's Time tracking started when Azure DevOps gives the name with a space before the comma ("Surname , First") and People saved it as "Surname, First": a new joiner is no longer counted from the default start date before they joined (CAP-68, KB-237). The same holds for any two spellings that Azure DevOps gives the same work e-mail (the team list and the Assigned To of the hours).

PR #41 by ponkritz.

## v14.33.1 — 2026-12-01

**Fixed**
- **Joiners counted from the default because their dates are saved under another name** — Team Capacity shows **Counted from** for each member (their own Time tracking started, the name it is saved under, or "(default)"; in the export and the member detail too), warns about dates saved in People under a name no Azure DevOps name finds, and **Same person as…** (also in the drawer of a person "Not in Azure DevOps" in Admin → People) moves that profile to the person's Azure DevOps name with one History entry, keeping the person's own fields; only with *Edit people*. Names are still never matched by guessing (CAP-69, CAP-70; KB-236).

DF-754, SM-452; TC-CAP-37, TC-CAP-39.

PR #40 by ponkritz.

**Changed**
- **Time Writing: one percentage, of the capacity** — the Actual hours tile no longer adds "· n% of plan" next to its share of the capacity; its hint reads "Completed Work without leave and holidays · % of capacity", like Planned hours (ACT-11).

TC-ACT-06, TC-CAP-35.

PR #40 by ponkritz.

## v14.33.0 — 2026-12-01

**Fixed**
- **Browser tests on any runner** — the E2E pages open in the en-US locale, so date assertions read the same on every computer, and fixture files are found on Windows too; the page builder's co-owner scenario closes the co-owner list before Cancel (CI-12; TC-PGB-16).

PR #39 by ponkritz.

**Fixed**
- **New joiners counted before their Time tracking started** — a person's profile (Time tracking started, Left on, region, role) is now found also when it is saved with other letter case or spaces, or under another name with the person's Azure DevOps e-mail; two matching profiles use the defaults. A joiner from 1 Dec 2026 has no capacity in October and November, and Team Capacity shows one row per person (CAP-68; KB-235).

DF-13; TC-CAP-37, TC-CAP-38.

PR #39 by ponkritz.

**Changed**
- **Scrum Masters on the PI Review Meeting's title slide** — {ScrumMaster} on the Title of the team's template (and the built-in Title) names the people with the Scrum Master role in Admin → People & access: active people only, by display name, in alphabetical order, never an e-mail address. Without any it stays the Author of the title page (PIR-198; PIR-165 changed).

DF-753, SM-404; TC-PIR-119, TC-PIR-272, TC-PIR-273.

PR #39 by ponkritz.

**Changed**
- **PI Review slide fields from the data** — on the Feature slide of the team's PowerPoint template, {ExpectedStatusAtPIClosure} is now worked out from the Feature: Done when it is Closed, On Hold with the tag "On Hold" or "[On-Hold]" in its title, Not completed when it is open and moving to a later PI (Move to next PI = Yes in its review, or moved in Azure DevOps), otherwise empty; {ReasonForNotCompletingFeature} is the optional reason written with Move to next PI = Yes in the Feature's review for this PI. No review-form field is needed any more (fields of those labels stay available as {Field:…}). The built-in layout shows a Feature description and a Definition of Done box on a Feature slide when a Feature has them (PIR-196, PIR-197 changed; LIM-371 resolved).

DF-752, SM-404, SM-451; TC-PIR-119, TC-PIR-267, TC-PIR-270, TC-PIR-271.

PR #39 by ponkritz.

**Changed**
- **Team Capacity rows shaded alternately** — the Team workload and member Time Writing tables alternate white and light grey rows (the two dark surfaces in the dark theme); the Total row keeps its own shade (CAP-66).

TC-CAP-37.

PR #39 by ponkritz.

**Added**
- **Team Capacity** — a new Data Insights page with each member's full and available capacity in the top-bar month (after PTO, the regional holidays and monthly standard deductions for travel, breaks and meetings), their planned and actual work and utilization, filters by region, role, member, stream and Product Owner, and one member's Time Writing Tasks. A recorded zero PTO counts as none taken; a missing actual uses the plan. The standard deductions are set in Admin → Capacity & time → Capacity (CAP-65…CAP-67; CAP-63 changed).

DF-13, SM-50; TC-CAP-36, TC-CAP-37.

PR #39 by ponkritz.

## v14.32.1 — 2026-12-01

**Dependencies**
- @types/node 24.19.2 → 24.19.4, within its range; the SWBOM is regenerated. `pnpm audit`: no known vulnerabilities before or after.
- vite stays at 8.3.8 (8.4.0 breaks `vite preview` when several start at once). The minimatch overrides stay: without them GHSA-g3hv-75wg-m249 (moderate) comes back through electron-builder.

**Fixes**
- The end-to-end test of Pulse Check → Year (TC-QV-49, QV-68) no longer expects December 2026 to be empty once December has begun (KB-234); the app was right.

PR #38 by ponkritz.

## v14.32.0 — 2026-11-30

**Added**
- **Editable Review meeting advice** — in Admin → Feature & PI setup → PI Review form, the values of "Advise to discuss the Feature during the Review meeting" are edited like any choice, each with what it shows in the PI Review Meeting: Learnings and Struggles, Learnings only, Struggles only, or no Feature slide. The built-in values are Review Offline, Discuss Learnings in Review Meeting, Discuss Struggles in Review Meeting and Discuss during Meeting; reviews already answered "Discuss during Meeting" need no change, and "Offline Review" reads as Review Offline (PIR-194).
- **The Feature slide shows only that part** — in the HTML deck, the template's Feature pages and the .pptx a Feature's slide shows only its Learnings, only its Struggles or both, as its advice says; a Feature reviewed offline has no Feature slide and is listed on its person's divider (in a template: the new placeholder {ReviewedOffline} of slide 2). Every value that shows the Learnings or the Struggles counts as Discuss during Meeting, also in the Topics for discussion (PIR-195).
- **More placeholders for the team's template** — {FeatureDescription} and {DefinitionOfDone} (the Feature's Description and Acceptance Criteria (Feature DoD) from Azure DevOps, as plain text), {Field:Name} for any field of the PI Review form, and {ReasonForNotCompletingFeature} / {ExpectedStatusAtPIClosure} for the form fields of those labels — empty until the team adds them, since the built-in form has no such fields (PIR-196, PIR-197).

**Changed**
- PI Review: the advice "Offline Review" is now called **Review Offline**, also in the Review mode column and filter and on the meeting's tiles (PIR-13, PIR-15, PIR-41, PIR-44, PIR-45, PIR-60, PIR-111, PIR-112).

DF-750, DF-751, DF-752, SM-450, SM-451; LIM-370, LIM-371, LIM-372; TC-PIR-260…TC-PIR-269.

PR #37 by ponkritz.

## v14.31.0 — 2026-11-30

**Added**
- **Template check** — after uploading the PI Review Meeting template, and for the template in Storage, Admin → Feature & PI setup → PI Review form → Meeting template lists per template slide (Title, person divider, Feature, closing slide, with its number in the file) the shapes, text boxes, table cells, paragraphs with text, the placeholders recognised and the unknown ones, and how the file is written (prefixes, Strict, groups, AlternateContent, placeholders placed by the layout) — never the slides' own text; a slide without text is named in a warning (PIR-190).

**Fixed**
- **Template slides without text** — the template's text is read whatever program saved it: other namespace prefixes or the default namespace, Strict Open XML, attributes, quotes or spaces in the text tags, placeholders split over runs by the spell check (a bold label before them stays bold), text in groups, AlternateContent and table cells, placeholders placed by the layout — by the upload check, Download .pptx and the HTML deck alike (KB-232; PIR-110, PIR-111, PIR-168, PIR-171, PIR-172 changed).
- **Title text cut off** — runs of different sizes in one paragraph keep their own sizes in the HTML deck and the .pptx, each line as high as its largest run, and text that does not fit its box is never hidden above it (KB-233; PIR-168).

DF-732, DF-733, SM-443; KB-232, KB-233; TC-PIR-249…TC-PIR-257.

PR #36 by ponkritz.

## v14.30.5 — 2026-11-30

**Fixed**
- **PI Review Meeting: a hidden person with a long name stays hidden** — in Conduct, a person's section hidden and saved came back after a reload when the display name was longer than about 193 characters. Slide ids of up to 400 characters are now kept, and the same limits apply when the arrangement is written (PIR-183, KB-231).

PR #35 by ponkritz.

## v14.30.4 — 2026-11-30

**Repository**
- The team's PowerPoint template committed to the root of the app repository by mistake is removed; the meeting template belongs in the Storage repository (Admin → Feature & PI setup → PI Review form → Meeting template), not in the app code.

PR #34 by ponkritz.

## v14.30.3 — 2026-11-30

**Tests**
- **The PI Review Meeting's build is tested as the page runs it** — the build of Conduct PI Meeting, Download .pptx and Open PI Meeting is its own step (no change in what it does), tested for the full scope and for a Product Owner's, a Team Member's and nobody's Review; a Product Owner's Review on screen has its own scenario (PIR-181, PIR-185, PIR-42).
- **The .pptx and the HTML deck agree slide by slide** for several arrangements — order, hidden slides, identities, titles and numbering (PIR-185, PIR-186).
- **More edges tested**: where the meeting's releases come from, branch by branch (PIR-54, PIR-57, PIR-161); no available capacity and a PI without Sprints over a year end (PIR-55, PIR-56); the arrangement reader's limits (PIR-183); each part of a template the HTML deck leaves out and the 2 MB of pictures in all (PIR-170).
- **On screen**: the keys on the slides, Reset to setup order and Download .pptx in Conduct (PIR-186, PIR-188); the Meeting template panel's refusals, Remove template with its confirmation, a newer template kept and a read-only Git token (PIR-110).
- Assertions that could not fail now check the values: the analytics figures always (no switch skips them), the Title's date, the team utilization and the identities of the .pptx's Feature slides (PIR-42, PIR-55, PIR-171, PIR-186).

TC-PIR-240…TC-PIR-248.
- **Found, not fixed:** a hidden person whose name is longer than about 193 characters shows again after a reload (KB-231, open).

PR #33 by ponkritz.

## v14.30.2 — 2026-11-30

**Changed**
- **Arrange slides uses a Show tick box** instead of Hide / Show buttons, as the Slides list of the setup does; its moves are **↑** / **↓** like the setup's, and after a move the focus stays on the row, and each section says how many slides it has ("3 slides") (PIR-186; KB-223, KB-227).
- **Fit to window / Actual size** under the slide of Open PI Meeting: Actual size shows the 1280 × 720 slide at its size, so browser zoom enlarges its text; Fit to window stays the default. The downloaded file keeps fitting the window (PIR-186; KB-222, LIM-360).
- **The one-group pop-up's main action is Update group**: it changes the list, Save to Git saves it; every ↑ / ↓ of the setup is named "Move {name} up / down" (PIR-86, PIR-106; KB-228).
- **UI standards** (approved by the product owner on 30 Nov 2026): ↑ / ↓ are allowed button symbols; new rules for a file upload (the shared FileButton), a slide viewer and unsaved changes in a full-size pop-up (UI-STANDARDS §3, §4, §4b, §6).
- **Edit meeting presentation… and Upload template… are their panel's action**, with the reason line under the heading, as Edit groups… (PIR-58, PIR-110; KB-227).

**Fixed**
- **Upload template… / Replace template… can be reached and used with the keyboard** — in the PI Review Meeting template panel and in the Monthly pack setup (PIR-110, PCK-08; KB-220).
- **Remove template says what changes**: Download .pptx, Conduct PI Meeting (and its copy in Git) and Open PI Meeting use the built-in look; saved meetings keep theirs (PIR-110; KB-221). While a template is saved the reason line says so, and "Loading the template…" is announced (KB-227).
- **The meeting on screen works with the keyboard and screen readers**: the Review / Conduct choice with the arrow keys and a greyed, skipped Conduct when it cannot be used; a slide change announces the slide's name; closing the meeting returns the focus to Open PI Meeting; on My PI Review a disabled Open PI Meeting always shows its reason (PIR-181, PIR-186; KB-224, KB-225, KB-226).
- **In the HTML file the slide overview is modal** (Tab no longer reaches the slides under it), template titles are headings and template pictures are named by their alternative text (PIR-46, PIR-169; KB-229). Meetings saved by earlier versions still open from the app (PIR-47).

KB-230 (a Windchill view's upload button, open); TC-PIR-230…TC-PIR-238.

PR #32 by ponkritz.

## v14.30.1 — 2026-11-30

**Fixed**
- **PI Review Meeting slide content** — a Feature slide with a Product Owner shows its four facts on one row and no longer loses its byline and Story reviews in the HTML deck (PIR-68); the Topics for discussion tooltip reads "#ID Title" without a filler (PIR-65); Summary by Epic has one row per Epic, also when two Epics have the same title (PIR-68).
- **One person, one section** — the sections per person follow the key that Move and Hide use: names that differ only in letter case are one section, and a person called "Unassigned" is not merged with the Features without an Assigned To (PIR-158, PIR-182); an Assigned To that is only an e-mail address stays "Unknown" — nothing from the address goes into the deck (PIR-43, LIM-351); an Assigned To of only spaces is "Unassigned" on every slide (PIR-99).
- **Saved meetings** are listed again when Git storage is connected to another repository or branch (PIR-47).
- **Readable footer on template slides** — the slide number and footer text take the theme's dark or light text where the grey would not read on the slide's background, e.g. on a dark divider (PIR-169).
- Each team member's booked hours stay on every Feature slide (product-owner decision D2; LIM-350).

DF-730, DF-731, SM-271; TC-PIR-220…226; KB-210…216, LIM-350, LIM-351.

PR #31 by ponkritz.

## v14.30.0 — 2026-11-30

**Changed**
- **Links outside a PowerPoint template are removed from the PI Review Meeting's .pptx** — pictures, objects (OLE), video and audio linked to a web address or a file path, on the template's masters, layouts or the slides used, are removed from every deck, so opening it fetches nothing; the Meeting template panel names what is removed after the upload. Hyperlinks in the text are kept. This is the **recommended default of decision D6 — the product owner may change it** (PIR-110, PIR-112; KB-191).
- **The Monthly pack's template is checked like the meeting's** — at most 2,000 parts, no unsafe part names, no macros, ActiveX, .potx or DOCTYPE, at upload and again before Download .pptx (PCK-08; KB-194).
- **Open (PI Review Meetings) refuses a saved file with planted links or redirects** and offers Download instead (PIR-47; KB-198).

**Fixed**
- **Git storage checks the right itself** before saving a PI Review Meeting, its slide arrangement or a PowerPoint template ("PI Review Meeting: conduct", "PI Review: set up the review form", "Monthly pack: setup"), and the templates are no longer saved with a read-only token; each writer writes only its own file (PIR-47, PIR-110, PIR-187, PCK-08; KB-190).
- **"$'" or "$&" in the Org name or a Monthly pack text no longer damages the .pptx** (PIR-112, PCK-08; KB-192); characters XML does not allow (U+FFFE, U+FFFF, a lone surrogate) are left out (PIR-113; KB-193); the built-in template takes only a #rrggbb accent (PIR-118; KB-195).
- **The .pptx no longer copies the template's comment authors**, and a template slide hidden in PowerPoint no longer hides the deck's Title, divider, Feature or closing slides (PIR-112, PIR-160; KB-196, KB-197).

DF-650, DF-710…DF-713; SM-272, SM-273, SM-405, SM-411, SM-416, SM-430…SM-433; LIM-330…LIM-332; TC-PIR-200…TC-PIR-209.
- **CI: the pull-request version check after a fresh release** — a pull request that took in a release commit made just after its base was recorded no longer fails "leave the version alone" (CI-09, KB-209).

PR #30 by ponkritz.

## v14.29.0 — 2026-11-30

**Changed**
- **Scrum Masters see Team insights** — after this update the Scrum Master role sees **Team overview, Pulse Check, PI Review and the KPI tracker** by default, so the Scrum Master can open PI Review and conduct the PI Review Meeting (product owner, decision D3). A roles file (`access.json`) saved before gets Team insights **for the Scrum Master only, and only where that role still has the former starting menu areas**; a Scrum Master whose areas were changed, and every other role, stay as set; nothing is removed. An Admin can untick Team insights for the role in Admin → People & access → Role rights. The People Manager keeps conducting (D4) (CON-150, MYD-05, PIR-180).
- **"Also save a copy to Git" for Download HTML in Conduct** — a tick box next to **Download HTML** in the meeting's Conduct footer, ticked by default; the copy is saved in Git only when it is ticked, and it is unticked and disabled with the reason where the copy cannot be saved (decision D5) (CON-151, PIR-47, PIR-188).

**Fixed**
- **Meeting settings saved at about the same time both survive** — Edit groups… and Edit meeting presentation… saved by two admins meanwhile now merge key by key instead of one change being lost (PIR-58; KB-201).
- **One bad value no longer refuses the PI Review form file** — a meeting presentation value that cannot be used takes its default with a note in the panel; the review form is still read (PIR-58; KB-202).
- **Ticking a release-based stream keeps the saved ones**, also a stream no longer in the list or written in another case (PIR-58; KB-203).
- **Meeting presentation help** says the sections are per person and that the dark title slide stays dark in print (KB-204, KB-205); PIR-100's contrast for the default Struggles colour corrected to 13.7:1 (KB-206); the meeting's slide scope has no fail-open default (PIR-181; KB-207).
- Accepted: the meeting presentation defaults are not stored, so a default changed in the code changes every team's deck (LIM-340).

DF-720…723, SM-440…442; TC-CON-110, TC-CON-111, TC-PIR-210…214; KB-200…208, LIM-340…343.

PR #29 by ponkritz.

## v14.28.0 — 2026-11-30

**Fixed**
- **The PI meeting's arrangement and HTML copy go to the PI the meeting was built for** — when the PI was changed on PI Review while Open PI Meeting was building, the first PI's meeting opened on the second PI's page and its Save arrangement to Git and Download HTML wrote into the second PI's folder. The meeting now carries its PI; a build that ends after the PI was changed is not opened, and Background jobs says so (PIR-187, PIR-188; KB-179).
- **A newer arrangement saved by someone else is kept** (product-owner decision D1, "Keep theirs, tell me") — a Save from a meeting opened before another conductor saved used to replace their arrangement. Now theirs is kept, the failed Background jobs entry and a warning on the meeting name who saved it, **Reload their arrangement** shows it, and Save is disabled until then (PIR-187; KB-180, LIM-323).
- **No Save after the arrangement could not be read** — when the saved arrangement could not be read or used (offline, refused, another schema, broken, another PI), Save arrangement to Git is disabled with the reason instead of overwriting it; without Git storage the meeting says that no saved arrangement is read (PIR-183, PIR-187; KB-181).
- **Long PI names** — a PI name cut to the folder's 40 characters no longer ends in "-" or ".", which made every save of that PI fail (PIR-183; KB-182, LIM-324).

**Changed**
- **Close asks before discarding arrangement changes** — Close, × or Escape with changes not saved asks **Keep editing** / **Discard changes** (PIR-187; LIM-322). A new question in the meeting, hence a minor release.

DF-702, DF-707; SM-420; KB-179…KB-182; LIM-322…LIM-324; TC-PIR-183, TC-PIR-184, TC-PIR-187, TC-PIR-192…TC-PIR-195.

PR #28 by ponkritz.

## v14.27.1 — 2026-11-30

**Changed**
- **PI review form: "No Learnings" / "No Struggles" beside the label** — product owner, 30 Nov 2026: "Move the Check Box next to Learnings". The tick box now sits on the Learnings and Struggles label line, right of the label, instead of a loose row under the text box (PIR-131).

PR #27 by ponkritz.

## v14.27.0 — 2026-11-30

**Changed**
- **Time Writing titles follow the Feature name — any separator** — a Time Writing story "{Feature} | Time Writing", "{Feature} _ time writing", "{Feature}-Time Writing" and so on is renamed with its Feature like "{Feature} - Time Writing", keeping the separator and spelling typed; a story without month Tasks follows when its name is an earlier title of the Feature (its Azure DevOps history). Leave kinds, holidays and people's own titles are still left alone (BKL-36; fixes KB-168).

**Added**
- **Time Writing titles checked when Time Writing loads** — your own Features renamed directly in Azure DevOps get their Time Writing titles renamed silently, at most 10 Features per page load (BKL-54).
- **Fix Time Writing titles… on Backlog Health** — checks the Time Writing backlog, previews each stale story and month Task title (Feature, ID, type, from → to; the proven ones ticked) and renames the ticked ones in the background; needs "Edit the fields of a work item"; the title history is read for at most 50 Features per run (CON-144).

DF-705, SM-424, KB-168; TC-BKL-25, TC-BKL-43, TC-CON-105.

PR #25 by ponkritz.

## v14.26.1 — 2026-11-30

**Fixed**
- **Open PI Meeting showed slides without text** (product owner, 30 Nov 2026) — in the dark theme the slides on screen took the app's text colour (light on the white slide): the file's own font and text colour now reach each slide, and nothing of the app is passed on (PIR-189, KB-173).
- **Template text on navy shapes and tables** — text of the team template that has no colour of its own is now checked against what it is drawn on (its fill or gradient, the shape beneath a text box, a table cell) and takes the theme's readable colour there when it reads below WCAG AA (4.5:1, 3:1 for large text); a colour written on the text is kept unless it cannot be seen at all there. In the meeting on screen and the HTML file alike (PIR-168, KB-174).
- **A team template with an unusual colour map** no longer breaks the HTML deck and the meeting on screen: a text colour that names a theme slot the template does not have takes the usual one (PIR-168, KB-176). **Open PI Meeting** shows why when the slides cannot be built, instead of "Building the slides…" for ever (PIR-189, KB-177). Template slides with fixed text only (no placeholder) keep that text.
- **Who conducts, in the messages** — the meeting's messages name the "PI Review Meeting: conduct" right and its default holders — Scrum Master, Admin, Tool Owner and People Manager (People Manager was left out) (PIR-40, PIR-180, PIR-181, KB-178; SM-273).
- **My PI Review: Review only** — the meeting's mode bar on My PI Review no longer shows a Conduct it cannot use; a holder of "PI Review Meeting: conduct" is told to arrange and download it on PI Review (PIR-186, KB-175).

DF-706; TC-PIR-170, TC-PIR-188…TC-PIR-191.

PR #26 by ponkritz.

## v14.26.0 — 2026-11-30

**Changed**
- **Time Writing: User Story ID and Task ID** — Your activities is now the shared table and shows, after Activity, the month Task's parent **User Story ID** and its **Task ID**, each opening the item in Azure DevOps and sortable; both are shown at first and can be hidden (and shown again) with **Columns**, kept in your browser, and Export (Excel / CSV) writes them. The Feature in Activity is the one above that User Story, so a Task tagged to the wrong Feature shows where it sits; a Task without a parent User Story shows "—" (ACT-29, ACT-02). Planned and Actual carry their unit in the heading (Planned (h), Actual (h)).

**Known issues**
- KB-167 opened: a Task reported under the wrong Feature — not reproduced; to be checked with the new columns.

TC-ACT-24.

PR #24 by ponkritz.

## v14.25.0 — 2026-11-30

**Added**
- **PI Review Meeting on screen: Review and Conduct** — product owner request of 30 Nov 2026 ("re-arrange in the output, not as part of setup … Re-arrange, Hide"): **Open PI Meeting** on PI Review and My PI Review shows the meeting in the app. **Review** (everyone, look only) shows the whole deck to the Scrum Master, Admin, Tool Owner and the PI Review leads, and to a Team Member or Product Owner only their own Features' sections and Features not reviewed — no overview slides (PIR-181). **Conduct** moves and hides **sections and single slides** (Up, Down, Hide / Show, Reset to setup order) and **Save arrangement to Git** keeps the arrangement with this PI's meetings (`arrangement.json`, a newer one saved by someone else kept); the slides on screen, Download HTML / .pptx, Conduct PI Meeting and the HTML copy in Git all follow it, in the team template's look too (its dividers and Feature slides; the closing slide stays last); new Features take their setup place, the next PI starts from the setup (PIR-182…PIR-189; PIR-40, PIR-47, PIR-106, PIR-112 changed).

**Changed**
- **New permission "PI Review Meeting: conduct"** (`pireview.conduct`, Role rights → Reports and sharing; permissions 10) decides who sees Conduct PI Meeting and Download .pptx and who uses Conduct: Tool Owner, Admin, Scrum Master and People Manager in the starting matrix (People Manager keeps conducting, as today). An existing roles file keeps it for every role that holds "PI Review: post the review of a Feature" or "PI Review: set up the review form" (e.g. the People Manager), so whoever conducted before still can; an Admin can change it in Role rights (PIR-180).

DF-700…DF-704; SM-420…SM-423; LIM-320…LIM-323; TC-PIR-42, TC-PIR-180…TC-PIR-187.

PR #23 by ponkritz.

## v14.24.0 — 2026-11-30

**Changed**
- **The HTML PI Review Meeting in the team's PowerPoint template** — with the template in Storage, Conduct PI Meeting (the file presented and its copy in Git) now draws the Title, each person's divider, one Feature slide per reviewed Feature and the closing slide from the template, as Download .pptx does: the template slide's background (its own, else its layout's, else its master's — picture, colour or gradient), the master's and layout's shapes and pictures, and its text boxes, shapes, pictures and tables at their places, in the theme's fonts and colours, with the placeholders filled ({PITitle}, {ScrumMaster}, {Date}, {AssignedTo}, {Learnings} …) and the template's fixed text as written (PIR-167, PIR-168, PIR-171). Every other slide keeps the HTML deck's look; the slide number and the Org name sit where the template's layout puts its footer, on every slide but the Title and the closing slide (PIR-169). Pictures go into the file (PNG, JPEG or GIF, at most 512 KB each and 2 MB in all; others left out with a note) and the file's policy is unchanged (PIR-170, PIR-173). Without a template, or with one that cannot be used, the HTML deck is as before, with a note (PIR-172). PIR-105, PIR-112, PIR-113, PIR-115, PIR-117, PIR-118, PIR-159, PIR-160 and PIR-165 amended.

DF-695…DF-698, SM-415…SM-418, LIM-313…LIM-318; TC-PIR-169…TC-PIR-175 (TC-PIR-175 UAT).

PR #22 by ponkritz.

## v14.23.1 — 2026-11-30

**Fixed** (independent Streams & Epics review, 29 Nov 2026; no file format change)
- **My naming patterns no longer change shared figures** (QV-60, SE-06) — your own IOCC, Content and Tool Validations patterns name only the releases of that stream's Release page for you (⋯ → About this source says so); Pulse Check, the Year chart, My dashboard, the Completed and Supported counts, the Release counts, the PI Meeting, the Monthly pack and the Tool Validations master list always count with the shared patterns. **Figures that can move:** only for a person who has set own patterns — their IOCC, Content and Tool Validations Completed / Supported counts (and the pack, PI Meeting and master list they build) go back to the shared figures everyone else already sees; nothing changes for anyone without own patterns.
- **A custom stream cannot take a built-in stream's connection** (STR-08, SE-08) — a name or earlier name such as "DP Completed" that would win "DP [Completed Releases]" from DP is refused when added, changed or read from Git; "DP Labels" stays allowed.
- **Names like "constructor" or "toString" are refused for custom streams** (STR-05, SE-09) — such a stream in `custom-streams.json` no longer breaks Pulse Check, My dashboard, the pack and the Release pages for everyone.
- **Release-source settings cleared for everyone stay cleared** (GIT-14, SE-10) — loading a planning file without them clears this browser's, so a later save no longer writes them back.
- **Stream mapping results in Background jobs** (CON-143, SE-11) — Set up, Save and refresh data and Save stream mapping to Git report "saved to the shared setup", "saved here only" or "not to Git" in Background jobs instead of inside the Other views panel.
- **Create Feature titles carry the stream's name** (QV-46, SE-13) — "Content | …", not the connection's view name "Content [Completed Releases] | …"; the QMS-0025 search uses the stream's name as the program, so a release's match score in the QMS-0025 match column can change where the view name differs from the stream's name. A Feature an earlier version titled with the view name is still a 100% match and is not created twice. No release count changes.
- **The custom streams file is guarded inside Git storage** (STR-07, CON-133, SE-94).

DF-116, DF-155, DF-156, DF-420, DF-692, DF-693, DF-694, SM-414; KB-160…KB-166; TC-QV-53, TC-QV-54, TC-STR-08, TC-STR-09, TC-STR-10, TC-GIT-38, TC-CON-104.

PR #21 by ponkritz.

## v14.23.0 — 2026-11-30

**Changed**
- **PI Review Meeting: Feature slides always per Assigned To** — product owner decision of 30 Nov 2026: without meeting groups too, the HTML deck and the .pptx show the Feature slides in **Sections per person** — a divider per Assigned To (people by name, "Unassigned" last; the person's figures and, without groups, their Epics), then that person's reviewed Features: Discuss during Meeting first, then the others by Epic, then ID (PIR-166; PIR-41, PIR-44, PIR-86, PIR-89, PIR-99, PIR-112, PIR-158 changed). The PI-wide "Discuss during Meeting" and "Reviewed Features" slide kinds are retired, so every Feature slide is shown once; the Summary, the executive slides, Releases per Epic and the Features not reviewed list stay; without groups there is still no Agenda and no Features per group. The Slides list (PIR-106, PIR-107) drops those two rows — a saved order or hidden list naming them is read without them, so check the Slides list if the team had hidden them or had hidden "Sections per person". LIM-309 fixed.

DF-686, DF-691; LIM-309; TC-PIR-43, TC-PIR-46, TC-PIR-61, TC-PIR-91, TC-PIR-107, TC-PIR-111, TC-PIR-117, TC-PIR-161, TC-PIR-165, TC-PIR-168.

PR #20 by ponkritz.

## v14.22.1 — 2026-11-30

**Changed**
- **UI standard: one Epic picker** — wherever an Epic is chosen (a setting, a form field or a filter), several Epics are chosen with the shared multi-select with its search and one Epic with a searchable select, each option shown as "#id title" (UI-STANDARDS §3 and §7, approved by the product owner on 2026-11-30). The forms, tabs-and-filters and index UI design skills carry the rule and its checklist line (CI-13). No screen changes yet: the Epic pickers that differ today are listed as an open issue, to be brought in line by the stream-setup changes.

OI-22; independent review findings `SE-51`, `SE-57`; TC-CI-09.

PR #19 by ponkritz.

## v14.22.0 — 2026-11-30

**Changed**
- **PI Review Meeting: Feature slides per Assigned To** — with groups, the Feature section of the HTML deck and of **Download .pptx** is grouped per person instead of per group: a divider per Assigned To (name order, "Unassigned" last) with the numbers of their Features, then their reviewed Features, each eyebrow naming the Feature's group; in the .pptx the divider comes from template slide 2, now the "person divider" ({AssignedTo}; {GroupName} is the person there for templates made for the Group divider). The slide kind "Group sections" is now "Sections per person" (PIR-158, PIR-159; changes PIR-88, PIR-97, PIR-99, PIR-106, PIR-111, PIR-112, PIR-118).

**Added**
- **The template's closing slide** — a PowerPoint template of more than three slides gives its last slide, placeholders filled, as the deck's last slide; the upload says which slides are ignored; a last slide that cannot be copied safely is left out with a warning (PIR-160).
- **Releases per Epic** — a new slide kind after the Feature slides (with its own Show): one slide per Epic, by group then Epic, listing the releases and documents of the ticked streams that a Feature of the Epic tracks by today's name-matching rule, with stream, month, Completed / Supported, the Feature and its hours in the PI, and the average per Epic = Epic hours ÷ releases (each once), "—" with the reason when there is none; long tables run on to "(n of N)" slides; the same slides in the .pptx (PIR-161…PIR-164).
- **{ScrumMaster}** — another name for {Author} on the title slide of the template (PIR-165).

DF-686…DF-690, SM-411, SM-412; LIM-309…LIM-312; TC-PIR-160…TC-PIR-167.

PR #18 by ponkritz.

## v14.21.1 — 2026-11-30

**Dependencies**
- oxlint 1.94.0 → 1.95.0 and @types/react 19.3.1 → 19.3.3, within their ranges; the SWBOM is regenerated. `pnpm audit`: no known vulnerabilities before or after.
- vite stays at 8.3.8: with vite 8.4.0, `vite preview` often did not start when several start at once (6 of 8 timed out after 30 s), which broke the end-to-end suite.

PR #17 by ponkritz.

## v14.21.0 — 2026-11-30

**Added**
- **Historical hours in the PI Review Meeting** — for a PI that started before Time Writing in the app, Hours per Epic, Utilization, the hours trend and the previous PI's hours (HTML deck and .pptx) take every month before the cut-off of Admin → Data & history → Historical hours from the history (per person and Epic) and the months from the cut-off on from Azure DevOps — never both for a month, the Dashboard's own merge (PIR-150, PIR-154, PIR-155, PIR-156, HIS-05).
- **Where the hours come from** — each such slide says once "Hours before {cut-off month} from Historical hours"; Epic and month rows holding them are marked "incl. historical"; a month before the cut-off without Historical hours shows "—" with the reason and is left out of the team utilization (PIR-151, PIR-153).
- **Team hours with mapped history** — before the cut-off a Feature's Team hours count the historical rows mapped to that Feature (the workbook's Feature column, now also headed just "Feature"), from it on Azure DevOps; the Team line says "before {cut-off month}: only Historical hours mapped to this Feature" (PIR-152, PIR-157, HIS-02, HIS-04, HIS-10).

DF-680…DF-685, LIM-305…LIM-308; TC-PIR-150…TC-PIR-159.

PR #16 by ponkritz.

## v14.20.1 — 2026-11-29

**Documentation**
- **Independent review of streams and Epics** — `docs/reviews/2026-11-29-streams-epics-independent-review.md`: 108 merged findings (21 High), the as-built mapping table (one row per stream: source of truth, how it is read, Release page, Pulse Check rule, its Epics and where they are set), the settings-location register, the defaults register and the options for the Capabilities Epics; no code changed.

PR #15 by ponkritz.

## v14.20.0 — 2026-11-29

**Added**
- **PI Review Meeting template (PowerPoint)** — Admin → Feature & PI setup → PI Review form → Meeting template: Upload template… / Replace template… / Remove template for a .pptx kept only in the Storage repository (`pi-meeting-template.pptx`), never in the app; its first three slides are the Title, Group divider and Feature slide layouts; the placeholders listed in a table, an unknown one named in a warning; the upload checked as untrusted input (size, zip bomb, part names, DOCTYPE, macros, three slides) (PIR-110, PIR-111).
- **Download .pptx** on PI Review next to Conduct PI Meeting — the whole meeting as one PowerPoint deck: the Title, each group's divider and one Feature slide per reviewed Feature from the template with the placeholders filled (Story reviews under the member's name, long text shrunk to fit), in the Slides order with the hidden slides left out; every other slide as PowerPoint text and tables in the template's look, charts as their tables with a note; slide number "n / N" left and the Org name right on every slide but the title; the Learnings and Struggles colours where the template sets no fill (PIR-112…PIR-117).
- **Built-in PowerPoint layout** — without a template the deck uses a layout like the HTML deck; Download built-in template gives it as a starting point (PIR-118).

DF-650…DF-657, SM-400…SM-405, LIM-290…LIM-294; TC-PIR-115…TC-PIR-119.

PR #14 by ponkritz.

## v14.19.0 — 2026-11-29

**Changed**
- **My PI Review: Update review in one table** — the bulk pop-up shows every field per Feature: **Learnings**, **Struggles** and **Additional Remarks** are text cells in each row, next to Move to next PI, Reason (optional), Review meeting and Result; the section "For all Features", its "Keep each Feature's own / Use the shared text" and the column **Starts from** are removed. Each row is **preloaded** from that Feature's review (a Feature without one starts with the form's defaults, Move = No); **Apply to all…** fills a paragraph column for every row and asks first, naming the Features whose text it replaces (PIR-130, PIR-132, PIR-133; PIR-82, PIR-83 changed).
- **No Learnings and No Struggles** — the single tick box "No learnings or struggles" is split into two, one under each field, in the bulk table (per row), in Review… / Edit review… and in the Close pop-up; a review that says "None" there opens with the box ticked; older reviews still read (PIR-131; PIR-27 changed).
- **One way to update several reviews** — with two or more Features ticked in My PI Review, the row buttons Review… / Edit review… / Convert… are hidden and the **Actions** column heading shows **Update review for N…**; the bar shows only "N selected · Clear selection"; with one ticked the row buttons stay (PIR-134; PIR-36, PIR-80 changed).

DF-670…DF-674 (DF-560 changed), SM-410; LIM-300…LIM-302; TC-PIR-140…TC-PIR-145 (TC-PIR-145 UAT, day 4).

PR #13 by ponkritz.

## v14.18.0 — 2026-11-29

**Added**
- **PI Review Meeting title page** — Org name, PI name and number (default "PI {PI}"), QMS, Author, Dept and Date (default "{date}") in Edit meeting presentation…, shown on the title slide in that order, empty ones left out; until one is filled in, the title slide keeps its Title and Subtitle (PIR-104).
- **Footer on every slide but the title** — the slide number "n / N" at the left corner, the optional footer text in the middle (empty for a new setup; a saved one stays) and the Org name at the right corner; the presenting controls sit below the slide (PIR-105).
- **Rearrange and hide slides** — a Slides list in Edit meeting presentation… with ↑ ↓ and Show per kind of slide; the Title always first and shown, the group sections one block; saved with the PI Review form in Git and read tolerantly (PIR-106, PIR-107).

**Changed**
- **Analytics slides, minimalistic** — Executive summary, Features per group, Review completion, PI-over-PI trend, Releases, Hours per Epic, Utilization and Trends start with KPI cards and show the chart left of the table, without frames; the figures are unchanged (PIR-108, PIR-109; PIR-41, PIR-58, PIR-64, PIR-66, PIR-98 updated).
- **Colour pickers** — the Accent, Learnings and Struggles colours of the meeting presentation are chosen with the colour picker instead of typing #rrggbb; the contrast checks stay (PIR-125).

DF-640…DF-644, SM-395, LIM-285, LIM-286; TC-PIR-109…TC-PIR-114.

PR #12 by ponkritz.

## v14.17.0 — 2026-11-29

**Added**
- **PO & Team mapping** — a new Admin page right after Feature & PI setup with three sections and short descriptions only: Product Owners, Groups and Team members. Shown when your role may see at least one of them; the others are hidden. No file or key changes (SET-37).
- **Product Owners** — every Epic with its Product Owner in one table; Edit on a row picks the person, Save to Git saves it with the Epic setup (holders of “Edit the Epic setup”; read only with the reason for everyone else). Setup per Epic no longer shows or edits the Product Owner (SET-38, EPS-11, LIM-280).

**Changed**
- **Groups** — the groups of the PI Review Meeting (Edit groups…, General / Misc) moved from the Meeting presentation panel to PO & Team mapping → Groups; the panel links there. The Agenda sentence stays in Edit meeting presentation… (SET-39, PIR-87, PIR-89, PIR-90).
- **Team members** — the Team tree moved from People & access to PO & Team mapping → Team members; an old link or Search settings ("team tree", "product owner", "presenting teams") opens the new place (SET-40, SET-41, CAP-62, SET-26…SET-28).

DF-630…DF-632, LIM-280; TC-SET-21…TC-SET-26.

PR #11 by ponkritz.

## v14.16.0 — 2026-11-29

**Changed**
- **Groups** — the presenting teams of the PI Review Meeting are now called Groups everywhere (Edit groups…, ＋ Add group…); the groups saved before are kept as they are (PIR-86…PIR-90, PIR-96).
- **General / Misc** — a built-in last group, name editable, with the Epics ticked for it and every Feature whose Epic is in no group (it replaces Other Features); shown only when it has Features (PIR-97).
- **Topics for discussion** — grouped by the Feature's Assigned To (Unassigned last), without the date; who raised a point only when it is someone else (PIR-99).

**Added**
- **Features per group** — a slide after the Agenda with a bar chart beside a table: per group In the PI, Created during the PI, Closed and Carried forward, with totals; each group's divider shows the same numbers as KPI cards (PIR-98).
- **Feature slides by Assigned To** — inside each group the Feature slides by person, each person's first slide with a small heading (PIR-99).
- **Discussion colours** — Learnings on light green, Struggles on light red, both set in Edit meeting presentation… and refused below 4.5:1 contrast with the slide text (PIR-100, SM-382).
- **Team and Story reviews** — each Feature slide lists its Team with the hours booked in the PI (owner first); a member's comment headed "Story Review for PI …" on their User Story is shown after the owner's review; the Story Discussions are read in the same job, at most 200, those not read counted in the result (PIR-101…PIR-103, LIM-270, LIM-271).

DF-610…DF-619, SM-380…SM-383; TC-PIR-99…TC-PIR-108.

PR #10 by ponkritz.

## v14.15.1 — 2026-11-29

**Fixed**
- **Form fields are clearly outlined** — the border of every input, pick list, text area and segmented control now uses a new colour token with at least 3:1 contrast against the page in the light and dark themes (WCAG non-text contrast); before, it was about 1.25:1 and the fields were hard to see, e.g. in the Change the query pop-up (UI-32).

TC-UI-28.

PR #9 by ponkritz.

## v14.15.0 — 2026-11-29

**Added**
- **Features moved to a later PI stay in their PI's meeting** — the PI Review Meeting counts a Feature in a PI when its Iteration Path was in that PI: the history of the Features now in a later PI is read from Azure DevOps (the existing updates read, GETs only, a few at a time, once per page load, "Reading history · n of N") and a Feature that was in the PI is shown there as usual (PIR-91, PIR-93, PIR-95).
- **"Moved to PI X"** — the label on a moved Feature's slide and next to its title in the tables listing Features (PIR-92).
- **Carried forward by the move** — a moved Feature counts as carried forward even without Move to next PI = Yes, once when both; the Executive summary, Review completion, PI-over-PI trend, Repeat carry-overs and team dividers include it (PIR-94).
- **Nothing invented** — without a PAT, with the sample data or when a history cannot be read, those Features are left out and the job result says how many and why (PIR-93, LIM-263); a Feature moved twice counts in each PI it was in (LIM-264).

DF-594…DF-599, SM-371; TC-PIR-93…TC-PIR-98.

PR #7 by ponkritz.

## v14.14.0 — 2026-11-29

**Added**
- **Custom query (WIQL) for Table (Query) pages** — ＋ Add page… and Tool Validations ＋ Add tab… offer **Query: Saved query | Custom query (WIQL)** (Saved query first, as before). A custom query is a connection the app knows, the WIQL pasted from Azure DevOps (Edit query → WIQL — a flat list or a tree / direct-links query, checked with the same rules and messages as a stream connection's query) and a name; **Test query** runs it read only with your own PAT and shows the number of work items and the columns in the form (PGB-28, PGB-23, CON-78).
- **Stored as the query only** — the page file keeps `source.wiql` with the name, server, project and WIQL text (exactly one of a saved query and a custom query; the text capped at the stream queries' 50,000 characters), never a PAT or rows; a malformed one shows the page read only with the reason (PGB-29, PGB-27; LIM-266).
- **Read live like the stream queries** — each viewer reads the custom query with their own PAT through the stream queries' read-only WIQL runner; columns and their order come from its SELECT and ORDER BY; search, sort, Columns, Export, Group by / Filter by column and Insights work as for a saved query; without a PAT the page says why (PGB-30, PGB-24; LIM-267, LIM-268).
- **Change query…** — the page's owners change the query of a Table (Query) page from its ⋯ menu (saved ↔ custom, or edit the WIQL); the table's source stays fixed (PGB-31, PGB-26; LIM-269).

DF-600…DF-605, SM-375…SM-379; TC-PGB-21…TC-PGB-23.

PR #8 by ponkritz.

## v14.13.0 — 2026-11-27

**Added**
- **Start a Table (Build your own) from a file** — ＋ Add page… offers **Start from a file (optional)** while Table (Build your own) is ticked, and an empty Build-your-own page offers **Start from a file…** next to Set up columns…. The pop-up lists each column of the Excel or CSV file's header with its name, a **suggested type** (Number, Date, Currency, Long text, Dropdown with its options from the values, Text), Required and a sample value — all editable — and the preview of the rows; **Save to Git** adds the columns and the valid rows in one change, rows with errors left out and counted. Everything stays editable in Set up columns… (OND-136, OND-137, OND-138, OND-139, OND-142).
- **New columns from Upload Excel…** — columns of the file that the page does not have are listed with a tick box (unticked) and a suggested type; ticked ones are added as new columns in the same save with their values. Needs the right of Set up columns; otherwise the tick boxes are disabled with the reason (OND-140, OND-141).

**Changed**
- Upload Excel… lists unknown columns as columns to add (OND-105) and points a page without columns to Start from a file… (OND-107).

DF-575…DF-582, SM-360…SM-364; LIM-255…LIM-257; TC-OND-138…TC-OND-143.

PR #6 by ponkritz.

## v14.12.0 — 2026-11-27

**Added**
- **Presenting teams in the PI Review Meeting** — in Admin → Feature & PI setup → PI Review form → Meeting presentation, **Edit presenting teams…** names the teams that present (name, short name, their Epics — an Epic in one team only — in order, ↑ ↓) and the Agenda sentence; saved with the PI Review form in Git (PIR-86, PIR-89).
- **Agenda slide** — after the title: "The following teams will present the Features they have been working on during PI {PI}" (a template) and the teams as a bulleted list, "Name (SHORT)" (PIR-87).
- **One section per team** — after the executive slides, each team's divider (its Features in the PI) and its Features with their reviews, then Other Features; without teams the deck is unchanged (PIR-88).
- **Read tolerantly** — a team in the file that cannot be used is left out with a note, never refusing the file (PIR-90, LIM-262).

DF-590…DF-593, SM-370; TC-PIR-87…TC-PIR-92.

PR #5 by ponkritz.

## v14.11.0 — 2026-11-27

**Added**
- **Page type tick boxes** — ＋ Add page…, Edit and Tool Validations ＋ Add tab… choose the page type with four tick boxes: Table (Build your own), Table (Query), Insights, Dashboard. Only Dashboard alone, one table source, or one table source with Insights can be ticked; the other choices are disabled with the reason, and the form shows the resulting type in words (PGB-22, PGB-01, PGB-05).
- **Table (Query) pages** — a table of the rows and columns of a saved Azure DevOps query, picked as in the dashboards' Add Azure query…; only its reference is saved in the page's file in Git, never a PAT or rows. Each viewer reads the rows with their own PAT when the page opens and with ↻ Refresh; search, sort, Columns, Export and Group by / Filter by column work; the rows are read only. A viewer without a PAT sees the reason. With Insights, the charts read the same rows (PGB-23, PGB-24, PGB-25).
- **Fixed table source** — Edit keeps a page's table source (Build your own or Query); Insights can still be switched on and off. A page file's source is validated when read; an invalid one shows the page read only with the reason (PGB-26, PGB-27; LIM-252, LIM-253).

DF-567…DF-570, SM-356…SM-358; TC-PGB-17…TC-PGB-20.

PR #4 by ponkritz.

## v14.10.0 — 2026-11-27

**Added**
- **UI design skills** — one agent skill per kind of component of UI-STANDARDS (page layout, panels, forms, pop-ups, drawers, tables, buttons, tabs and filters, messages, KPI tiles and charts, Release pages, colours and type, UI defaults) and an index skill, in `.claude/skills/`, each with the shared building blocks, a copy-ready pattern, what not to do and a checklist, so the app looks the same whichever agent or model builds it; CLAUDE.md, AGENTS.md and the UI agents point to them, and `pnpm test` fails when a skill names a building block that does not exist (CI-13).

TC-CI-09.

PR #3 by ponkritz.

## v14.9.0 — 2026-11-27

**Changed**
- **Long-running Features by months** — in the PI Review Meeting a Feature of the ticked release-based streams is long-running when it is not Closed / Done and its Created Date is more than N calendar months before the build (exactly N months is not; created 20 May with 6 months: from 21 Nov), N per Epic in Meeting presentation → **Long-running after (months)** (a default row of **6 months** and a row per Epic). The slide says "created more than N months ago", keeps the age in months · years · PIs and shows each Feature's limit ("6 months"); it no longer needs the PI's dates to find them. A `pi-review-form.json` with the earlier PI-based limits still loads: the PI values are not converted (the default 6 months applies) and the panel says in one line to set the months again; the file stays schema 2 (PIR-85, PIR-57, PIR-58).

DF-565, DF-566, SM-355, LIM-250, LIM-251; TC-PIR-58, TC-PIR-61, TC-PIR-85, TC-PIR-86.

**Changed**
- **Own repository** — the desktop download links, the desktop updater's `desktop-latest` release and the documents now point at this repository's own releases instead of the original one (DSK-07).
- **First import** — the pull-request check of change notes (CI-09) no longer fails when the base branch has no `package.json` yet (the first import of the app into a repository); a changed version is still refused otherwise.

## v14.8.0 — 2026-11-26

**Changed**
- **Update review for N… is a per-Feature grid** (My PI Review) — Learnings, Struggles and Additional Remarks are written once for all, each with **Keep each Feature's own** (the default when a Feature has a review) or **Use the shared text**; every ticked Feature has its own row with **Move to next PI**, **Moves to**, **Reason** (optional, as in the single form) and the **Review meeting** advice, started from **that Feature's review** (yours, else the latest one of the PI, else your old-format comment — which stays: use Convert… to replace it — else the form defaults). **All Features** applies a value to every row (Apply to all) or fills the active row's value down; Ctrl+D copies the row above. The Preview shows the active row's comment (PIR-82, PIR-83, PIR-36).
- **Preview, then a faster run** — the **Result** column says per Feature what saving does: **Post**, **Replace** (your review), **Unchanged** (the same as your review: not written) or **Blocked** (with the reason). The job "PI review for N Features" writes **3 Features at a time** with the rate-limit handling of the Discussion reads ("2 of 4 done · …"), each Discussion still read again just before its write; the summary names the unchanged and blocked Features, and **Retry failed** in Background jobs writes only the failed Features again with the same comments (PIR-84, PIR-37).

UI-STANDARDS §5 exception: the grid is a hand-built editable table in the full-size pop-up (`DataTable` has no editable cells; LIM-248).

PIR-82, PIR-83, PIR-84; PIR-36, PIR-37 changed; TC-PIR-82…84 (TC-PIR-84 UAT); DF-560…564; LIM-245…248; SM-350, SM-351.

PR #465 by ponkritz.

## v14.7.1 — 2026-11-26

**Fixed**
- **Update review for N… with a comment already in place** — My PI Review's Update review for N… now reads the ticked Features' Discussions again before the pop-up opens ("Reading N Discussions…"), so a review written or deleted in Azure DevOps after the page read them is replaced or posted as Azure DevOps holds it, instead of failing with "It has your review of this PI now" or "no longer in its Discussion". One comparison finds my review of the PI for the pop-up and the job ("PI 26.4" and "PI 2026.4" alike; an older comment without the heading still gets a new headed comment). A review changed while the pop-up is open still fails safely, and its reason says what to do: tick it again and use Update review… (PIR-80, KB-155).

KB-155; DF-555; TC-PIR-80.

PR #464 by ponkritz.

## v14.7.0 — 2026-11-26

**Added**
- **Reviews written in the old format** (temporary) — a Discussion comment written as Struggles / Learnings / Moving to next PI without the heading "Feature Review for PI …" is found and flagged **Old format — convert**; it still does not count as a review (PIR-75). Its author converts it with **Convert…** on My PI Review (or the Feature's drawer on PI Review): the review form prefilled from it, the reviewed PI to choose, saved as an edit of that same comment in the review format, so it then counts (PIR-76). My PI Review filters **Old format (n)**; PI Review shows an **Old format** column and filter with the authors, and only the author can convert (PIR-77). **Search Discussions…** on PI Review searches the comments read (PIR-78). One constant switches it off once everyone has converted (LIM-235).

DF-550…DF-554, SM-340, SM-341, LIM-235, LIM-236; TC-PIR-75…TC-PIR-79.
- **Move sentences** (PIR-81): a line such as "Feature needs to be shifted to PI.27.1" (or "to be moved to the next PI", "carried forward to PI 27.1"; "will not be shifted" for No) is read as the Move to next PI answer with its reason, also without a "Moving to next PI" heading — so "Struggles: … / Learnings: … / Feature needs to be shifted to PI.27.1" is flagged and Convert… prefills Move = Yes.

PR #463 by ponkritz.

## v14.6.0 — 2026-11-26

- **Time Writing: ⚙ opens the Month locks only, from the "last day" tile** (SET-36). On Time Writing the ⚙ Settings moved from the top right into the **Plan / Actuals: last day** tile, next to the date it sets, and opens only the **Month locks** of the month. Hour classification, Capacity, Setup per Epic and User Story templates stay on My Tasks [Board]'s ⚙ and in Admin. TC-SET-17, TC-SET-18.

PR #462 by ponkritz.

## v14.5.0 — 2026-11-26

**Added**
- **Product Owner per Epic** — Admin → Feature & PI setup → Setup per Epic sets one Product Owner per Epic, picked from the people the app knows and stored by work email with the name shown, saved with the shared Epic setup in Git (Edit the Epic setup; others read only); the Epic list shows it; older Epic setup files load unchanged (EPS-11).
- **The Product Owner in the PI Review Meeting** — the per-Epic tables (Summary by Epic, Executive summary, Review completion, Hours per Epic, Repeat carry-overs, Long-running, Features not reviewed), Releases in the PI and the reviewed Features' Epic headings name the Epic's Product Owner, display name only, the columns still within the 16:9 slide (PIR-68).
- **Product Owner filter** on PI Review (with a Product Owner column), the Release Details pages and Team overview, remembered per page (PIR-69).
- **The Product Owner reviews their Epics** — the Product Owner of a Feature's Epic, matched by work email, may Review…, Edit review… and Update review without “PI Review: post the review of a Feature” (the in-app write guard derives it from the Git Epic setup), and My PI Review offers **My Epics (as Product Owner)** (PIR-70, PIR-71).

DF-545…DF-549, SM-335…SM-337, LIM-230…LIM-233; TC-EPS-10, TC-PIR-65…TC-PIR-68.

PR #461 by ponkritz.

## v14.4.0 — 2026-11-26

**Changed**
- **PI Review Meeting on 16:9 pages** — every slide of the PI Review Meeting file is a fixed 16:9 canvas (1280 × 720) scaled to the window, letterboxed and centred, never reflowed; the title slide, header, footer and controls stay inside it, and the Overview shows 16:9 thumbnails (PIR-64). Nothing overflows a slide: the layout is worked out when the file is built — tables run on by rows (header on each part, the total row last), the Themes and reviews by their points (Learnings and Struggles side by side, “(continued)”), a long text clamped with the full text in its title — instead of a fixed 12 rows or about 1,100 characters a slide (PIR-65). Charts are drawn at the slide's width; a bar chart runs on by bars at the same scale (PIR-66). Print and Save as PDF give exactly one 16:9 page a slide, colours kept, the dark title slide too (PIR-67, PIR-59, PIR-46). The title slide preview in the Meeting presentation settings is 16:9.

DF-540, DF-541, SM-330, LIM-225, LIM-226; TC-PIR-64.

PR #460 by ponkritz.

## v14.3.1 — 2026-11-26

**Fixed**
- **My PI Review shows the Discussions it read** — when the shared "PI Review starts from" date came from Git while the page was reading (as on every start of the app), an older read answering last overwrote the new one, so a review could show as Not reviewed (Review… instead of Edit review…) until a reload. Only the read with the date in use is kept now, on every PI Review page; a Discussion that could not be read, or whose read has not answered after 90 s, shows **Not read** with **Retry** (PIR-63, PIR-17, PIR-33; KB-140).

DF-535, DF-536, LIM-220; TC-PIR-62, TC-PIR-63.

PR #459 by ponkritz.

## v14.3.0 — 2026-11-26

**Added**
- **Executive slides in the PI Review Meeting** — after the Summary: the Executive summary per Epic (Closed in the PI by Closed Date inside the PI's dates, Carried forward from the headed review, ad-hoc Features; a stacked bar per Epic), Review completion per Epic linked to the Not reviewed list, the PI-over-PI trend, Repeat carry-overs as a risk, Topics for discussion with who raised them, Releases in the PI with Release Classification counts for the ticked streams, Hours per Epic with Allocation % and Utilization from the Dashboard's own calculation, Trends with peaks and spikes (above 1.5 × the PI's average), and Long-running Features of the ticked streams (N PIs per Epic, default 2). Values that cannot be worked out show "—" with the reason; charts are inline SVG; tables re-sort by their headers while presenting (PIR-51…PIR-57, PIR-60…PIR-62).
- **Meeting presentation settings** — Admin → Feature & PI setup → PI Review form: title slide template, footer text with the slide number n / N, accent colour with a WCAG AA contrast check, light or dark title slide, Order Epics by, release-based streams and long-running thresholds per Epic; saved with the PI Review form in Git (schema 2; older files still load) (PIR-58, PIR-59, PIR-62).

DF-525…DF-530, SM-320…SM-322, LIM-215…LIM-219; TC-PIR-52…TC-PIR-61.

PR #458 by ponkritz.

## v14.2.0 — 2026-11-26

**Changed — capacity and planned figures change for months with planned leave**
- **Leave and holidays come off the capacity when planned** — every leave or holiday Task (your own PTO, sick, unplanned and other leave, your own holiday rows and the shared regional or everyone holidays) now counts by its **actual if recorded, else planned**: Completed Work once booked, the Original Estimate until then (before: your own leave only once booked; shared holidays plan first). So a month with leave planned but not yet booked shows a **lower Capacity** on Time Writing, My dashboard, Team overview, Pulse Check, Capacity and actual and the Monthly pack, and a shared holiday with fewer hours booked than planned counts the booked hours. Common activities keep their plan first. Months whose figures are locked keep their locked figures. Calculation profiles: the deducted Absence bucket and a typed formula's [Absence] follow the rule; the Old Calculation is unchanged (CAP-63, replaces CAP-03; CAP-11, CAP-38).
- **Planned and Actual hours without leave and holidays** — on Time Writing the Planned hours and Actual hours tiles (and their % of capacity) no longer include leave and holidays, which are already taken off the capacity; trainings, other NPRA and common activities stay in (CAP-64, ACT-11). Example, November 2026: 168 h contractual, 88 h leave planned, a 16 h regional holiday, 40 h work planned — Capacity 64 h (was 152 h), Planned 40 h (was 128 h), 63 % (was 84 %).
- **The Capacity tile names what was taken off** — e.g. "168h contractual − 88h leave − 16h holiday · leave and holidays: actual if recorded, else planned"; My dashboard's My hours ⓘ gives the same line (ACT-28).

DF-520, DF-521, LIM-210; TC-CAP-35, TC-ACT-23.

PR #457 by ponkritz.

## v14.1.0 — 2026-11-26

**Added**
- **⚙ Settings on the page** — Time Writing, My Tasks [Board], every Release Details page of a stream, Team overview, My dashboard and Pulse Check have a ⚙ in the top-right page actions that opens "Settings for <page>" in a pop-up: that page's settings as tabs, the same panels as Admin, saved the same way (Save to Git, the same rights and read-only reasons), each tab with Open in Admin → (SET-32). Time Writing and My Tasks [Board]: Month locks, Hour classification, Capacity, Setup per Epic, User Story templates; Team overview and My dashboard: Capacity, Thresholds, Calculation profiles, Table & chart defaults; Pulse Check: Monthly pack, Table & chart defaults (SET-33). A Release Details page shows its own stream: its Stream mapping row, its Release counts (CP, DP, IOCC) and the Release Classification of its bulk creation Epic (SET-34). The ⚙ and each tab are shown only to people whose role may change that setting — in View as, the viewed rights (SET-35).

DF-515…518, SM-310, LIM-205, LIM-206; TC-SET-17…20.

PR #456 by ponkritz.

## v14.0.0 — 2026-11-26

**Changed**
- **Every PI review is headed "Feature Review for PI …"** — each review the app posts to a Feature's Discussion — Review… on PI Review and My PI Review, Edit review…, the Close pop-up and Update review for N… — now starts with **"Feature Review for PI 26.4"** (the reviewed PI, as the Learnings and Struggles headings name it), shown first in the Preview too. Review… asks for a PI with a number; a Feature closed while in no PI gets its review without the heading (PIR-48).
- **Only a headed comment is a PI review, for its PI only** — a comment counts as a review only when it starts with that heading (Azure DevOps formatting, bullets, bold, spaces and a colon after it are fine; the words and a PI number are needed), and only for the PI it names: "Feature Review for PI 26.4" does not count for PI 26.5. PI Review's columns and drawer (**Latest review**, **Not reviewed**), My PI Review's **Reviewed** and "n of m reviewed", Edit review…, the bulk "replace mine" and the PI Review Meeting all follow it; the PI's dates, the Closed Date and the "no dates: every review counts" warning no longer decide (PIR-26 retired). "PI Review starts from" still applies (PIR-49).
- **Breaking: older reviews no longer count** — a review posted without the heading, also one posted since 21 Sep 2026, no longer counts: its Feature shows **Not reviewed** until it is reviewed again (or the line "Feature Review for PI …" is added to it in Azure DevOps). The product owner's decision; the pages say "Only comments headed “Feature Review for PI …” count" where Not reviewed and the review columns are explained. Teams should review those Features again (PIR-50). Major because it changes what the existing review comments mean and how reviews must be written.

DF-510, DF-511, DF-512, DF-318; SM-305, SM-306; LIM-200, LIM-201, LIM-202, LIM-99, LIM-172; TC-PIR-48, TC-PIR-49, TC-PIR-50, TC-PIR-51, TC-PIR-27; PIR-07, PIR-09, PIR-10, PIR-14, PIR-17, PIR-18, PIR-26, PIR-28, PIR-34, PIR-36, PIR-42.

PR #455 by ponkritz.

## v13.2.0 — 2026-11-26

**Added**
- **My templates** — Admin → Feature & PI setup → User Story templates has a **My templates** part for everyone, also Team Members who may only read the shared templates: ＋ New template…, Edit… and Remove… (pop-ups, the same fields as a shared template). They are personal: kept in this browser under your work email, never in Git, a backup or SharePoint, so nobody else sees them (STT-04, STT-05).
- **Start from a template** in the New User Story form and in Your own User Story on New Feature fills the title ({feature} = the Feature's title) and description: the shared templates as before, then yours under **Mine**; in Setup per Epic, your own version also offers Mine (added as a copy). View as never shows or changes personal templates (STT-07).
- My templates are checked when read and saved: sizes, ids, and no text that looks like a PAT or token (STT-06).

DF-505, DF-506, DF-507, DF-508, SM-300, SM-301, LIM-195, LIM-196; TC-STT-04, TC-STT-05, TC-STT-06.

PR #454 by ponkritz.

## v13.1.0 — 2026-11-26

**Changed**
- **One acceptance field in New Feature** — the New Feature form (also from My Tasks [Board] and Create Feature on a DP release row) has one acceptance field, **Acceptance Criteria (Feature DoD) — required**, saved at the top of the Description as "Feature DoD: …" as before. The optional **Acceptance criteria** is gone: the fold under the DoD is now **Description (optional)**, and a new Feature no longer writes the Azure DevOps Acceptance Criteria field — the web app and the desktop app refuse it before anything is sent. A new User Story and Edit of an existing work item keep their Acceptance criteria (BKL-53).

DF-500, SM-295, LIM-180, LIM-190; TC-BKL-42.

PR #453 by ponkritz.

## v13.0.0 — 2026-11-26

**Changed**
- **Admin in seven pages** — Admin goes from eleven pages to seven, in this order: **Overview** (now the page Admin opens on, and the one shown instead of a page you may not see), **Streams** (Stream mapping with each stream's *Epics to match*, Release counts, Bulk creation), **Feature & PI setup** (Setup per Epic, Lists — value lists and team lists in one tab —, User Story templates, PI Review form with the start date), **People & access** (People, Team tree, Role rights with *Access for emails not in Azure DevOps*), **Capacity & time** (Capacity with the Capacity roles, Calculation profiles, Hour classification, Thresholds, Month locks), **Pages & reports** (Menu groups & pages, Monthly pack, Table & chart defaults) and **Data & history** (Git storage, Other views, Connections in Git, Historical hours, Changes, Demo data). Stream options, Epic & Feature setup, PI Review Setup, People & roles, Reports, Data & sharing, Pages & menu and History are gone as pages; what they held is in the new places (SET-26, SET-29).
- **A page for the rights of its sections** — a page is shown when your role holds a right for at least one of its sections, and the other sections are hidden: a Scrum Master set up with only "PI Review: set up the review form" sees Feature & PI setup with the PI Review form only; Latest changes, Changes and Reset synthetic MVP data need *Shared setup in Git* (SET-27).
- **Old places still work** — links, Get started steps, Search settings (old names find the new place; one entry per setting, AR-080) and remembered pages and sections open where the settings live now (SET-28).
- **Moved out** — your own bulk creation Epics are in **My settings → My bulk creation Epics**; **Table & chart defaults** left Look & feel for Admin → Pages & reports (SET-30); the Read-only sources section is gone — each view's work items *By type* are in its Other views row (SET-29). No Git file or stored setting changes.
- **Lists** and **User Story templates** stay visible to everyone, read only without the right, each blocked action with its reason — a Team Member still sees what they hold (SET-31).

DF-450, DF-451, DF-452, SM-260, KB-135, LIM-160, LIM-161, LIM-162; TC-SET-13, TC-SET-14, TC-SET-15, TC-SET-16; SET-31.

PR #452 by ponkritz.

## v12.9.0 — 2026-11-26

**Added**
- **Conduct PI Meeting** — on Data Insights → PI Review the PI Review leads and the PI Review Setup holders build the **PI Review Meeting** presentation of the chosen PI as one self-contained, offline HTML file: a static snapshot (its title names the PI, when it was built and by whom) of the reviews from "PI Review starts from" on, with the slides Title, Summary (and per Epic), one slide per Feature to discuss during the meeting, every other reviewed Feature grouped by Epic, the Features not reviewed, and the Themes — all Learnings, then all Struggles, with their Feature IDs; long lists over several slides; ← / →, Home / End, a slide overview and print at one slide a page. Every value is escaped, people by display name only, no request leaves the file. The build runs in Background jobs; the file is always downloaded, and a copy is saved in the Git data repository under `pi-review/meetings/PI-<pi>/` (not in View as, with sample data, without Git or with a read-only token — the page says why). The new **PI Review Meetings** panel lists the saved meetings with Open and Download (PIR-40…PIR-47).

DF-470…DF-477, SM-270…SM-273, LIM-170…LIM-173; TC-PIR-42…TC-PIR-47.

PR #451 by ponkritz.

## v12.8.0 — 2026-11-26

**Added**
- **Month Task states kept automatically** — after every fetch of the Time Writing connection a background job **Month Task states** (Jobs done) closes your **own** Month Tasks of a month whose Actuals lock has passed (midnight UTC after the lock day, or locked early) or whose Feature is Resolved / Closed / Completed / Done, and your Time Writing story once all its Tasks are Closed; a New Month Task with hours is set Active. The States are read again before writing; never another person's Task, never a Feature closed, nothing with the sample, in View as, without the right or on-premises (ACT-26, ACT-27).
- **Feature set Active with its Time Writing story** — when hours make the Time Writing story Active, a New Feature above it becomes Active too (ACT-25).

**Changed**
- **Hours set Active only from New** — saving hours on a Month Task (Time Writing, Edit form) sets the Task and its Time Writing story Active only when they are still New; a Resolved or Closed item is no longer reopened and the message says so (ACT-24, replaces BKL-41).
- **Features Working on** — the Time Writing card "Tasks" is now "Features Working on": the number of distinct Features holding your Time Writing Task of the month (ACT-23, ACT-22).

DF-480, DF-481, DF-482, DF-483, SM-280, SM-281, LIM-175, LIM-176; TC-ACT-18…TC-ACT-22, TC-BKL-30.

PR #450 by ponkritz.

## v12.7.0 — 2026-11-26

**Changed**
- **Acceptance Criteria (Feature DoD)** — the Feature's Definition of Done is now labelled *Acceptance Criteria (Feature DoD)* in the New Feature form (section 2 and its required field), the Edit form of a Feature, Setup per Epic, Admin → Overview and the messages. Only the label changed: the Description in Azure DevOps still starts "Feature DoD: …", and the Feature setup files are unchanged (BKL-51).

**Added**
- **Priority in New Feature** — section 1 of the New Feature form has a Priority drop-down (1–4, default 2). The value is sent as the Feature's Azure DevOps Priority field (Microsoft.VSTS.Common.Priority) and checked after the Feature is created. Bulk Create Features does not set it (BKL-52).

DF-490, DF-491, SM-285, LIM-180, LIM-181; TC-BKL-40, TC-BKL-41.

PR #449 by ponkritz.

## v12.6.0 — 2026-11-26

**Added**
- **Auto Time Writing US on My Tasks [Board]** — your Time Writing User Stories (the "… - Time Writing" stories holding your month Tasks) have a chip of their own, **Auto Time Writing US**, after User Story and with its count; they are no longer listed or counted under User Story, the chip counts add up to Pending work and the Features tile names them (ATM-31, ATM-05).
- **Expand a Time Writing User Story** — **+** on an Auto Time Writing US row opens its Month Tasks; while it is expanded the story and its Tasks are highlighted (light and dark theme) and the row reads "Auto Time Writing US · expanded" (ATM-32).

DF-495, LIM-185; TC-ATM-24, TC-ATM-25.

PR #448 by ponkritz.

## v12.5.0 — 2026-11-26

**Added**
- **Starter views per role** — admins (Shared setup in Git: Tool Owner and Admin) set up read-only views for access roles in Admin → Data & sharing → Other views → Starter views per role (name, server, project, WIQL query, roles), saved for everyone in Git (`other-views/role-starters.json`, never a PAT). Everyone whose roles include one gets a copy among their own My views at their next start, once on each computer; the copy is theirs: deleted it does not come back, and they keep adding their own. A starter added later arrives at the next start; a starter changed later does not change copies already made (LIM-158). Nothing is copied without a work email (My views says why), in View as or with the sample (SET-21, SET-22, SET-23, SET-24, SET-25).

DF-405, DF-406; SM-243; LIM-158; TC-SET-11, TC-SET-12.

PR #447 by ponkritz.

## v12.4.0 — 2026-11-26

**Changed**
- **Load latest Release Details** — the forced pop-up when the shared Stream mapping in Git changed is now "Load latest Release Details" and loads only the Stream mapping: the custom streams and the connection setup (azure-views.json with its markers and your own Other views), as a background job of that name in Jobs done; the Release Details pages then fetch their data as before. It no longer loads the planning data, roles, Feature setup, on-prem view data or Windchill exports (GIT-36; GIT-29, GIT-30, GIT-31, GIT-33, GIT-35 reworded).
- **Load everything from Git on the Git storage tab** — Admin → Data & sharing has no Load from Git section any more; Load everything from Git is a panel of Git storage and runs as its own background job. The two loads never run at once (GIT-37, GIT-38).

DF-440, DF-441; TC-GIT-28, TC-GIT-29, TC-GIT-31.

PR #446 by ponkritz.

## v12.3.1 — 2026-11-26

**Fixed**
- **Other views no longer change the shared stream mapping without the Tool Owner right** — Use as Time Writing and Keep "…", remove the others are disabled with the reason for everyone but a Tool Owner, and Git storage itself refuses to write the shared setup or delete its data files without “Change the stream mapping” (CON-133; review AR-001, KB-120).
- **Role rights no longer saves an old draft over a newer access.json** — the draft is written over the version it was made from; when someone else saved meanwhile the page says so, Save is refused with a clear message and your draft is kept (CON-132; AR-002, KB-121).
- **One rule on every save of access.json** — the People drawer and the bulk Set access role… now refuse what Role rights refuses: only a Tool Owner changes who holds the stream mapping, one must remain, and you keep “Manage access” (CON-131; AR-003, KB-122).
- **A Deny counts for the Tool Owner** — who holds the stream mapping is worked out from each person's effective rights, so a Deny can no longer leave nobody able to change it (CON-130; AR-004, KB-123).
- **Bulk Set region… / Set role… / Set access role… start with nothing chosen** — Save waits for a value; clearing is its own choice that asks to confirm (CON-135; AR-010, KB-124).
- **Access for emails not in Azure DevOps** — Role rights lists the app access of emails no one in Azure DevOps has, with Remove… (confirmed) and Give access by email… (CON-134; AR-011, KB-125, LIM-15).

DF-420…DF-424, SM-250; TC-CON-90…TC-CON-95.

PR #445 by ponkritz.

**Fixed**
- **The PAT typed for Restore from Git goes to one server only** — Admin → Data & sharing → Shared setup in Git → Views in Git has **Server of this PAT** next to the PAT field; the PAT is used and saved only for that server, and restored connections on other servers stay without a PAT and are named (CON-141, CON-24; KB-131, review AR-005).
- **Edit or Clone onto another server asks for that server's PAT** — the old connection's PAT is never stored for or sent to the new server (CON-142; KB-132, review AR-006).
- **Release naming patterns no longer freeze the page** — patterns are matched in linear time with the same results; a pattern has at most 20 `*`, checked on save and when the shared settings are read (CON-140; KB-130, review AR-007).
- **Shared files above 1 MB load and save** — `history-hours.json` and every other shared file above 1 MB are read raw by their version id, so Historical hours and their saves work again (GIT-40; KB-133, review AR-008).

DF-430…DF-433, SM-255…SM-258 (SM-05, SM-69, SM-79, R-02 updated); TC-CON-100…TC-CON-103, TC-GIT-35…TC-GIT-37.

PR #445 by ponkritz.

**Documentation**
- **Day-to-day demo deck** — `Demand-Planning-Demo-Day-to-Day.html` (repository root): one standalone, offline HTML presentation (26 slides, screenshots of synthetic sample data) for a live hands-on session: setup on each computer, the pages used every week, what a new app version or a new setup in Git looks like, and a hands-on checklist. Open it in a browser; arrow keys to move, F full screen, O overview, N speaker notes.

PR #445 by ponkritz.

## v12.3.0 — 2026-11-26

**Changed**
- **My Tasks [Board]: + to expand** — a Feature (and an item with items under it) opens with a + and closes with a −, in a small box, in place of the ▸ / ▾ arrows (BKL-50).

TC-BKL-39.

PR #444 by ponkritz.

**Added**
- **Resource Mapping tile on Home** — when the On-Demand page named Resource Mapping exists and you may open it, Home shows a tile that opens it (NAV-55).

TC-NAV-55.

PR #444 by ponkritz.

## v12.2.3 — 2026-11-26

**Fixed**
- **"This view could not be drawn. Failed to fetch dynamically imported module …" after a new release** — a page opened in an app that was open across a release no longer blames a loaded work item: it says a newer version was published, and **Load the new version** opens the new build from a fresh address instead of reloading the browser's cached copy, which asked for the old code again (UPD-07).

DF-404; TC-UPD-03.

PR #443 by ponkritz.

## v12.2.2 — 2026-11-26

**Changed**
- **Update review for N…** — in My PI Review, the button in the bar shown when several Features are ticked now reads "Update review for 2…", "Update review for 3…" and so on, in place of "Write review for N…" (PIR-36).
- **Review…** — the review button of a Feature reads "Review…" in place of "Write review…" on PI Review, My PI Review and the drawer; Edit review… is unchanged (PIR-39).

TC-PIR-38, TC-PIR-41.

PR #442 by ponkritz.

## v12.2.1 — 2026-11-26

**Changed**
- **A changed PI review shows its updated date** — after Edit review… or a bulk replace, Date of my review (My PI Review), the review date of PI Review and the comment heads show when the review was updated, with the date it was written in the tooltip; which PI it counts for still goes by the date it was written (PIR-38).

TC-PIR-40.

PR #441 by ponkritz.

## v12.2.0 — 2026-11-26

**Added**
- **Write one review for several Features** — in My PI Review, tick Features (or every row shown with the heading's tick box) and press **Write review for N…** in the bar "N selected · Write review for N… · Clear selection". A Feature you cannot review — your rights, View as, the sample, an on-premises server, or its Discussion not read yet — has its tick box greyed out with the reason. One full-size pop-up names the Features, says how many already have your review of the chosen PI (replaced, as Edit review… does; the others get a new comment) and has the same form, Moves to and Preview, filled in once. Post runs as **one** Background jobs entry "PI review for N Features", one Feature after another; each Discussion is read again just before it is written, so a review that changed meanwhile is never overwritten or posted twice; a failure on one Feature does not stop the others, and the job ends with what was posted, replaced and failed, with the reasons (PIR-36, PIR-37).
- **Tables: a row that cannot be ticked says why** — the shared table selection can disable a row's tick box with its reason; "Select every row shown" skips such rows (UI-31).

DF-400…DF-403, SM-242; TC-PIR-38, TC-PIR-39, TC-UI-27.

PR #440 by ponkritz.

## v12.1.0 — 2026-11-26

**Changed**
- **Load everything from Git runs in the background** — pressing Load everything from Git in the forced pop-up (or Retry) closes it at once and the load runs as the background job "Load everything from Git" in the top bar's Background jobs (Jobs done): running with the part being loaded, then done with what was loaded, or failed naming each part; the app can be used meanwhile. One load at a time; the pop-up stays closed while it runs and comes back in its failed state (what failed, the Git storage setup, Retry) only when it fails. Admin → Data & sharing → Load from Git → Load everything from Git runs the same job. At phone width the Background jobs list opens over the page (GIT-33, GIT-34, GIT-35).

DF-397, DF-398, DF-399; TC-GIT-28, TC-GIT-29, TC-GIT-30.

PR #439 by ponkritz.

## v12.0.1 — 2026-11-26

**Dependencies**
- Updated within the current ranges: @types/react 19.3.0 → 19.3.1 and Electron 44.11.5 → 44.11.6 (with @electron-internal/extract-zip 1.0.9). `pnpm audit`: no known vulnerabilities before or after. oxlint stays at 1.94.0: 1.95.0 adds React rules that flag 11 places in existing code, to be taken up as their own change.

PR #438 by ponkritz.

## v12.0.0 — 2026-11-26

**Changed**
- **Other views are each person's own** — the shared Streams file in Git (`azure-views.json`) now holds the Stream mapping only; every other connection (custom queries, backlog views, background sources) is saved in a file of its creator's own, `other-views/<work email>.json`, with who added it and never a PAT, and only that person sees, edits and fetches it; adding, editing or removing one saves the file at once and the person's other computers follow it (CON-119, CON-120, CON-124).
- **Older shared Other views wait for an admin** — the first start with a Git token that can save moves the Other views of the shared setup to `other-views/unassigned.json` (list first, then the setup; safe when two computers do it at once; an older app writing them back changes nothing); admins see **Unassigned Other views** under Admin → Data & sharing → Other views and **Assign…** each one to a person (CON-121, CON-122, CON-123, SET-20).

**Added**
- **Load everything from Git when the Streams file changed** — a blocking pop-up (no ×, no Escape) whose only action is Load everything from Git, once per change of `azure-views.json` per repository and once for everyone after this release; never in View as, with the sample, without Git or for this computer's own save; it can never be skipped: after a failed load it names what failed and shows the Git storage connection setup (the same form as Admin → Data & sharing → Git storage) inside the pop-up with Retry; during a GitHub outage (every failure a server error or no network) it also offers Continue without loading, until the next start (GIT-29, GIT-30, GIT-31, GIT-32; LIM-155).

DF-392, DF-393, DF-394, DF-395, DF-396; SM-240, SM-241; LIM-153…LIM-157; TC-CON-75…TC-CON-80, TC-GIT-24…TC-GIT-27, TC-SET-10.

PR #437 by ponkritz.

## v11.4.0 — 2026-11-25

**Changed**
- **Month Tasks tick box on every New Feature** — "Create Time Writing month Tasks from the Start date to the Target date" is now offered on every New Feature, not only on a DP release, both under the dates and in the Time Writing (hours) section; ticked by default, unticked on a DP release (BKL-48).
- **Your own User Story (optional)** in New Feature starts collapsed; its heading names the story once a title is typed (BKL-49).

TC-BKL-37, TC-BKL-38.

PR #436 by ponkritz.

## v11.3.0 — 2026-11-25

**Changed**
- **Create Feature on a DP release works like DP Create Features**: the New Feature form opened from one row of Release Details → DP now starts with the DP bulk creation Epic as Parent Epic, the bulk title and detected Release Classification (with its DoD and User Stories), the QE from the QE page as Assigned to, Start date = DRPE Date and Target date = DDT Date (or the columns set in DP bulk creation dates; a missing date is left empty with a note), and the same optional "Create Time Writing month Tasks from the Start date to the Target date" tick box (not ticked: the current month only). Everything can still be changed; a Start date after the Target date is named by the form. Both ways use one set of rules, so the same release gives the same Feature (DPF-17, DPF-18, BKL-23). Other streams' Create Feature is unchanged.

**Added**
- **Sprint from** on each User Story of an Epic's Feature setup — None (default), RPE, PRD, SFV, DT or another DP date column: when a DP release's Feature is made (bulk or Create Feature), the story goes in the current or future Sprint holding that date of the release; without one, or in a past Sprint, it keeps the default Sprint and the row or form says why ("PRD 12 Mar 2026 is in a past Sprint — default Sprint") (EPS-10).

**Fixed**
- In the single New Feature form the Target date box was too narrow at 1440 px and cut the date off; it now spans two columns.
- Create Feature on a DP release did not fill the Start and Target dates or the Parent Epic (KB-110).

DF-390, DF-391, SM-232, LIM-152; TC-DPF-17, TC-DPF-18, TC-EPS-08, TC-EPS-09.

PR #435 by ponkritz.

## v11.2.0 — 2026-11-25

**Added**
- **Delete from a page under Other views** — a view of your own (My views) has **Delete this view…** in its page's ⋯, with a pop-up that names the view and what is and is not deleted; it is the same deletion as My settings → My views, whose row action is now **Delete…** with that pop-up (SET-19). A shared view's page has no delete item for anyone; the Tool Owner's Remove / Delete for everyone stay in Admin (CON-116). A Windchill export under Other views has **Delete this export…** for whoever may import Windchill exports: its files in Git are deleted in one commit, then the export here; blocked in View as, with the sample data, without Git or with a read-only token (CON-118). Afterwards Home opens with a confirmation, also in Background jobs.

DF-380, DF-381, SM-230, SM-231, LIM-150, LIM-151; TC-SET-09 (UAT), TC-CON-72, TC-CON-74.

PR #434 by ponkritz.

## v11.1.0 — 2026-11-25

**Added**
- **Start and Target dates for DP bulk Features** — DP Create Features sets each Feature's Start date from the DRPE Date (RPE) and its Target date from the DDT Date (DT), or from the DP date columns mapped in Admin → Stream options → Bulk creation Epics → DP bulk creation dates (shared, saved straight to Git); the pop-up shows the dates per release, creates a release without a date without it (named on the row) and skips one whose Start date is after its Target date (DPF-13, DPF-14, DPF-15).
- **Optional month Tasks from the Start date in DP bulk creation** — a tick box, not ticked by default, "Create Time Writing month Tasks from the Start date to the Target date": unticked one Task for the current month, as before; ticked one Task per month from the Start date's month to the Target date's month (a Start date in an earlier month, or none, starts at the current month and the row says so), with the months per release and the total shown before Create (DPF-16).

**Changed**
- **Full-size bulk pop-ups** — the DP and IOCC Create Features pop-ups fill the window with a small margin, the page dimmed behind; only the list scrolls, the title and buttons stay in view; the whole screen on a phone (UI-30, UI-STANDARDS §4).

DF-370, DF-371, DF-372, DF-373, SM-220, LIM-140, LIM-141; TC-DPF-12…TC-DPF-16, TC-UI-26.

PR #433 by ponkritz.

## v11.0.0 — 2026-11-25

**Removed**
- **QE Mapping page and its data** — at the product owner's request ("Remove QE Mapping. Re-map it to Resource Mapping.") the QE Mapping page is gone: no menu entry under Data & governance, no Home tile, nothing in the search, no Replace… on it and no area in Role rights. A pin or page count kept from an earlier version is left out (NAV-54). An older `access.json` that lists the QE Mapping area or its action is still read; the keys are ignored (CON-117). A My dashboard block over the QE Mapping stays, says "This block’s data source (QE Mapping) was removed." and offers **Remove block…** (MYD-30). QEM-01…QEM-13, MYD-19, UC-23, UR-18 and SR-22 are retired.

**Changed**
- **The QE comes from an On-Demand page** — DP and IOCC bulk **Create Features** and the DP table's **QE** column take each release's QE from an On-Demand Table page with the same matching as before. In Setup per Epic the DP and IOCC bulk Epics have **QE from page** (the page named Resource Mapping is preselected as the default), **Column with the Platform / Product** and **Column with the QE** (Text, Dropdown or a built-in list's display name), saved by column id. A setup that still names the old QE Mapping columns is kept for older versions and says to choose them again on the page; nothing is guessed (DPF-02, DPF-04, DPF-06, EPS-09).

**Added**
- **Delete qe-mapping.json from Git (Tool Owner, once)** — while the file is in the Git data repository, Admin → Data & sharing → Shared setup in Git shows "qe-mapping.json is no longer used by the app — Delete it from Git": **Download a copy**, then **Delete it from Git…** and a confirmation pop-up (which names any bulk Epic still on the old QE Mapping columns) make one commit that deletes only that file, at the version downloaded. Only the Tool Owner; not in View as, with the synthetic sample or with a read-only token. Its history stays in GitHub (GIT-28).

**Note:** older app versions keep their QE prefill from the old QE Mapping columns until the file is deleted; then they find no file and offer an empty mapping (LIM-130).

DF-360, DF-361, DF-362 (DF-25, DF-95, DF-96, DF-110, DF-260, DF-301 updated); R-40, SM-210, SM-211; LIM-130; TC-NAV-54, TC-CON-73, TC-GIT-23, TC-MYD-15, TC-DPF-02, TC-EPS-07.

PR #432 by ponkritz.

## v10.48.0 — 2026-11-25

**Added**
- **Azure DevOps queries as data sources** — a dashboard block can read the queries the app already reads, with all their columns as fields: each Release Details stream's query, the Tool Validations Tool List and Validation Documents queries and your own My views, from the fetched data (DSH-17; on My dashboard too, MYD-26). Rights follow their pages: Release Details for the streams and Tool Validations, a My view its owner only (DSH-23).
- **＋ Add Azure query…** — a Dashboard page's builders add any other saved query, picked from a connection's project or by its address on a server the app already reads; only the reference (server, project, query id, name) is saved in the dashboard's file in Git, never a PAT or rows; **Remove Azure query…**, and Copy to… takes it along (DSH-18).
- Each viewer reads a saved query **with their own PAT** when the dashboard opens, reads only (the query by id, the field list, the work items in batches); **↻ Refresh Azure queries** reads it again, no polling; a viewer without a PAT or access sees the reason (DSH-19, DSH-22, DSH-23).
- Azure DevOps field types become chart types — numbers, dates, picklists and people as Dropdown-like fields (people by display name, never an email), Tags as Multi-select (DSH-20); at most 5,000 rows and 30 columns, a capped source marked on the block, in ⓘ and in every export (DSH-21).

DF-350…DF-353, SM-200…SM-202, R-33, LIM-120, LIM-121; TC-DSH-17…TC-DSH-23, TC-MYD-11.

PR #431 by ponkritz.

## v10.47.0 — 2026-11-25

**Added**
- **On-Demand page files named after the page** — a page added from this version on (Table, Table + Insights, On-Demand Dashboard, a Tool Validations tab) is kept in the data repository as `on-demand/<name>--<id>.json` (a page of row files: the folder `on-demand/<name>--<id>/`), the name made file-safe and the id staying the page's identity; renaming such a page moves its file or folder in the same commit, and a save made meanwhile by someone else lands in the renamed file (row locks, queued saves and the newer-data check follow the page by its id). Both forms are read; with two copies of a page the newer is shown and flagged. Delete page removes every file of the page (OND-120…OND-125, OND-127, OND-129…OND-131).
- **CoNQ and every existing page keep their file** (`on-demand/<id>.json`) for good: a rename changes only the title inside (OND-133).
- **Dashboard blocks named after the page** — a Dashboard page added from this version on keeps its blocks in `dashboards/<name>--<id>.json`, moved with the page file in the same commit when renamed; existing dashboards keep `dashboards/<id>.json` (OND-134).
- **Delete older copy…** — when a page or its blocks have two copies in Git, the notice (Admin → Pages & menu and the page) offers the Tool Owner to delete the older one after a pop-up listing what is deleted and what stays, in one commit (OND-135).
- **Update marker** — the first page added under its name writes `on-demand/app-update-required.json`, which older app versions show as an error line and which names the oldest version that lists named pages; this version checks it (OND-121, OND-128).

**Known limitation:** app versions before this one do not list the pages added under a name; existing pages are untouched. Update every app (LIM-115).

DF-340…DF-346, R-31, R-32, SM-195…SM-197, LIM-115, LIM-116; TC-OND-120…TC-OND-126, TC-OND-128, TC-OND-129, TC-OND-131…TC-OND-137.

PR #430 by ponkritz.

## v10.46.0 — 2026-11-25

**Changed**
- **PI Review reads your own Features' Discussions when it opens** (product owner, 25 Nov 2026: "Should the PI Review page read your own Features' Discussions when it opens, so Edit review… shows straight away?" — "Yes") — when PI Review opens, and when you choose another PI, the Discussions of the Features assigned to you in that PI (by your work email, else your name, as My PI Review) are read the same way My PI Review reads them (3 at a time, slowing down when Azure DevOps asks, only comments from "PI Review starts from"), so **Edit review…** shows on your reviewed Features without opening them; the table's status line says "Reading your n Features’ Discussions…" meanwhile. Other people's Features are still read only in the drawer or with ↻ Read all Discussions; nothing is read by itself with the synthetic sample, without a PAT or in View as. A Discussion is read once per page load: the drawer, Read all Discussions and Write review… reuse a read done or in progress (PIR-35, PIR-34, PIR-17).

DF-337; SM-194; LIM-113; TC-PIR-37.

PR #429 by ponkritz.

## v10.45.0 — 2026-11-25

**Added**
- **Built-in lists: the QE list from Azure DevOps** — a team list holds the members of an Azure DevOps team (display names and Azure DevOps identity ids — no emails), shared in Git as shared-lists.json (queued and merged, read strictly, newer data loaded quietly) and managed in Admin → Epic & Feature setup → Value lists → Team lists from Azure DevOps: ＋ New list… reads the team, ↻ Refresh… reads it again with your own PAT (read only, nothing written to Azure DevOps) and shows who is added, removed and renamed before Save to Git, and every list keeps a log (LST-01…LST-07, LST-13, LST-14).
- **Column types "Dropdown (built-in list)" and "Multi-select (built-in list)"** — an On-Demand column takes its choices from a team list or a Value list; a row keeps the name and, for a person, the Azure DevOps identity id as a stable key, so a renamed person keeps their rows; two people with the same name stay two, shown as "Name (#3f2a)" and a person who left is kept and marked "not in the list". Filters, Insights, Replace… and the bulk upload's Excel template follow the list as it is now (LST-08…LST-11, LST-15, OND-05).
- **New permission "Manage built-in lists"** (permissions 9) for Tool Owner, Admin and Scrum Master; co-owners of On-Demand pages create and refresh lists too; everyone else sees them read only with the reason (CON-115, LST-12).

DF-329, DF-330, DF-331, SM-188, SM-189, R-24, LIM-105, LIM-106; TC-LST-01…TC-LST-11.

PR #427 by ponkritz.

## v10.44.0 — 2026-11-25

**New**
- **PI Review starts from 21 September 2026** (product owner, 25 Nov 2026: "Let's do the read discussions from 26.4, older PIs don't show [as an] option. Date filter is set to 21-September-2026") — PI Review and My PI Review offer only the PIs that had not ended by the date (by their Azure DevOps dates, else their number; PI 26.4 is the first), a remembered older PI falls back to the current one, comments before the date are ignored when the Discussions are read (the columns, the latest review, Reviewed and the prefill use only the later ones), and the next PI is never suggested before it. The date is shared in `pi-review-form.json` and changed on Admin → PI Review Setup with **Edit start date…** (PIR-33; PIR-02, PIR-05, PIR-07, PIR-19, PIR-25, PIR-26, PIR-29).
- **Edit review… in My PI Review and on PI Review** (product owner, 25 Nov 2026: "if it is already written, give me a provision to edit it. In My PI Review"; then "Edit Review on both PI Review page + My PI Review page") — on PI Review in a Feature's row and its drawer, by the same rule; — your own newest review that counts for the chosen PI can be changed in place: the same form, prefilled; saving replaces that same comment in Azure DevOps (its date kept), as a Background jobs entry "Edit review · #id", audited and read back; a refused edit offers **Post as a new review instead**. Only the author's own review; the web app and the desktop proxy accept the update only as a PI review with the same HTML allowlist (PIR-34, PIR-17, IF-02).

**Changed**
- LIM-94: a review can now be edited by its author in My PI Review; the update call is an assumption recorded there.

DF-335, DF-336; SM-192, SM-193, R-22, R-23; LIM-94, LIM-112; TC-PIR-34, TC-PIR-35 (UAT), TC-PIR-36, TC-PIR-06, TC-PIR-27.

PR #426 by ponkritz.

## v10.43.0 — 2026-11-25

**Changed**
- **Closed groups are left out of Export, select all and Previous / Next** — on a grouped table (the On-Demand Table pages), Export, "Select every row shown" and the row drawer's Previous / Next (also when opened with a row's Edit button) act only on the rows you see: rows inside a closed group are left out until you open it, and Export says so — "Exports the 4 rows shown (3 rows in closed groups left out)"; the row count still counts every matching row (UI-29, UI-25, OND-132; product owner, 2026-11-25).

DF-324; TC-UI-25, TC-OND-103.

PR #425 by ponkritz.

## v10.42.0 — 2026-11-25

**Added**
- **Pivot table with nested rows and columns** — the chart type Summary table is now called **Pivot table** (on the Insights tab and On-Demand Dashboard pages): **Rows** by up to 3 fields and **Columns** by up to 2, each added with **＋ then by** and moved with ↑ ↓ or removed with ✕ on the Data tab (e.g. Epic → Feature → State down, Stream → Month across). Every group has a **subtotal** on its own line and every outer column a **Subtotal** column, with the Total row and column; every measure works at every level — an Average or a Distinct count of a group is worked out from its rows, never by adding up its cells; a Multi-select counts in each of its values; Date fields follow Group dates by (CHT-74, CHT-75, CHT-76, CHT-78).
- **Open and close groups** with ▸ / ▾, **Collapse all** and **Expand all** — for you and this visit only; the first 10 outer rows with **Show all**; at most 2,000 numbers drawn at once, said under the table (CHT-77, CHT-81, CHT-82).
- **Rows behind any number** — a cell, a subtotal or a total — with every group filter applied, and **Export** (Excel / CSV) of a flat table: one column per row field, a Line column marking Subtotal and Total, one column per column combination (CHT-80).
- Stored additively (`rows2`, `rows3`, `second2`): a one-level table and every older file stay as they are; an older app version shows a nested table as its outer row and column field and drops the inner ones if it saves the page (CHT-79, LIM-104).
- **Value name** on the Data tab: the chart's value is named by it, else by the title typed on the value axis, else by the measure — the same in the legend, Table view, data table, tooltips, data labels, table headings, Rows behind and Export (CHT-83, KB-101).

**Fixed**
- **A Git save that got no answer or a server error** ("Failed to fetch", HTTP 500) is tried once more by itself and then said in plain words — "GitHub could not be reached (network, VPN or proxy) …" or "GitHub had a problem saving … press Retry in a minute", with the file's size and, for a large page, Convert to row files; the change is kept and Retry saves it (GIT-27, KB-100).

DF-325, DF-326, DF-327, DF-328, SM-187; TC-CHT-60…TC-CHT-72, TC-GIT-21, TC-GIT-22.

PR #424 by ponkritz.

## v10.41.0 — 2026-11-25

**Added**
- **Group by and Filter by column on the On-Demand Table pages** — the table of an On-Demand Table page offers **Group by** a column and **then by** up to four levels (each group with ▸ / ▾, its column, value and row count, "(blank)" last; a Multi-select row under each of its options), **Expand all** / **Collapse all** (each greyed out when there is nothing to do) and **Filter by column** (contains in any case, or a pick list for a Dropdown or Multi-select column) together with the search, with the count of the rows left; the row drawer, Export (the filtered rows in the order of the groups), the row locks and the sticky scroll bar work on the grouped rows (UI-25, UI-26, UI-27, OND-132; UI-STANDARDS §5, approved by the product owner on 2026-11-25).
- **Grouping and filters in the table's view** — your own grouping and filters are kept for you; the Tool Owner's **Save view for everyone** now opens a pop-up naming what is saved, with **Start collapsed**; Reset layout goes back to the view for everyone, and views saved before keep working (UI-28). Built once in the shared table: other tables follow (LIM-103).

DF-323, DF-324, SM-186, LIM-103; TC-UI-20…TC-UI-24, TC-OND-103.

PR #423 by ponkritz.

## v10.40.0 — 2026-11-25

**Added**
- **Wide tables keep their horizontal scroll bar above the footer** — a table wider than the page (PI Review with many columns, On-Demand, Tool Validations, Release Details, every table on the shared table) shows a horizontal scroll bar at the bottom of the screen, right above the footer, until you reach the table's end, so you can scroll sideways without scrolling down first; the bar and the table move together (drag, trackpad, Shift + wheel, keyboard) and it follows hidden columns, Wrap text, density, the window and the side menu (UI-24; UI-STANDARDS §5, approved by the product owner on 2026-11-25).

DF-321, LIM-102; TC-UI-18, TC-UI-19.

PR #422 by ponkritz.

## v10.39.0 — 2026-11-25

**Changed**
- **The next PI always from today's PI** (product owner, 25 Nov 2026) — Moves to in Write review… (PI Review, My PI Review) and the Close pop-up is now the PI that starts next after the PI whose Azure DevOps dates hold **today** (UTC), whatever PI is reviewed: a Feature of PI 26.4 reviewed on 10 Jan 2027, in PI 27.1, gets PI 27.2; reviewed during PI 26.4, PI 27.1. When no PI is dated over today (or two are), the form **warns** and uses the next undated PI by number after the last PI that ended, else the year rollover; the PIs-per-year inference and the year rollover stay (PIR-25).
- **Move to next PI = No hides Moves to and the Reason** ("When I select No, it should not show the next PI") — both appear with Yes; a reason typed is kept but posted only with Yes; the comment still names the next PI ("Whether the feature needs to be shifted to PI 27.1 : No") (PIR-13, PIR-20).
- **A clean review form** ("Minimize the text … Keep the form clean") — what posting does, the pre-selected answer and each field's help are behind **ⓘ How to fill in**, the Preview's explanation behind its ⓘ, the source of Moves to behind the ⓘ beside it with one short line or warning under the field; labels, errors and the read-back problems stay visible, the pre-selected No stays checked on the form (PIR-32, PIR-18).

**Fixed**
- **PI names of real iteration trees** — names such as "PI.25.1", "PI 25.1" with a non-breaking space, "PI 25.1 (Jan–Mar)", PIs under a year folder or in several team subtrees, and Sprints named "PI 26.2.1" were listed as "Left out (no PI number in the name)", so the dates were not used; they are now read, one PI per number, and the left-out list names at most five (PIR-25, KB-97).
- **Hand-written reviews** — "Whether the Feature needs to be shifted to PI.26.4 - Yes …" is read as the Move question, "Nil" as none, and "Learning-good exposure, Struggle-long list CRs" as Learnings and Struggles (PIR-12, KB-98).
- **ⓘ in pop-ups** opened behind the pop-up; it now opens above it (KB-99).

**Backlog**
- PI Review Discussions stored in Git — parked by the product owner (OI-19).

DF-315, DF-320, SM-185; KB-97, KB-98, KB-99, LIM-100, LIM-101, OI-19; TC-PIR-12, TC-PIR-14, TC-PIR-16, TC-PIR-18, TC-PIR-25, TC-PIR-28, TC-PIR-32, TC-PIR-33.

PR #421 by ponkritz.

## v10.38.0 — 2026-11-25

**Changed**
- **QMS-0025 in My Work, Backlog Health in Data & governance** — as the product owner asked, the Time Writing backlog (QMS-0025) is now the last entry of **My Work** and **Backlog Health** sits in **Data & governance**, right before Documentation; the Home tiles follow (My Work ends with QMS-0025; the Snapshots & Documents tile lists Snapshots, Backlog Health and Documentation). The **I&D Board** heading and tile, left without a page, are no longer shown; a page a Tool Owner added to I&D Board keeps its group and co-owners, and the heading comes back while it holds one. A remembered collapsed I&D Board heading is forgotten. **Who sees each page is unchanged**: each keeps its own access area (access.json unchanged); no heading, page, tile or role-rights label is renamed (NAV-53, NAV-17, NAV-42, CON-33, CON-40, CON-42, PGB-02).

DF-319, SM-184; TC-NAV-53.

PR #420 by ponkritz.

## v10.37.1 — 2026-11-25

**Fixed**
- **The next PI after the last PI of a year** — Moves to in Write review… and the Close pop-up gave PI 26.5 after PI 26.4; it now gives **PI 27.1** (PI 2026.4 → PI 2027.1). The next PI is still the PI that starts next by the Azure DevOps iteration dates, future PIs included; a reviewed PI without dates takes the period of the PI covering today; with no later dated PI, the next PI by number in the iteration tree; with nothing later known, the PI number with the year rollover (4 PIs a year unless a higher number is seen; mid-year PI 26.2 → PI 26.3). "PI26.4" is read as a PI, and a PI name without a number is named in the note under Moves to (PIR-25, PIR-13, ATM-30).

DF-315; KB-96, LIM-100; TC-PIR-13, TC-PIR-25, TC-PIR-32.

PR #419 by ponkritz.

## v10.37.0 — 2026-11-25

**Changed**
- **PI Review Setup** — the PI Review form setup is now a page of its own, **Admin → PI Review Setup**, right after Epic & Feature setup in the Admin menu: the summary of the form in use, **Edit form…** with the shared column editor, **Save to Git**, the notices and the read-only state with its reason. The page — in the menu, Search settings (Ctrl K) and the Home page's Admin links — is shown **only to people with "PI Review: set up the review form"** (Scrum Master and Tool Owner by default; Role rights decide); anyone else asking for it by a remembered page or an old link gets Admin → Streams, and everyone else's reviews simply follow the form. **Epic & Feature setup** is back to its three sections (Setup per Epic, Value lists, User Story templates). The "newer data in Git" notice for `pi-review-form.json` shows on the new page; everywhere else the newer form is loaded quietly. A link to the former section opens the page (PIR-29, PIR-31, PIR-19, SET-15; PIR-23 retired).

**Added**
- **⚙ PI Review Setup** — an icon button at the end of the page actions of **My PI Review** and **PI Review** opens PI Review Setup. It is shown exactly when the page is in your menu — also in View as, by the viewed role, with the page then read only — and replaces PI Review's **Form setup** button (PIR-30, CON-114).
- **UI standard** — ⚙ is the symbol for "open the setup of this page" in the page actions (UI-STANDARDS §6, approved by the product owner on 2026-11-25).

TC-PIR-30, TC-PIR-31 (UAT), TC-PIR-22, TC-PIR-23, TC-PIR-24, TC-CON-71, TC-SET-06.

PR #418 by ponkritz.

## v10.36.0 — 2026-11-25

**Changed**
- **My PI Review: Reviewed for the chosen PI** — a review counts as Reviewed for the PI chosen in the PI filter when its headings name that PI, or — without a PI in them — when it is dated within that PI's dates in Azure DevOps (its own, else its Sprints'; UTC), or when the Feature is Closed and the review is dated on or after its Closed Date ("At close"). A review written for another PI shows Not reviewed with "Last review {date} ({PI})"; choosing another PI recomputes the column; without dates every review counts and the page says so. Write review… still starts from the latest review and says when it was written for another PI (PIR-26, PIR-17, PIR-24, PIR-13).
- **The PI review as a nested bullet list** — the comment is posted the way the product owner writes it: each heading a bullet with the lines typed as bullets under it (numbered lines as a numbered list), the choices on one bullet, the Move reason under its bullet. It is sent as HTML built by the app — every text escaped, only its own list tags — which the web app and the desktop proxy check before sending; the Preview shows the list as it will look, and hand-written comments in this layout are read back too (PIR-14).
- **The reviewed PI in the headings** — "Learnings of PI 26.4:" and "Struggles of PI 26.4:" name the PI chosen on the page (in the Close pop-up the Feature's own PI); the form setup offers {REVIEWED PI} for any heading, and setups saved before keep their headings. PI Review reads the PI back into a new Reviewed PI column, also exported (PIR-28, PIR-21, PIR-09).

**Added**
- **No learnings or struggles** — a tick box (not ticked) in Write review… and the Close pop-up's review sets both to "None", greys both boxes out and writes "None" under both headings; unticking brings back what was typed. With one of the two removed from the form setup it sets only the other, saying so (PIR-27).

DF-317, DF-318, SM-183, R-22; LIM-98, LIM-99; TC-PIR-13, TC-PIR-16, TC-PIR-27, TC-PIR-28, TC-PIR-29.

PR #417 by ponkritz.

## v10.35.0 — 2026-11-25

**Added**
- **My PI Review: Person and PI filters** — one filter row with **PI** (the current PI first, the list of PI Review) and **Person** (Me by default), and **Reset filters**. A lead with "PI Review: post the review of a Feature" can choose another person and sees only that person's Features (their Assigned To, matched by work email where known) with their review status; for everyone else Person is disabled with the reason. Write review… keeps its posting rights (PIR-24, PIR-17, CON-113).

**Changed**
- **The next PI from Azure DevOps by its dates** — Moves to in the review form (PI Review, My PI Review, the Close pop-up) is the PI that starts first after the reviewed PI ends, by the iteration tree's dates (a PI without dates takes its Sprints' span; overlapping PIs: the earliest start after the reviewed PI's start); without usable dates the PI number as before. The form says which source it used, and the PI can still be changed (PIR-25, PIR-13, PIR-18).

DF-315, DF-316, SM-182, LIM-97; TC-PIR-25, TC-PIR-26 (UAT), TC-PIR-17.

PR #416 by ponkritz.

## v10.34.0 — 2026-11-25

**Added**
- **PI Review form setup** — the Scrum Master and the Tool Owner change the review form in the app (Admin → Epic & Feature setup → PI Review form, or Form setup on PI Review): add, remove and reorder fields; each field's label, the heading written in the comment, type (Long text or Dropdown) and options, required, default and help. Shared in Git as pi-review-form.json, queued and merged like the other shared setup, read strictly and picked up as newer data; without it the built-in form applies. Move to next PI keeps its behaviour (Yes / No, the next PI, the reason) and stays No by default unless changed (PIR-19, PIR-22).
- **The review follows the setup** — Write review…, My PI Review and the Close pop-up show its fields; the comment writes its headings; PI Review reads them, still reads the built-in headings and the earlier formats, and shows each added field as a column of its own (PIR-20).
- **Checks before saving** — empty, duplicate or colliding headings (one already read as another field) are refused, and a review written with the form must read back exactly (PIR-21).
- **New permission "PI Review: set up the review form"** (permissions 8) for Scrum Master and Tool Owner; everyone else sees the setup read only with the reason, as in View as, with sample data and without Git (CON-114, PIR-23, CON-94).

**Changed**
- **One column editor** — the On-Demand pages' Set up columns and the PI Review form setup share one editor, so a change in one place changes both; the On-Demand dialog works and reads as before (OND-05, OND-06, PIR-22).

DF-313, DF-314, R-23, SM-181, LIM-96; TC-PIR-19…TC-PIR-24, TC-CON-71.

PR #415 by ponkritz.

## v10.33.0 — 2026-11-25

**Added**
- **Write the PI review in the app** — **Write review…** in PI Review's Feature drawer and in each row opens a form with dedicated paragraphs: Learnings, Struggles, Move to next PI (Yes / No, No pre-selected; the PI it moves to filled in as the next PI; an optional reason), "Advise to discuss the Feature during the Review meeting?" (Discuss during Meeting / Offline Review) and Additional Remarks. It starts from the Feature's latest review, shows a Preview of the exact comment, asks to confirm and posts it as a new comment in the Feature's Discussion with your own PAT (dev.azure.com only); the result is in Background jobs ("Post review · #id"), audited, and the Discussion is read again. A correction is a new review (PIR-13, PIR-01, IF-02).
- **The standard review comment** — plain lines PI Review reads back exactly ("Learnings :", "Struggles :", "Whether the feature needs to be shifted to PI 26.5 : Yes - …", "Advise to discuss … : …", "Additional Remarks :"), sent as escaped text, with a footer line the split ignores; a line that would be read back into another column is refused before posting (PIR-14).
- **Review mode and Additional Remarks** — two more headings read from the latest comment, as two more columns (sortable, exported), a Review mode filter and in the drawer's Latest comment (PIR-15).
- **Assigned to filter** on PI Review, and the search now covers every column shown (PIR-16).
- **My Work → My PI Review** — your Features of a PI with whether you have written their review and when, and Write review… (PIR-17, NAV-17).
- **The review when closing a Feature** — the Close pop-up asks the review of the one Feature being closed (Move pre-selected No, the advice required) and posts it before closing; a failed post closes nothing and offers Close without the review (PIR-18).
- **New permission "PI Review: post the review of a Feature"** (permissions 7) for the leads — Tool Owner, Admin, People Manager by default; a Feature's own assignee posts its review with "Add a comment"; everyone else is read only (CON-113, CON-94).

**Changed**
- UI-STANDARDS §12: Move to next PI = No pre-selected in the review form, an exception approved by the product owner.

DF-310, DF-311, DF-312, R-22, SM-180, LIM-94, LIM-95; TC-PIR-13…TC-PIR-18, TC-CON-70.

PR #414 by ponkritz.

## v10.32.0 — 2026-11-25

**Added**
- **Download Excel template… on On-Demand table pages** — the page's ⋯ menu on CoNQ and every Table and Table + Insights page gives an Excel file of the page, with the rows shown (their Row IDs, to change them) or empty (to add rows): one sheet named after the page, Row ID first, the columns in order, required columns highlighted (OND-103), with Excel data validation — drop-down lists for Dropdown and Multi-select columns (long lists on a hidden "Lists" sheet), date and number checks, text lengths and an input message per column; in a Multi-select several values are typed separated by ";" (OND-104).
- **Upload Excel… — add and update rows in one go** — the filled template (.xlsx or CSV) is read in the browser and matched by column name; rows with a Row ID update that row, rows without one are added, a Row ID not on the page is an error "Row not found". The preview shows "N added · N updated · N unchanged · N with errors", the ignored and missing columns and the first rows with their changes or errors, with an error report (CSV) (OND-105).
- **Save to Git** saves only the valid rows as one change (one commit on a page of row files), each added or updated row with a History entry "Bulk upload from {file}"; rows someone else is editing are skipped and counted, hidden rows can be updated by their ID; the result is in Background jobs (OND-106, OND-21).
- **Rights and limits** — Upload Excel… needs the right to edit the page's rows and is greyed out with the reason without Git storage that can save, in Sample, with View as or without the right; at most 10 MB, 5,000 rows read and 2,000 rows added or updated per upload (OND-107). Text starting with = + - @ is stored with an apostrophe first, so it never runs as a formula (OND-108).

DF-307, DF-308; SM-179; LIM-92; TC-OND-99, TC-OND-100, TC-OND-101, TC-OND-102.

PR #413 by ponkritz.

## v10.31.0 — 2026-11-25

- **PI Review reads the team's two review formats** (PIR-12). "Learnings : / Struggles :" and "Learnings of the Feature / Struggles of the Feature" are split, with sub-points as bullets, numbers or one per line. The question "Whether the feature needs to be shifted to PI 26.4" is the Move heading for any PI number, and its answer (next line, after a colon or dash, or after a space when it starts with Yes / No / Partly) is shown with the PI, e.g. "Yes — two stories left · to PI 26.4".

PR #412 by ponkritz.

## v10.30.0 — 2026-11-25

**Added**
- **PI Review: more heading styles.** The latest comment is also split by synonyms of the three headings. Struggles: Challenges, Issues, Problems, Blockers, Impediments, Risks, Pain points, What went wrong, What didn't go well. Learnings: Lessons, Lessons learnt / learned, Takeaways, What went well, Went well, Improvements, Improve, Next time. Move to Next PI: Spill over, Carry over, Next PI, Moving to next PI, Continue in next PI. The placement rules stay the same, and a dash with a space now works too. Inline forms like "struggle – …", "learning - …" and "lesson: …" also count. A plain sentence without a colon or a dash is still not a heading (PIR-08).
- **Suggested from keywords.** When the newest comment has no heading at all, its sentences are suggested for Struggles, Learnings and Move to Next PI by a built-in keyword list (blocked, delayed, risk… · learned, next time, went well… · carry over, next PI, spill over…). Whole words only, and "no blockers" or "not blocked" are not taken. A sentence with words of two columns goes to both. A suggested Move gets Yes / No / Partly only when the sentence says so right after the phrase (PIR-11).
- **Marked as suggested.** A suggested cell shows "(suggested)" before its text in italics, with the tooltip "Suggested from keywords, not headings". The drawer's Latest comment says "Suggested from keywords". Export adds the column **Split from** (Headings, Keywords or None). Nothing is stored, as before (PIR-09, PIR-10, PIR-11).

DF-303, DF-306; SM-177; LIM-89, LIM-91; TC-PIR-08, TC-PIR-10, TC-PIR-11 (UAT).

PR #411 by ponkritz.

## v10.29.0 — 2026-11-25

**Added**
- **Remove or delete a shared view for everyone** (Tool Owner): Admin → Data & sharing → Other views, ⋯ of a shared view → **Remove for everyone…** or **Delete for everyone…**. A confirmation says whom it affects (everyone who uses the shared setup in Git) and, for Delete, which data files in Git are deleted; a backup of the view's definition (never a PAT) is saved to Git first and a removal marker is written to `azure-views-removed.json` (CON-109, CON-110).
- **Git wins for removed shared views**: at their next start every browser and desktop app removes a view the Tool Owner removed — also when it was changed there — once, with its saved data, and shows "The Tool Owner removed N shared views: …"; My views and PATs are never touched, and no computer adds it back from the shared setup or its on-prem data, or merges it back into Git (CON-111, CON-110, CON-98, SET-17). The first sync from another repository still changes nothing (GIT-26).
- **Removed connections** lists the views removed for everyone first, with who removed them; **Restore** takes the marker away so the view comes back for everyone (CON-112, CON-99).

**Fixed**
- A shared view removed in Other views came back at the next start, from the shared setup in Git, from another computer's save or from its on-prem data in Git (KB-95).

DF-304, DF-305, R-21, SM-178, LIM-90; TC-CON-68 (UAT), TC-CON-69.

PR #410 by ponkritz.

## v10.28.0 — 2026-11-25

**Added**
- **PI Review: the latest comment in five columns** — once a Feature's Discussion is read (in the drawer or with ↻ Read all Discussions), the Features table shows its newest comment by date and time, whoever wrote it: **Date and Time of Comment** (your time zone), the whole **Comment**, and the text after its **Struggles**, **Learnings** and **Move to Next PI** headings; "—" with a hint until the Discussion is read (PIR-07, PIR-09).
- **Split by headings** — a heading counts at the start of a line (after an optional bullet, number, # or bold) followed by a colon, a dash and a space or the line end, or inside a line followed by a colon; case ignored, singular or plural, "Move to next PI", "Moved to next PI", "Move to the next PI" and "Next PI"; a heading word in a sentence is not taken; a comment without the headings fills Date and Comment only. A Move text starting with Yes, No or Partly (Y / N) shows as "Yes — waiting for vendor" (PIR-08).
- **Sort, filter and export** — the five columns sort, the search covers the comment, a **Move to next PI** filter (Yes, No, Partly, Other text, Not given, Discussion not read) uses the normalized value, and Export carries the five columns; one line per cell with the whole text in the tooltip (PIR-09).
- **Latest comment in the drawer** — the Feature drawer shows the newest comment's author, date and its Struggles, Learnings and Move to Next PI above the Discussion. Nothing is stored: read only, in memory, as in release 1 (PIR-10).

DF-303; SM-177, R-05; LIM-89; TC-PIR-07…09.

PR #409 by ponkritz.

## v10.27.0 — 2026-11-25

**Added**
- **Replace… on QE Mapping** — when a QE leaves and their releases go to one person, **Replace…** in the QE Mapping toolbar replaces one value of a column with another in every row of the tab: pick the Column (the QE column of the Feature setup is chosen for you), Find (the column's values with their row counts, or one typed) and Replace with; the preview says "N rows will change" with the first rows (old → new), and **Replace** saves the QE Mapping to Git at once, the commit naming the change. A cell matches only as a whole, ignoring case and the spaces around it (QEM-13).
- **Replace… on On-Demand table pages** — the same pop-up in the ⋯ menu of CoNQ and every Table and Table + Insights page, for Text, Long text, Dropdown (its options only) and Multi-select columns (OND-100). Saved at once through the queued, merged save (a page of row files: every changed row file in one commit), its result in Background jobs; every changed row gets a History entry "Replaced “X” with “Y” in {column}"; hidden rows are not changed and rows someone else is editing are skipped and counted (OND-101, OND-21).
- **Rights** — Replace… needs the right to edit the page (the QE Mapping, or the page's rows) and is greyed out with the reason without Git storage that can save, with the sample, while viewing as someone else or without the right (OND-102, QEM-13).

DF-301, DF-302; LIM-88; TC-QEM-10, TC-OND-98.

PR #408 by ponkritz.

## v10.26.0 — 2026-11-24

**Added**
- **PI Review: read-only Discussions per Feature** — Data Insights → PI Review replaces its placeholder (UX-81) with a PI picker (the current PI by the Sprint dates in UTC, nothing chosen when two PIs overlap, the latest PI with Features when the iterations cannot be read; remembered in this browser), the PI's Features (Removed and absence-Epic Features left out; optional "Also Features with User Stories in this PI") with Epic and State filters, search and Export, and a Feature drawer that reads its whole Discussion as plain text (PIR-01…PIR-05; UC-40, UR-37, SR-44).
- **↻ Read all Discussions** — reads every Feature's Discussion as a background job, 3 at a time, waiting for Azure DevOps when it answers 429 and stopping with "x of n read" when it keeps doing so; read with your own PAT, kept in memory only (PIR-06).

**Changed**
- **All comment pages** — the Edit form's Discussion and PI Review read every page of comments (up to 1,000) with the continuation token; mentions show as @Name and images as [image] (BKL-20, PIR-05). The desktop proxy accepts the page token on the comments read only, at most 2,048 characters, URL-encoded on the fixed address (DSK-11).

DF-298, DF-299, DF-300; R-20, SM-175, SM-176; LIM-83, LIM-87; TC-PIR-01…06.

PR #407 by ponkritz.

## v10.25.1 — 2026-11-24

**Documentation**
- **User guide: What's new — 24 November 2026** — `docs/USER-GUIDE.md` has a new chapter after Contents that explains the changes of v10.18.1 to v10.25.0 for users, by area (Tool Validations, Release pages, Bulk creation Epics and Admin, Windchill export pages, CP): what each does, where to find it, the steps and any one-time setup. Shown on the Documentation page. Nothing in the app changes (DOC-12).

PR #406 by ponkritz.

## v10.25.0 — 2026-11-24

- **CP: Selected month / All months** (QV-72). The CP Release page has the same toggle as the other Release pages: All months lists every release container with a QA/QE signature in any month; the counts, Pulse Check and the Monthly pack stay the header month's.

PR #405 by ponkritz.

- **Windchill export pages: ⋯ → Upload latest export…** (CON-108). An existing Windchill export page (S&S IT, ECP, …) takes a newer CSV export from its ⋯ menu; the page, its name and its setup stay, and the import is listed in Background jobs. The ↻ button still does the same.

PR #405 by ponkritz.

## v10.24.0 — 2026-11-24

**Changed**
- **Tool Validations: Tool List [TFS] and Validation Documents [TFS] tabs** — the Azure tab gives way to two tabs after Master list, each with one table of its query's rows and every column in SELECT order: **Tool List [TFS]** (the Tools query) and **Validation Documents [TFS]** (with two queries: every document with Tool, Parent ID and Tool List (Azure), retired Parents read by ID). The **Releases** table is removed, and with it Show: {month} / All months on this page; with one query only Tool List [TFS] is shown. A tab remembered as Azure opens Tool List [TFS] (TVL-14, TVL-31).
- **Tool Validations counts from the master list** — the Master list cards (Validations in {Month}, Completed validations, Supported validations), Pulse Check, the Monthly pack and the cumulative chart count the master list's tools by their Current Month Status, with one shared rule; Pulse Check's Tool Validations quadrant lists those tools with name, version, ID and status (TVL-22, TVL-36).

**Added**
- **Master list: ID, Used by, Validated and Type** — from the Tool List [TFS] query: the work item ID and its Source, State and Type columns, guessed by column name and editable in Setup → Edit mapping…, kept in tool-validations.json and locked like the other Azure DevOps values (TVL-34).
- **Master list: Current Month Status** — Completed (completion date in the header month), Supported (a document with a Quality signature in the month) or Completed, Supported as two pills, else blank; also on the Expiry list, sortable, filterable and exported (TVL-35).

DF-296, DF-297, SM-174, LIM-81, LIM-82; TC-TVL-32, TC-TVL-33, TC-TVL-09, TC-TVL-18, TC-TVL-28, TC-QV-43. A deliberate exception to UI-STANDARDS §10 (1) and (3): the Tool Validations page has no Releases table and no Show.

PR #404 by ponkritz.

## v10.23.0 — 2026-11-24

- **Release pages: a Selected month / All months toggle** (QV-71). DP, IOCC, Content, Tool Validations, S&S IT, ECP, the Windchill pages and custom streams show the period as a toggle **Selected month | All months** instead of a drop-down that repeated the month already shown in the top bar.

PR #403 by ponkritz.

## v10.22.0 — 2026-11-24

**Changed**
- **Tool Validations: tools from Azure DevOps are validated on their completion date** — a tool of the Tool Validations query (or of another Azure DevOps query) now takes as its validation date the **completion date** chosen in Stream mapping → Tool Validations queries (Changed Date by default), unless its source's field mapping names another Validation date field; its due date is that date **+ 24 months** (default) unless the query gives a validity period or a due date. The Master list and the Expiry list show "(completion date)" and "completion date + 24 months (default)"; the source's tab and the dashboard field Due date from say the same. The guess for an Azure DevOps source's Validation date is now the completion date (it was Author Approval Date), and the mapping pop-up offers "None — the completion date"; a mapping saved before with Author Approval Date is kept — pick Completion date in Setup → Edit mapping… to use it (TVL-29, TVL-06, TVL-07, TVL-20).
- **Tool Validations: tools from Azure DevOps are changed there** — on the Master list, **Edit** and **Remove** are disabled for a tool from Azure DevOps, with the reason ("Comes from Azure DevOps (Tool Validations query): change it there."); **Edit notes…** changes only its notes (saved to Git); once Azure DevOps no longer returns it (Not in source now) it can be removed, Edit stays disabled. The app refuses the change itself (any field but the notes), not only the buttons; a tool added by hand with the same name and version is refused; the query's values replace dates entered by hand on its tools. Tools added by hand, or only from a Windchill export or a manual list, are unchanged (TVL-30, TVL-10, TVL-04).

DF-292, SM-170, LIM-77; TC-TVL-26, TC-TVL-27 (UAT).

PR #402 by ponkritz.

**Added**
- **Tool Validations: the category of a source** (TVL-32) — **Setup → Sources → ＋ Add source…** asks a required **Category**: **Tool List** or **Validation Documents**. Only a Tool List source feeds the master list (Merge into master list…). A Validation Documents source keeps its own tab, listing its rows with every column of the source (no field mapping needed), and never adds to or changes the master list. The category is shown in Setup → Sources and changed in the source's **Edit mapping…**: changed to Validation Documents, the source stops feeding the master list and the tools it fed stay, marked **Not in source now** (nothing is deleted). Stored as `category` on the source in `tool-validations.json`; a source without it reads as a Tool List, so the sources added before behave as before. Read from the product owner's "when a user adds a tab – ask them if it's validation documents or Tools List. And only if they categorize it as Tools List use it for Master List" ("Add source + queries").
- **Stream mapping: Tool List and Validation Documents** (TVL-33) — the two Tool Validations queries are named by their category: the roles in **Tool Validations queries** are **Tool List** and **Validation Documents** (the picker **Validation Documents query**, the row **Tool Validations · Validation Documents**). **Add query** on a Tool Validations row asks the same Category, pre-selected from the query's name or columns and confirmed by you; only a query categorised Tool List feeds the master list. The two-query counting is unchanged.

DF-295, SM-173, LIM-80; TC-TVL-29, TC-TVL-30, TC-TVL-31 (UAT).

PR #402 by ponkritz.

**Changed**
- **Tool Validations, Azure tab: Validation Documents** (TVL-31, TVL-22, TVL-21) — the Signed documents query's table is now **Validation Documents**: one row per document, **including the documents whose Parent is not a tool of the Tools query** (e.g. a retired tool), which used to sit in a separate "Not linked to a tool" table (removed). It starts with **Tool** — the Parent's name: the tool's name and version from the Tools query, else the Parent's title read from Azure DevOps by its ID —, **Parent ID** and **Tool List (Azure)** (*Listed* or **Not in Tool List (Azure)**). Those documents are listed, **not counted** and not added to the master list; ⓘ What was counted and the table's ⓘ say so. Read from the product owner's "Name it as Validation Documents. And it should take the name of the parent Name" and "keep them in the Validation Docs, but don't do anything to the master list".
- **Parent names read by ID, read only** (TVL-31) — when **↻** on the Tool Validations page fetches the two queries, the titles of those Parents are read with the same batch read as the queries' rows, on the Signed documents connection (its server and PAT; on-premises servers stay read only), and kept with the fetched documents, so they survive a reload and the fetch at start. A name that cannot be read shows as **#ID** with the reason in the cell's tooltip and the table's ⓘ; the table never waits for it.
- **Tool List (Azure)** (TVL-31) — the Tools query's table (formerly "Source data · Tools query") — and Validation Documents show **every column the query selects, in the query's SELECT order**, none hidden by default (hide some with Columns). The month's table keeps its title **Releases**.

DF-294, SM-172, LIM-79; TC-TVL-28, TC-TVL-18 (UAT).

PR #402 by ponkritz.

## v10.21.0 — 2026-11-24

**Changed**
- **Tool Validations: 24 months by default** — a tool with a validation date but no validity period and no due date is now taken as valid for **24 months** (2 years): its due date is the validation date + 24 months, shown as "validation date + 24 months (default)", and its period as **"24 (default)"** on the Expiry list, the Master list and each source's tab; such a tool is now **Overdue**, **Due soon** or later instead of "No due date" (TVL-06, TVL-08, TVL-10). An explicit validity period or due date, from a source or entered by hand, still wins; the default is applied when the list is read and never written to `tool-validations.json`. The Add / Edit tool pop-up says "Leave empty for 24 months (default)" and previews the due date with it.
- **Source tabs** — the Due date column of a source's tab now shows the due date the master list works out (with where it comes from), as the Expiry list and the Master list do (TVL-06).
- **Dashboard sources** — `tools:master` and `tools:expiry` follow the new due date (Due date, Due date from, Status, Days left); Validity (months) gives 24 for a tool whose due date uses the default, and stays empty for a tool with no period and an explicit due date or no dates (TVL-18).

DF-264; TC-TVL-03, TC-TVL-20.
- **Tool Validations two queries: every signed document counts** (TVL-21, LIM-72). Confirmed by the product owner: every document the Signed documents query returns is counted, whatever its work item type. Unlike CP, which counts only Artifacts and Documents.

PR #401 by ponkritz.

**Added**
- **Tool Validations: highlight tools by due date** — the **Master list** and the **Expiry list** tint each tool's row in the colour of its due date band, with the band named in the Due date cell ("≤ 30 days", "Overdue / today") and a legend above the table, so it is not shown by colour alone; an overdue tool is in the band with the fewest days, the narrowest band wins, a tool whose due date is the 24-month default (validation date + 24 months) is highlighted by that date, a tool without a due date is not (TVL-28, TVL-06).
- **Setup → Due date highlights** — the Tool Owner and the list's co-owners set the team's bands, as many as needed (up to 10): each a number of days (0 = overdue or due today) and a colour from a fixed palette of eight named tints for light and dark mode, with ＋ Add band, Remove and the tools in each band, saved to Git in `tool-validations.json` (`highlights`, validated strictly, merged as one value); until saved the defaults apply — overdue red, 30 days amber, 90 days yellow — and removing every band turns the highlighting off; read only with the reason for everyone else (TVL-27, TVL-02, TVL-14).

DF-291, SM-169, LIM-76; TC-TVL-24, TC-TVL-25.

PR #401 by ponkritz.

**Added**
- **Tool Validations — add an existing page as a tab** — Setup → Tabs → **＋ Add existing page as tab…** lists the On-Demand pages (Table, Table + Insights, On-Demand Dashboard) that are hidden from the menu and not a tab yet — a page kept hidden when its tab was removed, or left behind when an older app version dropped the tabs (LIM-70) — and makes the chosen one a tab again, with its data; once a tab it leaves the list. Same rights as ＋ Add tab… (TVL-24).
- **Tool Validations — the list's co-owners are the tab pages' co-owners** — when a tab is added and whenever the list's co-owners are saved (Team settings, Set {N} days as team default), they are written as co-owners of each tab's page in menu-layout.json, so they hold the page's rights also when it is opened from Admin → Pages & menu. Co-owners added to a page by hand stay; only the ones the list wrote (remembered as `ownersFromList`) are taken off when they leave the list or the tab is removed. A change of the co-owners is refused while the pages cannot be written; a page out of line is named on Setup → Tabs with **Write the co-owners to the tab pages** (TVL-25, PGB-03).
- **Show expiry status** on a dashboard block of the Tool Validations master list or expiry list (On-Demand Dashboards and My dashboard): switched off, the block neither offers nor shows Status and Days left — in the block, its table and its drill-down; ⓘ says the status uses the team default window of N days. Read from the product owner's "give option to hide it if need be" as a switch per block, on by default — to be confirmed (TVL-26, TVL-18).

TVL-16, TVL-17, TVL-18, TVL-24, TVL-25, TVL-26, PGB-03; DF-288, DF-289, DF-290; SM-164, SM-168; LIM-70, LIM-71, LIM-75; TC-TVL-11 (UAT), TC-TVL-21, TC-TVL-22, TC-TVL-23.

PR #401 by ponkritz.

## v10.20.0 — 2026-11-24

- **Tool Validations: the count cards are on the Master list tab only, as Validations** (TVL-23). The month's cards no longer sit above every tab of the Tool Validations page; they show on the **Master list** tab, named **Validations in {Month}**, **Completed validations** and **Supported validations**, with ⓘ What was counted. The other Release pages are unchanged.

PR #400 by ponkritz.

**Changed**
- **Tool Validations counts from two queries** — the counting of Tool Validations changes when a second query is set up: the stream reads a **Tools** query (one row per tool: the master list and **Completed**) and a **Signed documents** query (one row per document, its Parent the tool, with approver slots: **Supported**) as two connections of the stream. A tool is a **Completed tool validation** in a month when its **completion date** falls in it — **Changed Date** (the last updated date) by default, or another date column of the Tools query chosen under Admin → Streams → Stream mapping → **Tool Validations queries** (saved in the shared settings in Git; Changed Date moves on any edit). A tool is a **Supported tool validation** when any document under it has a qualifying Quality-role signature dated in the month — CP's rule (role allowlist, a name and a date in the same approver slot, UTC). Documents whose Parent is no tool are listed as **Not linked to a tool** and not counted. The Stream mapping has a **Tool Validations · Signed documents** row with **Add query**; the panel shows which connection is which (chosen, or found by its name or columns). The Azure tab shows the month's Releases with Completed and Supported, Source data of both queries and the unlinked documents; Pulse Check, the Monthly pack and the cumulative chart use the new counts. **With one Tool Validations connection the counts stay as before** (TVL-19, TVL-20, TVL-21, TVL-22, QV-64, TVL-04, TVL-13, TVL-14).

Older app versions read one connection only (LIM-73); Changed Date moves on any edit (LIM-72). DF-285, DF-286; SM-165; TC-TVL-14…TC-TVL-18.

PR #400 by ponkritz.

## v10.19.0 — 2026-11-24

**Changed**
- **Release pages: a slimmer source bar** — on every Release page (DP, CP, IOCC, Content, Tool Validations, S&S IT, ECP) the bar above the counts no longer repeats the view's name, its source, when it was fetched and ⓘ Info; it shows only **Show**, **↻** and **⋯**, on the right, with the warnings about the data below. Where the data comes from and when it was fetched or imported is now the first line of **⋯**, and the details that were behind ⓘ Info (month filter, items fetched, DP's milestone names, the Git copy) are behind **⋯ → About this source…** (QV-62, QV-70; UI-STANDARDS §10).

DF-144; TC-QV-43, TC-QV-50.

PR #399 by ponkritz.

## v10.18.1 — 2026-11-24

- **Bulk creation Epics: a shared Epic is saved straight to Git** (QV-59). In Admin → Stream options → Bulk creation Epics, **Save to Git** on a shared Epic commits it to the shared planning data in Git at once, with no separate Save to Git step. It shows Saved or why it failed. Without a writable Git connection (not connected, read-only token, synthetic sample loaded) the shared field is disabled and says why. Your own Epic works as before.
- **A missing bulk creation Epic needs attention** (ADM-05). Admin → Overview lists *{stream} bulk creation Epic is not set* under **Attention** instead of Optional, because that stream's Create Features stays disabled until it is mapped.

PR #398 by ponkritz.

## v10.18.0 — 2026-11-24

**Added**
- **Tool Validations: tabs of your own** — under **Setup → Tabs** the Tool Owner and the list's co-owners **＋ Add tab…**: a **Table**, **Table + Insights** or **On-Demand Dashboard** page, kept in Git like every On-Demand page but shown only as a tab of Tool Validations, between the source tabs and Setup (not in the menu, on Home or in search). On the tab the page works as anywhere else (columns, rows, Insights, dashboard blocks); everyone else reads it. **← →** move a tab, **Rename…** renames it and its page, **Remove…** asks first: the page is kept in Git, hidden — or, by a Tool Owner, deleted with its data. The tabs are kept in `tool-validations.json` as `tabs`, validated when read and merged by page id (TVL-14, TVL-15, TVL-16, TVL-17, TVL-02).
- **The master list and the expiry list as dashboard sources** — the On-Demand Dashboards (the dashboard tabs and every other dashboard) and My dashboard can chart the Tool Validations **master list** and **expiry list**: Tool, Version, Validation date, Validity (months), Due date, Due date from, Status (Overdue / Due soon / No due date / OK, with the team default window), Days left, Sources and In source now — for roles that see Release Details (TVL-18, DSH-03, DSH-04, MYD-15).

Older app versions drop the tabs and such dashboard blocks when they save (LIM-70); the dashboards' Status uses the team default window (LIM-71). DF-283, DF-284; SM-164; TC-TVL-10…TC-TVL-13.

PR #397 by ponkritz.

## v10.17.0 — 2026-11-24

**Changed**
- **Tool Validations: the Expiry list tab first, the Master list on its own** — the page's tabs are now Expiry list · Master list · Azure · one tab per source · Setup. **Expiry list** (opens first) shows the Overdue / Due in the next N days / No due date tiles on top, then the window "Expiring in the next N days" and the expiry table; **Master list** shows only the master list with ＋ Add tool…, its filters and Export. A remembered Validation expiry tab, an unknown one or a removed source's tab opens the Expiry list (TVL-08, TVL-10, TVL-14).

**Added**
- **Set the team default on the Expiry list** — next to "Use the team default", **Set {N} days as team default** saves the window shown as the team default to Git, as Setup → Team settings does; only the Tool Owner and the list's co-owners, for everyone else disabled with the reason (TVL-09, TVL-11).

DF-275; TC-TVL-03, TC-TVL-05, TC-TVL-07, TC-TVL-09, TC-QV-43.

PR #396 by ponkritz.

## v10.16.1 — 2026-11-24

**Fixed**
- **Baselines and the Time Writing KPI cards use the Absence Epic of the capacity settings** — they read absence under a fixed Epic 37778, so a team whose Absence Epic (Admin → Capacity & time) is another Epic saw its absence counted as work there. They now use the setting, as the capacity pages already did; the default stays 37778 (CAP-03, KB-94).

TC-CAP-01.

PR #395 by ponkritz.

## v10.16.0 — 2026-11-24

**Added**
- **Release Classification detected from the release number** — in Admin → Epic & Feature setup → Setup per Epic, an Epic's Release Classification List field now has, for each value, ticks for the part of the release number that changes for it: x.0 (first number only), x.y (second), x.y.z (third), x.y.z.w (fourth); the deepest non-zero part decides (e.g. Release ← x.0 and x.y, MLD ← x.y.z, PU ← x.y.z.w). A part may go to one value only: a part ticked twice is named and not saved. **Fill with the usual rules** proposes Major, Minor, MLD and Platform Update (or PU) where the values are named so. The rules are saved with the field in epic-setup.json (`classRules`, read strictly; older files keep working). Until a Tool Owner saves rules nothing changes: the value named like the release type is pre-filled, as before (DPF-10).
- The DP and IOCC **Create Features** pop-ups pre-fill each row's Release Classification from these rules, with "detected from 5.2.1" under the drop-down; a release number that is not numeric gets none, and every row can still be changed (DPF-11, DPF-08).

**Changed**
- **Release name → Version → Release Classification** first: in Setup per Epic's field list, in the DP and IOCC Create Features columns, and as the first columns of the DP and IOCC release tables, which gain **Release Classification (detected)** from the rules of the mapped bulk Epic (— without one). The IOCC table's Release column is now named Version (DPF-12, DPF-04, DPF-09).

DF-282, SM-163, LIM-69; TC-DPF-09, TC-DPF-10, TC-DPF-11.

PR #394 by ponkritz.

**Changed**
- **Tool Validations: Setup tab** — the Master list tab keeps the expiry tiles, the window "Expiring in the next N days", the Validation expiry table and the master list (＋ Add tool…); **Sources** (＋ Add source…, Edit mapping…, Merge into master list…, Remove) and **Team settings** (Edit…) move to a new **Setup** tab, the last one, after Azure and the source tabs. Everyone sees Setup; those who may not change it see the buttons disabled with the reason, as before. A source added there gets its tab at once; texts now point to Setup → Sources. Remembered tabs open as before (TVL-14, TVL-01, TVL-09, TVL-11).

**Fixed**
- **Table panels: controls lined up with the title** — the window of days, the filter rows, the Columns / Wrap text / density / Export row and the table's first column started at the panel's left border; inside every table panel they now line up with the panel's title, 32 px inside the panel (24 px on a phone), with more room between the rows of controls, above the table, and between the panels and the tiles above them (KB-93; UI-07).

DF-275; TC-TVL-09, TC-TVL-07, TC-TVL-06, TC-TVL-05, TC-QV-43.

PR #394 by ponkritz.

## v10.15.1 — 2026-11-24

**Fixed**
- **A data repository the token cannot read no longer looks empty** — after Git storage was moved to a new repository, streams, links and connections were shown as empty: GitHub answers "Not Found" also when the token cannot see the repository, and the app took that for missing files. The app now asks GitHub once per session whether the repository can be read; if it cannot, it says "Repository … or branch … was not found, or the token cannot access it." on Git storage, the read-only notice and People & roles, keeps the custom streams, connections, PATs and roles this browser has, and does not offer Set up roles (GIT-25, KB-92).
- **Changing the repository keeps your connections** — the first start after Change connection… or Switch only adds the new repository's connections that are not here; nothing is removed or replaced, a clean-up found there is not applied, and Admin → Data & sharing (Git storage, and Shared setup in Git) says what differs (GIT-26, KB-92).

DF-270, DF-271, SM-151, LIM-67; TC-GIT-18, TC-GIT-19, TC-GIT-20.

PR #393 by ponkritz.

## v10.15.0 — 2026-11-24

**Changed**
- **No built-in bulk creation Epics** — the Epic IDs built into the app for bulk Create Features (DP #13946, Content #22919) are gone. DP, IOCC and Content create their Features only under the Epic mapped in **Admin → Stream options → Bulk creation Epics**: your own (this browser) or else the shared one (Git). A stream with neither shows **not set** there; its **Create Features** is disabled with "No DP bulk creation Epic is set: map it in Admin → Stream options → Bulk creation Epics." and an **Open Bulk creation Epics** button; Admin → Overview lists "DP bulk creation Epic is not set" (and IOCC, Content) as it did for IOCC. The Feature setup editor shows the release type sets for the DP and IOCC bulk Epics as mapped (QV-59, DPF-02, DPF-04, CNB-01, ADM-05).
- **What to do** — a shared mapping already saved to Git keeps working; nothing changes for that team. A team that relied on the built-in Epics sees "not set" after the update: the **Tool Owner** (or a role with the right *Stream options*) opens Admin → Stream options → Bulk creation Epics, enters the DP Epic ID (the former built-in was 13946) and the Content Epic ID (the former 22919) under **Shared**, clicks **Save** on each row, then **Save to Git**. Everyone else does nothing (or enters their own Epic under **Mine**); the Feature setups of those Epics are unchanged.

DF-110, DF-280, SM-161; TC-QV-40, TC-ADM-03, TC-DPF-04, TC-CNB-01.

PR #392 by ponkritz.

## v10.14.0 — 2026-11-24

**Changed**
- **Tool Validations page: Master list first, Azure, then a tab per source** — the page's tabs are now **Master list** (opens first, with **Validation expiry** on top: the Overdue / Due in the next N days / No due date tiles, your own window of days with Use the team default, the expiry table; then the master list, Sources and Team settings), **Azure** (the Tool Validations query: its Releases table of the month and, below it, the query's rows as **Source data**; before a fetch the usual fetch message) and **one tab per other source** added under Sources, named after it in the order added: its rows as read with its field mapping (Merged / Not merged yet), with **Edit mapping…** and **Merge into master list…**, or how to load its data when it is not in this browser. Removing a source removes its tab. The separate Releases, Validation expiry and Source data tabs are gone; a tab remembered from before opens where its content is now (Releases, Source data → Azure; Validation expiry → Master list), and a tab that no longer exists opens the Master list. The tiles above the tabs, Pulse Check and the Monthly pack count as before; every right and behaviour of the master list is kept (TVL-14; TVL-05, TVL-08, TVL-10, QV-47, QV-62 changed).
- UI-STANDARDS §10 (3) exception: the Tool Validations Release page has Master list | Azure | a tab per source instead of Releases | Source data (n), with its Releases table and the query's rows together on the Azure tab.

DF-275; TC-TVL-09, TC-TVL-07 (UAT), TC-TVL-03, TC-QV-43, TC-QV-27.

PR #391 by ponkritz.

## v10.13.0 — 2026-11-24

**Fixed**
- **A list with check boxes inside a pop-up closes again** — in Tool Validations → Team settings the Co-owners list could not be closed: a click elsewhere in the pop-up did nothing. A click anywhere outside the list now closes it, as do its own button and Escape (which closes only the list and puts the focus back on its button). The same applies to every such list inside a pop-up, e.g. the co-owners of a page (KB-91).

TC-TVL-07.

PR #390 by ponkritz.

**Added**
- **Pulse Check → Year: Completed releases, cumulative** — with Period = Year, a panel after the period table with one chart: a line per stream adding up its Completed releases from January, an All streams line and a column per month with the month's sum, switched with Per stream, All streams and Month sum (kept per person in the personal views, entry `pulse-cumulative`). Each month counts exactly as its Month tab does (DP's Completed Releases, IOCC's and CP's Completed, Content's releases, Tool Validations' tools, custom streams, the Windchill exports' releases dated in the month and the counts an Admin entered), so December's running total of a stream is the sum of its Month tabs; the Year row counts each release once, and ⓘ says why December can be higher. Months after the current one are empty. Below the chart, each month's count per stream with the Month total and the Cumulative total, with Export; streams not counted (QV-66) have no line and are not in the sums (QV-68, QV-69).
- **My dashboard → Completed releases per stream per month** — a data source with Stream, Month, Completed releases and Counted in Pulse Check, counted as the Month tabs count them; a line chart by Month split by Stream with Running total is Pulse Check's Year chart (MYD-25).
- Not in scope: the On-Demand Dashboard pages do not offer the new source; the chart is in the Year view only (LIM-66).

DF-268, DF-269, SM-150, LIM-66; TC-QV-49 (UAT), TC-MYD-10.

PR #390 by ponkritz.

## v10.12.0 — 2026-11-24

**Added**
- **Pulse Check → Streams not counted** — a multi-select in Pulse Check's filter bar, for the Month tabs and the Quarter / Half-year / Year view, of every release stream (built-in, custom, each Windchill export). A stream ticked there stays on the page, greyed and marked "Not counted", and every release total ignores it: the Releases and Supported summaries, the All streams total, the period's Releases and Change tiles and Total, in both periods so the Change compares like with like; ⓘ names the streams not counted and the Windchill exports export has a Counted column. A stream added later is counted (QV-66).
- **Team default and own choice** — the Tool Owner (and the Admin) saves the choice for everyone with Save view for everyone (entry `pulse-streams` in `personal-views-defaults.json`); each person's own change is kept in their personal views, with Use the view for everyone to go back (QV-67, UI-23).
- Not in scope: the Work closed and opened tables count every Epic; the Monthly pack, Team overview, My dashboard and Release pages count every stream (LIM-65).

DF-267, SM-149, LIM-65; TC-QV-47 (UAT), TC-QV-48.

PR #389 by ponkritz.

## v10.11.0 — 2026-11-24

**Changed**
- **Release Details is one list** — the menu no longer splits Release Details into "Azure DevOps Server" and "Windchill exports": BRITE first, then every stream (Azure DevOps and Windchill exports, built-in and custom, each ECP export by its name, a stream not set up yet with its ＋) sorted A–Z ignoring case, then ＋ ECP export and Import Windchill export; the Home tile lists the streams in the same order. A collapsed sub-list remembered by an earlier version is forgotten, so Expand all / Collapse all act on the headings only (NAV-52, NAV-17, NAV-37, CON-84, CON-85, CON-87, STR-02).

TC-NAV-52.

PR #388 by ponkritz.

**Added**
- **Tool Validations master list** — the Tool Validations page gets the tabs **Validation expiry** and **Master list**. The master list is kept in the Git data repository (`tool-validations.json`, schema 1, validated strictly when read, saved queued and merged with the save time and user, GIT-17) and keeps every validated tool once it is listed: the tools of the Tool Validations query are appended whenever its data is fetched; another Azure DevOps query, an imported Windchill export or a Table page kept by hand are added as sources and brought in with **Merge into master list…** after a preview. The same tool from two sources is one entry (name — case, spaces and punctuation ignored — and version); a tool that leaves its source stays, marked "Not in source now" (TVL-01…TVL-05).
- **Expiry** — each tool has a validation date, a validity period in months and a due date (the source's own or one entered by hand wins, else validation date + period), read through a field mapping per source set on screen, the app's guesses marked until saved (TVL-06, TVL-07). Validation expiry lists the overdue tools, those due in the next N days with the days left and those with no due date, with Export; N is the team default (60 days) or each person's own, kept in their views (TVL-08, TVL-09).
- **Changes by hand and rights** — ＋ Add tool…, Edit (a date changed by hand is kept) and Remove, the sources and their mapping, the team default and the co-owners: only the Tool Owner and the list's co-owners, fail closed with the reason shown; results under Background jobs (TVL-10…TVL-12). Release counts, Pulse Check and the Monthly pack still count the Tool Validations query only (TVL-13, QV-64).

DF-263…DF-266, SM-148, LIM-64; TC-TVL-01…TC-TVL-08.

PR #388 by ponkritz.

## v10.10.1 — 2026-11-24

**Fixed**
- **Change connection… shows the repository in use** — after Switch moved the connection to `example-org/InD_DemandPlanningStorage`, the Git storage pop-up still opened with `ponkritz` / `DemandPlanningStorage`, so Update & load would have connected back to the old repository. The form is now filled from the current connection each time it opens (GIT-13, KB-90).

TC-GIT-17.

PR #387 by ponkritz.

## v10.10.0 — 2026-11-24

**Changed**
- **The team's data repository is now `example-org/InD_DemandPlanningStorage`** — the Connect Git storage form, its placeholders and the Get started guide start with owner `example-org`, repository `InD_DemandPlanningStorage`, branch `main`, data file `planning-data.json`, so a new user adds only the token (GIT-13). The browser version's address is unchanged.

**Added**
- **A notice for connections to the old repository** — a connection still saved to `ponkritz/DemandPlanningStorage` shows a warning on every page with **Switch to example-org/InD_DemandPlanningStorage**, which keeps the branch, data file and token, asks first when there are unsaved changes, and loads from the new repository. Nothing changes without that click. The token must be allowed on the new repository (GIT-24).

DF-262, SM-147; TC-GIT-16, TC-GIT-06.

PR #386 by ponkritz.

## v10.9.0 — 2026-11-24

**Added**
- **User guide** — `docs/USER-GUIDE.md`, for end users: getting started (browser and desktop, one PAT per server, Git storage, work email, the synthetic sample), the menu and Home, roles and rights (the reason line, View as), daily work, reports, Release Details, On-Demand pages, Insights, On-Demand Dashboards, PDF and interactive HTML, Admin and troubleshooting, each as short tasks with steps. It covers editing My dashboard (MYD-14…MYD-24), Save view for everyone for tables and page filters (UI-20…UI-23) and the chart editor's tabs Data, Filters, Format, Elements and Narrative (CHT-70…CHT-73) (DOC-12).
- **Screenshots and short clips in the guide** — 60 screenshots and 7 silent how-to clips (WebM with a poster), shown on the Documentation page from the build's own files; every clip has a caption and its steps written out next to it (DOC-13).
- **Made from synthetic data by a script** — `pnpm docs:shots` and `pnpm docs:videos` (`scripts/user-guide-shots.mjs`) remake them from the built app with the synthetic sample and made-up pages and people, and stop if a real host, organisation, repository, token or an email outside example.com would be captured (DOC-14).

**Changed**
- **Documentation** shows the **User guide** as its first tab; the profile menu has **User guide**, which opens it (DOC-01, NAV-48).
- The Content-Security-Policy names `media-src 'self'`: video only from the app's own files (NFR-09).

DF-261, SM-146, LIM-51; TC-DOC-04, TC-DOC-01, TC-NAV-48, TC-CSP-01.

PR #385 by ponkritz.

## v10.8.0 — 2026-11-24

**Added**
- **Your own My dashboard** — My dashboard is editable by each person: its sections are its default blocks, and ＋ Add block… adds KPI tiles, charts, summary tables and narratives (the On-Demand Dashboard block types and chart options) over every data source the app has loaded; Customize shows, hides, moves and resizes sections and blocks; Reset to the default My dashboard restores the built-in layout; a period applies to the blocks (MYD-14, MYD-24).
- **Data sources for every block** — one registry of sources, each with its declared fields, the menu area it needs and rows from data already loaded: On-Demand table pages, Time Writing hours, Azure DevOps work (Features, User Stories, Tasks; #ID links in the drill-down), Releases per stream (Pulse Check's counts), Capacity and utilization (Team overview's figures), QE Mapping, KPI tracker values, historical hours and Windchill exports; "Not available for your role." without the area; "Load … to see this" with the app's own action when the data is not loaded (MYD-15…MYD-22).
- **Only you see it** — the layout is kept with your own personal views; View as shows the default My dashboard of the viewed role (MYD-23).

DF-257…DF-260, SM-144, SM-145, LIM-63; TC-MYD-07 (UAT), TC-MYD-08, TC-MYD-09.

PR #384 by ponkritz.

## v10.7.0 — 2026-11-24

**Added**
- **Save view for everyone** — the Tool Owner (the right "Table, chart and page defaults") saves a table's column order, shown and hidden columns, widths, Wrap text, density and sort in its **Columns** panel as the view everyone starts with, kept once per table in the shared views defaults in Git with who saved it and when, queued and listed under Background jobs; **Clear the view for everyone** removes it (UI-20). A viewer's own changes win, then the view for everyone, then the table's built-in view; the Columns panel says which view is shown and offers **Use the view for everyone** (UI-21). Columns that no longer exist are ignored and new ones come at the end, shown (UI-22).
- **Page filters for everyone** — the Team overview, On-Demand Dashboard pages, an Insights page's filter row and the People filters offer the same Save / Clear beside the filters, with the same order (UI-23); the People filters are now remembered per person (MYD-08).

**Changed**
- A table's sort is remembered per table like its widths and order; Reset layout goes back to the view for everyone when one is saved (UI-08).
- QMS-0025 **Column Options**: "Save for everyone" now reads **Save view for everyone**, with **Clear the view for everyone** and who / when kept beside the order (BKL-47).

DF-255, DF-256, SM-143, LIM-62; TC-UI-13…TC-UI-17, TC-BKL-36.

PR #383 by ponkritz.

## v10.6.0 — 2026-11-24

**Changed**
- **The chart editor in tabs** (product owner: "group it by category or setting — it is too long") — the chart pop-up of the Insights tab and the On-Demand Dashboard block pop-up hold their fields in tabs instead of one long form: **Data** (title, type, the fields, the measure, Group dates by, Show, Sort; on a block also the data source, the period's Date column and the dashboard tab), **Filters**, **Format** (orientation, series, running total, percent, target line, Show as, width and height, colours) and **Elements** (the chart elements with the axis names), or **Narrative** for a narrative. Only the tabs the type takes are shown; the pop-up opens on Data; the arrow keys, Home and End move between the tabs (CHT-70, CHT-14, CHT-66).
- **A tab says what it holds** — "Filters (2)", "Elements (1)": the settings changed from the defaults (CHT-71). After Save a tab with an invalid field shows a red marker with the reason, and Save opens and focuses the first one (CHT-72).
- **The preview beside the tabs, the buttons always in view** — the preview stays beside the tabs in a wide pop-up (under them in a narrow one), Cancel and Save never scroll away, the pop-up keeps its height from tab to tab; on a phone the tabs scroll sideways (CHT-73, CHT-38).
- Nothing is saved differently: the same fields, labels and defaults.

**Fixed**
- An automated check of the KPI cards (TC-CHT-31) now waits for the page to finish laying out after a width change before measuring a card, so it no longer fails now and then.

DF-254, LIM-61; TC-CHT-58, TC-CHT-59.

PR #382 by ponkritz.

## v10.5.0 — 2026-11-24

**Changed**
- **Publish interactive HTML…** replaces Publish standalone HTML…: the published file is now an **interactive offline dashboard** — the page's KPI cards and charts drawn by the app's own chart code (tooltips, Table view, Data labels, drill-down to the rows behind a bar), its own filter row to narrow further, a Rows tab with sort, Columns, search and Export, Light / Dark, on a phone too — instead of a static snapshot (OND-90, OND-93, OND-95, OND-97).
- **Only the filtered data is published**: a table page's file holds only the rows that pass the publisher's Insights filter row, a dashboard's only the rows its blocks count with the publisher's period and filters; hidden rows never; the file's header says "Data published: {filters} · {n} of {m} rows" and the pop-up "This file contains the {n} rows of {page} that pass your filters." (OND-91, OND-93, OND-99).
- A **schedule** keeps the filters it was saved with; Publish now uses the current filters (OND-96, OND-78).
- The file allows only its own script and styles by their SHA-256 hashes and makes no request; the data is an escaped JSON block, rows without their update log (OND-94).

**Added**
- **On-Demand Dashboards** can be published as an interactive HTML file too — tabs, KPI tiles, blocks, filter row and the rows of each data source; blocks over the Time Writing hours are not published (OND-73, OND-92).
- The file's viewer is built with the app (`vite build`, `dist/standalone-viewer.js` / `.css`, about 540 KB) and loaded only when publishing (OND-98).

OND-73, OND-75, OND-78…OND-80 changed or retired (OND-74, OND-77, OND-80 retired); DF-220, DF-221, DF-250…DF-253; SM-120, SM-121, SM-140…SM-142; LIM-44, LIM-60; TC-OND-60 and TC-OND-63 retired, TC-OND-90…TC-OND-97.

PR #381 by ponkritz.

**Added**
- **Resizable KPI cards** — the KPI cards of an Insights tab sit on the 12-column chart grid, 3 × 3 each in a row above the charts as before; the owners size them with Size… or in Arrange charts (saved to Git) and move them among the charts, every viewer resizes them for themselves, and the number grows with the card (CHT-51, CHT-52, CHT-54).
- **Match heights in this row** — in Arrange charts and Arrange on the page a chart's ⋯ gives every chart starting on its row the tallest height; Size… offers "Same height as the other charts in its row" (CHT-55).

**Changed**
- **A tidy KPI card header** — the title in at most two lines with ⓘ at its end, "Filtered" and ⋯ on the right in one row (CHT-53).

**Fixed**
- **⋯ menus were clipped inside a KPI card** — every ⋯ menu now opens in its own layer on top of the page, under its ⋯, above it near the bottom of the window (KB-88).
- **Charts in one row had different heights and a height set did not show** — a chart fills the rows of its grid area, so the charts of a row are equally tall; a bar chart of few bars spreads its bars (KB-89, CHT-56).

DF-226, DF-227, SM-125, LIM-46, LIM-47; TC-CHT-38…TC-CHT-42.

PR #381 by ponkritz.

**Added**
- **Narratives** — a new chart type **Narrative (text)** on the Insights tab and block type on On-Demand Dashboards: sentences in plain text about a measure (Count, Sum, Average … of a column, one currency at a time), over the same rows as the charts (the filter row or the dashboard's period, then its own filters), deterministic, without AI or any request (CHT-60, CHT-69).
- **Automatic sentences** the owners tick — the total, the highest and lowest Group by value with its share, above / below a threshold, the change against the previous month, quarter or year (counted outside the period chosen in the filter row) and the biggest mover (CHT-61, CHT-62).
- **Rules** — up to 20, in order: If Total, Rows counted, Top value, Top share or Change is >, ≥, <, ≤ or = a number, changed by more than x %, or the top category is a name, then show a sentence with placeholders ({value}, {total}, {top}, {share}, {change}, {period} …) and a tone (Info, Good, Warning, Bad: a coloured border, an icon and the tone in words); every match or the first, and an Else sentence (CHT-63, CHT-64, CHT-65).
- Edited in the chart and block pop-ups with a live preview; shown in Export PDF… and Publish standalone HTML… as escaped text; stored as an optional `narrative` field, validated when read and merged per chart (CHT-66, CHT-67, CHT-68). An app version without narratives (10.3 and earlier) drops them and removes them when it saves the page (LIM-50).

DF-240…DF-243, SM-130, LIM-50; TC-CHT-50…TC-CHT-57.

PR #381 by ponkritz.

## v10.4.0 — 2026-11-24

**Changed**
- **People & roles → People is a read-only list** — the shared table (search, sort, columns, Export) with Person, Email, Access (roles as tags), Region, Role (People manager tag), Reports to and **Status** ("Active since …", "Left on …", "Not part of the team", "Not in Azure DevOps"); filters Region, Role, Access role and Status (Active and Left at first). The separate "Not in Azure DevOps" and "Removed people" lists are gone: those people are one Status click away (CAP-58, CAP-29, CAP-33).
- **A drawer to edit a person** — click a row (or Enter): view first, then **Edit** for app access roles, region, role, People manager, reports to (or Other (type a name)…) and the dates; **Save** saves the profile with the planning data and the roles to access.json, each result in Background jobs; unsaved changes ask before closing. **Mark as left…**, **Not part of the team** (both can remove the app access too) and **Restore** replace the Remove row form (CAP-59; CAP-48 retired).
- **Bulk edit** — tick people for "n selected · Set region… · Set role… · Set access role… · Clear selection", each saved in one go; the shared table gained a reusable selection column (CAP-60).
- **Fewer boxes** — the names source and ↻ Read the team again are one line with ⓘ; the warnings are one folded line; Default Time tracking started is in the page's ⋯ menu; the month's capacity and regional holidays notices moved to **Capacity & time → Capacity and absence** (CAP-61, CAP-34, CAP-15). The reporting lines are the **Team tree** tab (CAP-62).

**Fixed**
- Escape in an open multi-select inside a drawer no longer closes the drawer as well (KB-87).

**Decisions recorded**
- Two computers publishing the same standalone HTML file on a schedule overwrite each other — accepted (LIM-44); commit messages keep `[by Name <work email>]` — accepted, email kept (LIM-37, GIT-22, SM-113).

DF-224, DF-225, SM-124, LIM-45, KB-87; TC-CAP-30, TC-CAP-31, TC-CAP-32, TC-CAP-33, TC-CAP-34.
- A person with a leaving date still to come stays **Active** until that date ("Active since … · leaves on …") (CAP-58).

PR #380 by ponkritz.

## v10.3.0 — 2026-11-23

**Added**
- **Grouped bars** — a bar chart (horizontal bars or vertical columns) with a second field can now show its series **grouped side by side** (Excel's clustered bars) instead of stacked: Display → Series "Grouped (side by side)". Grouped bars take every measure, also Average, Minimum, Maximum and Distinct count; their data labels sit at Center, Inside End, Inside Base or Outside End of each bar, and the trendline is drawn per series. Stacked stays the default (CHT-40).
- **Any colour per value** — besides Colour 1…5, a value's colour can be an own colour, chosen with a colour picker or typed as #rrggbb, on the Insights tab and in the Dashboard block pop-up. Existing pins keep working and charts without pins look as before. A colour with low contrast against the chart background in the light or dark theme is kept with a warning, and data labels on it are drawn in dark text or white, whichever reads better (CHT-41, CHT-42).

DF-214, SM-116, LIM-40; TC-CHT-32, TC-CHT-33.

PR #379 by ponkritz.

**Added**
- **Chart grid: resize and drag to move** — charts on the Insights tab, On-Demand Dashboards and Team overview → Streams now sit on a 12-column grid with rows of about 40 px instead of the ⅓ / ½ / ⅔ / Full snapping: a chart is 2…12 columns wide and any number of rows high (at least 3 × 5; a summary table 4 × 4), its size shown as "8 × 6"; the others move out of the way and gaps close upward. The page's owners (a dashboard's builders) click **Arrange charts** (Dashboard: ⋯ → **Arrange on the page**): the grid's lines show and they drag a chart by ⠿ to another place or by its corner to another size — or use the keyboard (arrows on ⠿ move, arrows on the corner resize, Shift + arrows on the corner move) — and the layout is saved to Git for everyone. Everyone can still resize a chart for themselves (now by columns and rows) but not move it; on a phone every chart is full width. The sizes of before map exactly onto the grid, so nothing changes until someone arranges (CHT-43…CHT-50).

**Changed**
- The resize handle snaps to columns and rows instead of the four widths and three heights; "Arrange sizes" is now "Arrange charts" (Dashboard: "Arrange on the page") (CHT-49, CHT-47). Older app versions show the nearest size and ignore the places (LIM-41).

DF-215, SM-117, LIM-41; TC-CHT-34…TC-CHT-37.

PR #379 by ponkritz.

**Added**
- **Export PDF… of the Insights and of On-Demand Dashboards** — in the ⋯ of the Insights heading and in a dashboard's page ⋯ (OND-68). The pop-up picks the charts (all, or a selection, KPI cards included), whether the active filters apply (stated under the title), A4 or Letter, portrait or landscape, and the footer's date and / or time of the export; the footer always shows the page name and "Page n of m" (OND-69, OND-71). The charts are the ones on screen, as vector graphics at their size, on white paper and never split over two pages; the date and time are in your own time zone, e.g. "24 Nov 2026, 14:32 CET"; "Sample data" in Sample (OND-70, OND-71, OND-67).
- The **desktop app** saves the PDF where you choose (Chromium's printToPDF and a save dialog); a **browser** opens a print view and its print dialog — choose "Save as PDF" (page numbers in Chrome and Edge; Firefox and Safari print the footer without them) (OND-72).

DF-218, DF-219, SM-119, LIM-43; TC-OND-55…TC-OND-59.

PR #379 by ponkritz.

**Added**
- **Live | Sample on table pages** — every table page (Table and Table + Insights, CoNQ included) has **Data: Live | Sample** first in its page actions, per person and remembered (personal views, else this browser), Live by default. **Sample** shows 50 made-up rows generated from the page's own columns (Dropdown / Multi-select options, realistic numbers, amounts in the column's currency, dates of the last 12 months, short phrases; IDs SAMPLE-0001…), the same for the same column setup and new when a column or its options change (OND-63, OND-64).
- In Sample the Data tab, the Insights (filter row, drill-down) and every On-Demand Dashboard reading the page show the sample rows — for that viewer only — under the banner **"Sample data — nothing is saved."** (OND-65). Nothing is written to Git: every change of the page is disabled with the reason, and the save path and the file writer both refuse a sample page (OND-66). Excel / CSV exports of sample rows are named "Sample-…" and start with a "Sample data" line (OND-67).

DF-216, DF-217, SM-118, LIM-42; TC-OND-51…TC-OND-54.

PR #379 by ponkritz.

**Added**
- **Publish standalone HTML…** — the Tool Owner and a page's co-owners can publish any table page (CoNQ included) as one self-contained, offline `.html` file: "Published by {name} on {date, time, zone}", the filters of the charts, the Insights charts and KPI cards, and every row that is not hidden with sort and search (OND-73, OND-74, OND-80). A pop-up first warns that the file contains every row of the page. Never from Sample (OND-75).
- The file goes **where you choose** (default "{page}.html") and each publish overwrites it: the desktop app asks once with its save dialog and remembers the file per page on that computer; Chrome and Edge remember it in the browser (File System Access, the permission asked again at most once per session); Firefox and Safari download it instead (OND-76). Every value is escaped and a Content-Security-Policy in the file blocks every request; it holds no token (OND-77).
- **Scheduled publish** — Off / Daily / Weekly at a time, per page, saved on your computer only (never in Git); it runs while the app is open, a missed run runs at the next start, results go to Background jobs and a failure (permission lost, folder missing) also shows on the page (OND-78, OND-79).

DF-220…DF-223, SM-120…SM-123, LIM-44; TC-OND-60…TC-OND-65.

PR #379 by ponkritz.

## v10.2.0 — 2026-11-23

**Added**
- **Chart elements** — like Excel's Chart Elements, the owners of an Insights tab (and a dashboard's builders) can set for everyone, in the chart's Display options: chart heading, axes and axis names on or off; data labels on or off for everyone, their position (bars: Center, Inside End, Inside Base, Outside End; lines: Center, Left, Right, Above, Below; pies: Center, Inside End, Outside End, Best Fit with leader lines), their contents (series name, category name, value, percentage) and number format (0–2 decimals, currency code); a data table under the chart; major and minor gridlines; the legend at the top, bottom, left, right or none; a linear trendline per series. Each viewer can still switch data labels on or off for themselves. Labels never overlap or leave the chart. Charts nobody changed look exactly as before (CHT-26…CHT-35).
- **KPI cards** — KPI (one number) charts on an Insights tab are now shown together as a row of compact cards above the other charts, like the Dashboard's KPI tiles, with ⓘ, "Filtered" and the owners' ⋯ menu. Existing KPI charts (added since v9.14) become cards; Show as: Panel keeps the old panel (CHT-36, CHT-37).

**Changed**
- Chart and table headers on the Insights tab and On-Demand Dashboards no longer show the chart type above the title; the type is the first line of ⓘ (CHT-39). UI-STANDARDS records the approved v10.1 chart wording (size, resize handle, chart header, ⋯ menus).

**Fixed**
- The KPI preview in the chart pop-up was about 90 px wide and cut the number; KPI cards are now at least 180 px and never cut the number (KB-84, CHT-37).
- The chart pop-up's preview overlapped the Display fieldset and clipped the field labels; the form and the preview now sit side by side or one under the other (KB-85, CHT-38).
- The preview repeated the measure, filters and rows counted under its title; it now shows the chart's own header (KB-86, CHT-38).

DF-207…DF-210, SM-114, LIM-38, KB-84…KB-86; TC-CHT-22…TC-CHT-31.

PR #378 by ponkritz.

**Added**
- **Build On-Demand Dashboards** — a permission of its own in Role rights (On-Demand group; Allow, Deny or Not set; Tool Owner by default) that builds every On-Demand Dashboard: blocks, tabs and filters. "Set up On-Demand pages" no longer builds dashboards (it keeps the table pages); the page's and its group's co-owners still build theirs. The roles file is now permissions 6: an older file gives the new right to a listed Tool Owner only (CON-107, DSH-09).
- **Copy to…** in a dashboard block's ⋯ menu and in Arrange blocks…: duplicate a block here or copy it to another dashboard you may build — a new block with the same settings and data source, on the tab of the same name or else the first tab (Background jobs says so), saved to that dashboard's file at once (DSH-15, DSH-13).
- **Time Writing hours as a data source** of the On-Demand Dashboard blocks: planned and booked hours exactly as Team overview counts them, by team member, region, role, stream, Feature and month — Sum or Average, the period by month; "Not available for your role." for anyone who may not see Team overview. Team overview is unchanged (DSH-16, DSH-03, DSH-04).

**Changed**
- **A summary table's Export** (Excel and CSV) on an On-Demand Dashboard now ends with its **Total** row (DSH-14, DSH-06).

DF-211, DF-212, DF-213, SM-115, LIM-39; TC-DSH-13, TC-DSH-14, TC-DSH-15, TC-DSH-16.

PR #378 by ponkritz.

**Changed**
- **Co-owners from the Azure DevOps team** — the page and group co-owner lists also offer the members of the Time Writing team, read once when the app starts (after the start fetch) and kept for the session, so a colleague without fetched work can be picked without opening People & roles first; a refused read offers the others silently (PGB-21, PGB-18, CAP-30).
- **"Newer data in Git" names the colleague** — every commit the app writes ends with `[by {name} <{work email}>]` (after the `[saved …]` stamp; never a token), and the notice names that person instead of the GitHub account; a change made outside the app still shows its GitHub author (GIT-22, GIT-18, GIT-17).
- **Access roles load quietly** — a newer access.json is loaded on every page without a notice and the rights change in place; when your own rights changed, a short line on the page says who changed what ("Your access was changed by …: you can now edit On-Demand data (rows)."). Only Admin → People & roles shows the notice (GIT-23, CON-101).
- **Convert suggestion for large pages** — a Tool Owner sees a line on a table page still in one file with more than 500 rows (or over 600 KB) suggesting **Convert to row files…**, dismissible per page; new pages stay one file (OND-62, OND-32).

DF-203…DF-206, SM-113, LIM-37; TC-GIT-14, TC-GIT-15, TC-PGB-16, TC-OND-50.

PR #378 by ponkritz.

## v10.1.0 — 2026-11-23

**Added**
- **Chart sizes** — every chart of the Insights tab, of On-Demand Dashboard pages and of Team overview → Streams takes a width of ⅓, ½, ⅔ or Full of a 6-column grid and a height of Small, Medium or Large. The owners set the size for everyone (the chart's Edit… or Size…, Arrange sizes; on a Dashboard also Arrange blocks…; on Team overview a Tool Owner's Save size for everyone); anyone resizes a chart for themselves with the handle on its bottom-right corner — dragging snaps to the sizes with an outline, or the arrow keys — remembered for them with Reset to default. Charts nobody resized look as before; on a phone every chart is full width (CHT-15…CHT-22).
- **Axis names** — the owners can name a chart's X and Y axes in its pop-up; empty keeps the automatic name (CHT-24).
- **Compact pages** — the page actions are one main action and a ⋯ menu; the Insights heading, filter row and chart headers take one line each; what a chart measures, its filters and the rows counted moved into its ⓘ, with a "Filtered" tag when it is narrowed; each chart's Move, Edit…, Size… and Remove… are in its ⋯ menu for the people who may set charts up (CHT-25, OND-61, DSH-13).

**Fixed**
- Long chart labels no longer run out of the chart: they wrap onto two lines and end in "…" with the full text as tooltip; long axis names likewise (CHT-23, KB-83).

DF-196…DF-202, SM-112, LIM-36, KB-83; TC-CHT-13…TC-CHT-21, TC-OND-49, TC-DSH-12.

PR #377 by ponkritz.

## v10.0.0 — 2026-11-23

**Added**
- **Currency filters in the Insights filter row** — the owners of a Table + Insights page can now add a Currency column to the Insights filter row with Filters…. Each viewer chooses **one currency** (those found in the column's rows, the one of most rows first; Any currency when there are several) and an amount from / to in it: only the rows in that currency within the range are counted — amounts are never converted, added or compared across currencies — and the line under the row names it ("Cost: EUR 100–500"). From above To is shown as an error and not applied. The charts summing, averaging or taking the minimum / maximum of that column show the chosen currency to match (another can still be chosen above a chart). Remembered per viewer like the other filters (OND-57…OND-60; LIM-35 narrowed).

DF-193, DF-194, DF-195, SM-111, LIM-35; TC-OND-46…48.

PR #376 by ponkritz.

**What to do:** update the app on every computer (web and desktop) first; then a Tool Owner converts each table page that several people fill at the same time with **Convert to row files…** (on the page, or **Convert…** in Admin → Pages & menu). App versions before this one cannot open a converted page.

**Added**
- **Row files** — a Tool Owner converts a table page from its single file to one file per row (`on-demand/<page>/page.json`, `rows/<key>.json`, `counter.json`) in one commit; keys, IDs, values, History, columns and charts stay as they are. Two people can then add rows at the same time (each gets its own ID from a version-checked counter) and edit different rows without merging the whole page; a page opens by reading only the rows that changed, in batches (OND-31…OND-34).
- **Row locks** — on a converted page Edit takes the row's lock: others see ✎ and who is editing in the table and "Being edited by … since …" in the drawer, with Edit disabled and the reason; adding rows, viewing, charts and dashboards never wait. A Tool Owner or the page's co-owners release a stuck lock. Locks are kept on a branch `locks` of the data repository (or its folder `locks/` where the branch is refused) and never raise "Newer data in Git" (OND-35, OND-38).
- **Inactivity timeout and drafts** — an edit holding a lock closes after 15 minutes without activity (Admin → Pages & menu → Row locks, set by an Admin or the Tool Owner), with a warning and **Keep editing** 2 minutes before; the unsaved values are kept as a draft in that browser for one day and offered on the next Edit of the row, naming what changed meanwhile (OND-36, OND-37).
- **New pages appear on their own** — when someone else adds or deletes a page, it appears in (or leaves) the menu and Home at the next check, without ↻ Reload from Git (GIT-21).

**Changed**
- **Hide instead of remove** — rows are hidden (**Hide row** / **Show row**, logged in their History; left out of the table, charts, exports and dashboards; **Show hidden rows (n)** lists them) and pages are hidden (**Hide page** / **Show page**, shared for everyone, their data kept). Only the Tool Owner deletes a hidden row (its ID is never given again) or a page (OND-39, OND-40, PGB-19, PGB-20; OND-03, OND-07, OND-10, OND-27, OND-28, PGB-07, PGB-09, PGB-10, PGB-12 changed).
- Two edits of the same row on a converted page are merged field by field; the later save wins only for the same field when a lock expired (LIM-24 narrowed; GIT-17).

DF-178…DF-183, SM-106…SM-109, LIM-24, LIM-25, LIM-27, LIM-28, LIM-29; TC-OND-26…TC-OND-34, TC-PGB-15, TC-GIT-13.

PR #376 by ponkritz.

## v9.16.0 — 2026-11-23

**Added**
- **Insights filter row** — the owners of a Table + Insights page (CoNQ included) can give its Insights tab a filter row with **Filters…**, next to ＋ Add chart / table: a period on one Date column (Year → Quarter → Month as on the On-Demand Dashboard, the current year to start with) and up to 6 filters (Dropdown / Multi-select values, a Date's from / to month, a Text's "contains", a Number's from / to), saved to Git at once in the page's file as the optional field `insightFilters` (validated when read; a removed column left out with a note; merged as one entry). Each viewer narrows every chart and table of the tab with it — the Table views and the rows behind a bar too — on top of each chart's own filters, with a line naming the choice and "n of m rows counted" and **Reset filters**; the choice is remembered per viewer and page (personal views). Without the right Filters… is disabled with the reason. Pages without a filter row and the On-Demand Dashboard pages are unchanged (OND-50…OND-56).

DF-190, DF-191, DF-192, SM-110, LIM-35, OI-18; TC-OND-40…45.

PR #375 by ponkritz.

## v9.15.0 — 2026-11-23

**Changed**
- **Newer data in Git is shown per page** — when someone else saves a shared file while the app is open, a warning appears only on the page in use whose data changed (e.g. a new CoNQ row on CoNQ, a dashboard charting CoNQ and Admin → Pages & menu — not on Home), naming what changed, who saved it and when; **Load the newer data** reads only that page's data again without reloading the app, and asks first when it would drop a row being edited, a pop-up, a draft or unsaved planning changes. Changes to other pages wait until they are opened; the menu layout and the views are refreshed quietly; the notice is never a Background jobs entry (GIT-18, GIT-20, KPT-05; GIT-15 retired).
- **Unique page names** — a page name cannot be one another page in the menu already has (any group, a built-in or Admin page, a release stream), ignoring case, spaces and full-width forms; Add page, Edit and Rename page show the clash at the name field with Save disabled. Pages that got the same name at the same moment are kept, shown with their group in the menu and listed on Pages & menu (PGB-15, PGB-16, PGB-17).
- **Co-owners from a list** — page and group co-owners are picked from a searchable list of the people the app knows instead of typing emails; co-owners not in the list stay, marked "not in Azure DevOps"; the Add page pop-up points to custom streams for a Release page (PGB-18).
- **UI standards §4a Drawers** approved by the product owner; LIM-24 accepted.

**Fixed**
- **"Newer data in Git" for your own saves** — the banner no longer appears after your own saves (a read or listing that still had the version before your save, or a check during the save, counted it as someone else's), and a save in another window of your browser says so (GIT-19, KB-82).

DF-173…DF-177, SM-105, LIM-25, LIM-26; TC-GIT-11, TC-GIT-12, TC-PGB-12, TC-PGB-13, TC-PGB-14.

PR #374 by ponkritz.

## v9.14.0 — 2026-11-23

**Added**
- **Chart options** — for the Insights tab of table pages and for On-Demand Dashboard blocks alike, under **Display** in the chart pop-up: vertical columns as well as horizontal bars (stacked by the second field), dates grouped by day, ISO week, month, quarter or year, **Top 5 / 10 / 15 / 20 + Other**, **running total**, **percent of total**, a **target line**, colours pinned per value, half or full width (CHT-01, CHT-03…CHT-06, CHT-08, CHT-09, CHT-11, CHT-14).
- **Pareto** chart (columns largest first, cumulative share on a 0–100% axis, 80% line) and a **KPI (one number)** on the Insights tab; measures **Minimum**, **Maximum** and **Distinct count** (CHT-02, CHT-07, CHT-12).
- **Rows behind a chart** — click a bar, stack, slice or point (or Enter on the highlighted one) to list the rows counted there, read only, with Export (CHT-10).
- Charts saved before look and count exactly as before; the new fields are optional and validated when read (CHT-13).

DF-163, DF-164, DF-165, SM-102, LIM-23; TC-CHT-01…12.

PR #373 by ponkritz.

**Changed — how you work on the On-Demand pages: every save now goes straight to Git**
- **A row opens in a drawer** — on CoNQ and every Table / Table + Insights page, a click on a row (or Enter / Space on it) opens the row on the right: its ID, key, who added it and when, every value with its column's description, and its History; ‹ › move to the previous / next row in the table's order; Escape, × or a click beside it close it and the focus goes back to the row. On a phone it takes the full width (OND-27).
- **Edit in the drawer, Save to Git at once** — Edit turns the values into fields in place (the same fields and checks as before); **Save to Git** writes the row to Git at once as its own commit ("CoNQ: update row CONQ-0012", "CoNQ: add row CONQ-0013 (…)"), merged with what others saved meanwhile; a new row gets its ID in that save. ＋ Add row opens the drawer empty; leaving with unsaved edits asks first; a failed save keeps the edit with the reason and Retry. Without the right, Edit and Remove row are disabled with the reason (OND-28, OND-29; OND-04 retired).
- **No more unsaved-changes bar** — Set up columns…, Rename page… and every chart change on the Insights tab are saved to Git when you save them; Remove row asks first and removes the row from Git at once. The page shows waiting and failed saves with Retry; a chart change that could not be saved is kept with Retry and Discard (OND-30; OND-09 retired).

**Fixed**
- A queued, merged save waiting behind another save of the same browser, or retried later, could be written over that save instead of being merged; it is now merged from the version it was made from (KB-80, GIT-17).

DF-166, DF-167, DF-168; KB-80, KB-81, LIM-24; TC-OND-21…25. UI-STANDARDS: the Drawer is a new component type (deliberate exception, to be added to the standard).

PR #373 by ponkritz.

## v9.13.0 — 2026-11-23

**Added**
- **On-Demand Dashboard pages** — a third page type of the page builder: ＋ Add page… → **On-Demand Dashboard** in any group that accepts added pages. A read-only page of **KPI tiles**, **bar, line and pie charts** and **summary tables** over the rows of any table page (On-Demand, Table, Table + Insights, as saved in Git), with Count, Sum or Average (one currency at a time) (DSH-01…DSH-05).
- **Filter row** — Year / Quarter / Month as on Team overview (the current year when nothing is ticked), filters the owners add and Reset filters; tiles open their tab; charts with data labels and Table view, summary tables largest first with the first 10 rows, Show all and Export; "No data for this selection." when empty. Your tab, period and filters are remembered for you (DSH-06, DSH-07, DSH-10, DSH-11).
- **Building an On-Demand Dashboard** — whoever may set the page up (Tool Owner, page and group co-owners, “Set up On-Demand pages”) adds, edits, reorders and removes blocks, tabs and filters, each saved to Git at once as `dashboards/<page>.json`, merged block by block with a change saved at the same time, the result in Background jobs; for everyone else the buttons are disabled with the reason (DSH-08, DSH-09, DSH-12).

DF-160, DF-161, DF-162, SM-101, LIM-22; TC-DSH-01…11.

**Backlog**
- Six follow-ups for custom streams are recorded as OI-17 (parked by the product owner).

PR #372 by ponkritz.

**Changed**
- **Space between charts** — the charts and tables on an On-Demand page's Insights tab, and the blocks of an On-Demand Dashboard, now have the same 18 px gap above and below as beside each other, instead of touching (OND-11).

PR #372 by ponkritz.

## v9.12.0 — 2026-11-23

**Added**
- **Page builder: Pages & menu** — a Tool Owner adds pages of their own without a release of the app: **＋ Add page** (from Admin → Pages & menu, ⋯ on a menu group or a page) asks for the page type (**Table** or **Table + Insights**), name, description, icon and menu group — any group that accepts added pages, or a **new group** — and creates the page in Git at once. Pages are edited (name, type, icon, group, co-owners), reordered and removed (asking first); groups of your own are added, renamed, reordered and removed when empty; built-in groups are configured (accepts added pages, co-owners). The menu, Home and the top bar follow the layout, saved in Git as `menu-layout.json` with queued, merged saves; Customize menu pins and hides added pages (PGB-01…PGB-07, PGB-12, PGB-14).
- **Co-owners of groups and pages** — a group co-owner runs the pages of their group (add, rename, reorder, remove, name page co-owners, set up, edit rows) but not the group; a page co-owner sets up the page and edits its rows. Everything else is disabled with the reason (PGB-08…PGB-11).
- **Permission "Manage pages and menu groups (Tool Owner)"** (permissions 5): Tool Owner only by default and for an access.json saved before (CON-106).

**Changed**
- CoNQ and the On-Demand pages from before are **Table + Insights** pages in On-Demand, unchanged in Git (PGB-13); ＋ Add page… on a page opens the new Add page pop-up (OND-10).

DF-158, DF-159, SM-100, LIM-21; TC-PGB-01…11.

PR #371 by ponkritz.

## v9.11.0 — 2026-11-23

**Added**
- **Custom streams** — the Tool Owner adds a Release page for a new stream without a new version of the app: Admin → Streams → Stream mapping → Custom streams → **＋ Add stream…** with a name, a source (Azure DevOps query connection or Windchill export) and one of the app's release rules by plain name with an example (Like DP, Like IOCC, Like Content, Like Tool Validations, Like S&S IT, Like ECP), fuzzy Feature matching, earlier names and the Epics to match Features in. Saved at once to the shared setup in Git (`custom-streams.json`); Edit renames (the old name kept as an earlier name), Remove asks first and keeps the connection and its data (STR-01, STR-03, STR-04, STR-06).
- Every list of streams follows the built-in and custom streams: the Stream mapping rows, the Release Details menu and Home tile, the stream's Release page with the UI-STANDARDS §10 parts (source bar, counts, Releases | Source data, Time Writing Feature, Planned / Booked hours, Create Feature and bulk create where the rule has it), Pulse Check, the Dashboard delivery counts, the Monthly pack setup, My dashboard and Release naming patterns; a connection belongs to the stream with the longest matching name (STR-02).
- The file read from Git is validated: an unknown rule, CP's tree rule or a built-in stream's name is refused with a clear message, the other streams are used; without “Change the stream mapping” Add stream, Edit and Remove are disabled with the reason (STR-05, STR-07).

DF-155, DF-156, DF-157, SM-99, LIM-20; TC-STR-01…07.

PR #370 by ponkritz.

## v9.10.1 — 2026-11-23

**Changed**
- **Hours and moving greyed out inside the forms** — in the Edit form the Task hours need "Enter planned and actual hours" and moving a Feature's open User Stories needs "Move to another Sprint or PI"; in ＋ Time Writing Task the hours fields need "Enter planned and actual hours" (the Tasks can still be created, without hours). Without the right they are disabled with the reason, instead of being refused only when saving (CON-105).

TC-CON-66.

PR #369 by ponkritz.

## v9.10.0 — 2026-11-23

**Added**
- **On-Demand row IDs** — every row gets a readable ID such as `CONQ-0001` when it is first saved to Git: the next free number, never changed, unique also when several people save at the same time (OND-19).
- **Who added a row and when, and its History** — each row records the work email of the person who added it and the time (Added by / Added on); every saved change is logged automatically with who, when and what changed (old → new), shown as History in the row pop-up; Last updated by / on can be added as columns; two saves of the same row keep both log entries (OND-20, OND-21).
- **Long text and Currency columns** — a paragraph of up to 10,000 characters; an amount with its currency (a default per column, another per row), shown as "1,200.00 EUR". Insights add up a Currency column one currency at a time, never converting (OND-22, OND-23, OND-24).
- **Column descriptions** — how or what to fill, shown under the field in the row pop-up and behind ⓘ on the column heading (OND-25).

**Changed**
- The page file keeps schema 1 with optional new fields; an older app version saving a page drops them (LIM-19). Changing the columns now keeps each row's key, ID and History (OND-26).

DF-152, DF-153, DF-154, SM-98, LIM-19; TC-OND-16…20.

PR #368 by ponkritz.

## v9.9.0 — 2026-11-23

**Changed**
- **Several roles per person** — in People & roles → People, **App access roles** is now a multi-select: a person can hold several roles, and their rights are the union of them. Before, choosing a role there replaced all of the person's roles (KB-77) (CON-104).

TC-CON-65.

PR #367 by ponkritz.

## v9.8.0 — 2026-11-23

**Added**
- **Row keys on On-Demand pages** — every row gets a key the moment it is added, e.g. `CONQ-261123-K7Q2` (the page's key prefix, the date, 4 random characters). It is unique even when several people add rows at the same time and save on their own, and it never changes. The key is the first column, searchable and exported; the prefix is set per page in Set up columns… and fixed once rows have keys; existing rows get keys on the next Save to Git (OND-18).

DF-151; TC-OND-15.

PR #366 by ponkritz.

## v9.7.0 — 2026-11-23

**Added**
- **Insights on the On-Demand pages** — every On-Demand page (CoNQ first) has two tabs, **Data** and **Insights**; the Insights tab holds charts and summary tables of the page's rows that the team defines itself and everyone sees (OND-11).
- **Your own charts and tables** — **＋ Add chart / table** opens a pop-up with a live preview: **Bar / column** (optionally stacked), **Line over time** (by month of a Date column), **Pie / donut** (at most 6 slices, the rest as "Other") or **Summary table** (a pivot with totals); **Count of rows**, **Sum** or **Average** of a Number column; filters on Dropdown / Multi-select values and a from / to month, stated under the title; legend, Data labels and Table view on every chart; **Edit**, **↑ ↓** and **Remove** (asks first) (OND-12…OND-15).
- **Clear counting rules** — a Multi-select row counts once in each of its values and once in every total; empty values and values "not in the list" go to "(none)"; rows without a number or date are left out and counted in the line under the title (OND-13).
- **Saved with the page** — the insights are an `insights` list in the page's own file `on-demand/<page>.json`, saved with Save to Git and merged by chart like rows and columns; validated when read; a chart whose column was removed or changed says so instead of failing (OND-16, OND-17). Only people with *Set up On-Demand pages* change them (CON-103).

DF-148, DF-149, DF-150; LIM-18; TC-OND-09…14.

PR #365 by ponkritz.

## v9.6.0 — 2026-11-23

**Added**
- **On-Demand pages** — a new menu group **On-Demand** of blank pages the team sets up itself; **CoNQ** (*Cost of Non-Quality*) is there from the start, and people allowed to set up the pages add, rename and remove more (OND-01, OND-02, OND-10).
- **Columns of your own** — **Set up columns…** adds, renames, reorders and removes columns, each of type Text, Number, Date, Dropdown (one value) or Multi-select with an option list you define; a change that touches values already in the rows says what happens and asks first: values are kept and marked "not in the list" / "not a number" / "not a date" until changed, a renamed option follows in every row (OND-05, OND-06).
- **Rows in a pop-up** — the page is one shared table (search, sort, row count, Export); ＋ Add row and Edit open the row with a field per column (OND-03, OND-04).
- **Saved to Git** — each page is `on-demand/<page>.json` in the Git data repository, saved with **Save to Git** from the unsaved-changes bar; two saves at the same time are merged by row and column, the later one winning where both changed the same; everything read back is validated (OND-07…OND-09, GIT-17).
- **Two new rights** in Role rights, group *On-Demand*: *Set up On-Demand pages (pages, columns, options)* and *Edit On-Demand data (rows)* — by default every role sees the pages and Tool Owner and Admin may change them, also for an `access.json` saved before (CON-103).

DF-145, DF-146, DF-147, SM-96, SM-97; TC-OND-01…08.

PR #364 by ponkritz.

## v9.5.0 — 2026-11-23

**Added**
- **Counts on every Release page** — Content shows Releases in {Month}; Tool Validations, S&S IT and ECP show Releases in {Month} and Supported (the same releases, as Pulse Check counts them). Completed is left out where the stream's data has no completion event (Content: Supported too); ⓘ What was counted says why (QV-64).
- **Time Writing Feature and hours on DP, CP, S&S IT and ECP** — the Feature of the release's QMS-0025 match with its match %, and the Planned (h) / Booked (h) of its Time Writing Tasks, as IOCC, Content and Tool Validations already show them (QV-65).

**Changed**
- **Release page results in Background jobs** — Refresh / Fetch, Load from Git, imports of Windchill exports and results, Fetch via Windchill tab, Save locations to Git and Load all exports from Git are listed in the top-bar Background jobs, named after the item ("Import Windchill export · S&S IT"), instead of notices on the page; the page keeps the warnings about its data, e.g. "Not refreshed: … The data shown is from …" (QV-63, NAV-36, CON-36).
- **Release pages tidied** (UI-STANDARDS §10) — KPI tile numbers 24px on every page with tiles; IOCC group rows indented by a CSS class; the Windchill Releases controls wrap at 390 px; CP Shared activity's Signed documents right-aligned, its evidence opening with ▸ (QV-62, QV-45). UI-STANDARDS §10 records the owner's accepted points: DP's counting rules behind ⓘ, the stream's own name for the date column, at most three tiles.

**Fixed**
- **Background jobs panel in dark mode** — it was white with almost unreadable text; it now uses the theme's colours (KB-76).

DF-142, DF-143, DF-144; TC-QV-43, TC-QV-44, TC-QV-45, TC-QV-46.

PR #363 by ponkritz.

## v9.4.0 — 2026-11-23

**Fixed**
- **"Add Epics" drop-downs no longer overflow** — in the User Story template pop-up and the Monthly pack setup, a long Epic title no longer pushes the drop-down (and the table) past its box (KB-75, STT-03, PCK-02).

PR #362 by ponkritz.

**Changed**
- **User Story templates as a list** — Admin → Epic & Feature setup → User Story templates shows the templates as a table (Title, Description, Epics, Release Classification, Linked in, Actions) instead of cards; **Edit** and **＋ New template** open a template in a pop-up (STT-03).

TC-STT-03.

PR #362 by ponkritz.

## v9.3.0 — 2026-11-23

**Changed**
- **Every Release page looks the same** — DP, CP, IOCC, Content, Tool Validations, S&S IT and ECP follow UI-STANDARDS §10 (approved by the product owner on 2026-11-23): the source bar (name · source · when fetched, ⓘ, **Show: {month} / All months**, ↻, ⋯), the counts, the tabs **Releases | Source data (n)** and the Releases table with the common columns in one order (Select, Release name ▸, Release, approval or latest date, Documents, the stream's own columns, Time Writing Feature, Planned (h), Booked (h), QMS-0025 match). Nothing counted, matched, written or exported changes except column names and order (QV-62, QV-01, QV-16, QV-24, QV-26, QV-37, QV-45, QV-47, QV-48, QV-52, CON-73, CNB-01).
- **All pages:** the second tab is **Source data (n)** (was Query output / Raw data); the month filter is one **Show** select ({month} / All months) in the source bar (was an "All months" check box on Azure pages and a select inside the Windchill releases panel); the item count moved behind the source bar's ⓘ.
- **DP:** the counts moved above the tabs as three tiles — Releases in {Month}, Completed, Supported — with ⓘ What was counted; the separate "DP releases · {month}" panel is gone; the folded list is now "Supported releases counted"; the bulk toolbar sits in the table's toolbar.
- **CP:** the counts moved above the tabs (Releases in {Month}, Completed, Supported; the QA/QE-signed document count is in the table's count line); one **Releases** panel instead of two panels titled "CP releases · {month}"; the main tab is **Releases** (was CP report); columns Release name ▸, Release (was Version), Release Notes signed, Documents (was Signed documents), Container, Completed, QMS-0025 match; a name's warnings are shown as text instead of a ⓘ tooltip; no Show select.
- **IOCC:** the counts are tiles above the tabs (was a "IOCC releases · {month}" table panel); Type of Release moved after Documents; the name column is **Release name**.
- **Content:** the Title column is named **Release name**; "Select all" reads **Select all shown**.
- **Tool Validations:** the name column is **Release name**.
- **S&S IT / ECP:** the page has the standard page frame; Show moved to the source bar; **Release name ▸** opens the documents (was "▸ n documents" in the Documents column, now a right-aligned count); Latest {date} sits before Documents; Import newer export is **↻** (was ⤒); **ECP:** the main tab is **Releases** (was Projects) and its columns read **Release name / Release** (were Project Name / Project No; CON-86 retired).

TC-QV-43, TC-QV-10, TC-QV-11, TC-QV-25, TC-QV-27, TC-QV-28, TC-QV-33, TC-CNB-01; TC-CON-54 retired.

PR #361 by ponkritz.

## v9.2.1 — 2026-11-23

**Fixed**
- **QMS-0025 board: no extra page scrolling on Windows** — the board table no longer stops at 240 px (now 120 px, about three rows), and any page overflow the measurement misses is taken off the table, so the page does not scroll by a few pixels (BKL-45, KB-74).

TC-BKL-34.

PR #360 by ponkritz.

## v9.2.0 — 2026-11-23

**Changed**
- **Write buttons greyed out with the reason** — before the access roles are loaded (read-only, CON-101), or when your role lacks the action, every button that changes Azure DevOps is disabled instead of opening a form whose send is refused at the end: ＋ New Feature, ＋ Feature, ＋ User Story, ＋ Task, ＋ Time Writing Task, Complete children and Edit on the QMS-0025 board and My Tasks [Board]; Close and Set … to Active; Save, Close and ＋ Add a new activity on Time Writing; Move and the state buttons on Sprint check; Add comment in the Edit form; Create Feature and bulk Create Features on the release pages. A visible line next to the button (once above a table of row buttons) says why — "Read only: the access roles are not loaded yet …" or which permission the role lacks. Nothing changes for people who hold the action; the check before sending stays (CON-102).

DF-139, SM-93; TC-CON-64.

PR #359 by ponkritz.

## v9.1.0 — 2026-11-23

**Changed**
- **Team overview: Year → Quarter → Month as one hierarchy** — quarters belong to their year and months to their quarter (with several years: "Q1 2026", "Jan 2026"); nothing ticked in Year now means the **current year** (it meant every year offered) (OV-16, OV-15).
- **UI standard §8** — the top-bar panel keeps its name **Background jobs**; warnings about the data shown stay on the page (owner decision).

TC-OV-15.

PR #358 by ponkritz.

## v9.0.0 — 2026-11-23

**Changed**
- **Read-only until the access roles are loaded** — access now fails closed: until a roles file (`access.json` from Git storage, or the copy kept in this browser from an earlier read) is loaded, everyone is read-only: every page is in the menu, but nothing can be changed and changes to Azure DevOps are refused before they are sent. A notice at the top of every page says so and what to do (connect Git storage). Before, without `access.json` (or while it was loading, or when it could not be read) everyone could do everything. When Git storage is connected and has no `access.json` yet, the viewer may only set up the first roles file (Set up roles), keeping Manage access for themselves (CON-101, CON-43; design defaults review, decision 2).

**Fixed**
- Access no longer fails open on a new browser while `access.json` loads or when it cannot be read; the Azure DevOps write guard starts closed (KB-71).

DF-139, SM-93; TC-CON-63.

PR #357 by ponkritz.

## v8.0.0 — 2026-11-23

**Added**
- **QMS-0025 Column Options: Save for everyone** — a Tool Owner (the right "Table, chart and page defaults") can save the column choice and order as everyone's default, in the shared views defaults in Git; a person's own Apply still wins, and **Reset to the team default** goes back to it (BKL-47).

TC-BKL-36.

PR #356 by ponkritz.

**Changed**
- **Two people saving the same shared file both keep their change** — saves to the historical hours, the default views, the KPI tracker copy, the connection backups and the Monthly pack template are queued in the order of their time (to the second) and saved as their own commits (`[saved <time>]` in the message). Before each save the file is read again from Git and the change is merged into the latest version by row, page, sheet or connection; where both changed the same entry, the later save wins. "Saved to Git — merged with a change by someone else" and "Waiting to save (N in queue)" show where the save happens; after 3 conflicting tries the change stays in the queue with Retry. The PowerPoint template cannot be merged: the later save wins and an older one is never written. Access, Epic / Feature setup, QE Mapping, the Monthly pack setup and the planning data still refuse a conflict (GIT-17, HIS-04, MYD-09, KPT-03, CON-88, PCK-08; design defaults review, decision 8).

KB-73, DF-141, SM-95; TC-GIT-10.

PR #356 by ponkritz.

**Changed**
- **Team overview period** — Year, Quarter and Month are now multi-select drop-downs at the start of the one filter row, before Region, Role, Team member and Stream; the second period row with its chips and Whole year is gone. Several years can be chosen (none ticked = every year offered). Month depends on Quarter: it offers only the months of the chosen quarters and drops months that are no longer offered; the period is, for each year, the chosen months, else the chosen quarters, else the whole year. Reset filters also returns the period to the header month's year and quarter. A period saved earlier still opens with the same months (OV-11, OV-15, MYD-08).

TC-OV-11, TC-OV-15.

PR #356 by ponkritz.

**Changed**
- **Business time is UTC** (owner decision 1 of the design defaults review) — UTC now decides, for everyone wherever
  they are, which **month** a date belongs to (the header month's default, the month filters and counts of the
  release pages, Pulse Check, the Dashboard, Capacity, Insights, Windchill exports and closures in a month), the
  **month of new month Time Writing Tasks**, which **Sprint / PI is current**, and the **moment a month's plan or
  actuals lock** (the lock day ends at midnight UTC). Before, the app mixed India time, the viewer's own zone and UTC.
  Dates and times shown to you (fetched at, saved at, history) stay in your own time zone (NAV-51, NAV-11, NAV-12,
  QV-18, QV-16, QV-24, QV-53, OV-10, MON-06, MON-07, ATM-08, BKL-31, BKL-43, SET-06).
- **What you will notice outside UTC:** a new month (and a new Sprint day) now starts at your local time of midnight
  UTC — for example at 19:00 / 20:00 on the last day of the month in New York, and at 05:30 on the 1st in India
  instead of midnight. **Existing data near a month end can move to a different month:** an item approved, closed or
  dated in the last or first hours of a month (in your local time) is now counted in its UTC month, so a release,
  document or closure counted in November before may now be counted in October (or the reverse), and the month
  locks a few hours earlier or later than before.

**Fixed**
- The header month, a new month Task's title, the current Sprint and the lock could disagree near a month end (a US
  user saw November while a new Task was titled December; a plan was locked for one person and open for another)
  (KB-72).

DF-140; TC-NAV-51.

PR #356 by ponkritz.

## v7.62.0 — 2026-11-23

**Changed**
- **QMS-0025: State and Assigned to filters** — both are multi-select drop-downs: State (default New + Active) and Assigned to (default Me; any people, or Unassigned); **Reset filters** goes back to the defaults. The **Assigned to me ✕** button is replaced by Me in the Assigned to filter (BKL-46, BKL-21).

TC-BKL-12, TC-BKL-35.

PR #355 by ponkritz.

**Documentation**
- **UI standard, Messages (§8)** — owner decision: the results of actions go to the top-bar **Notifications** panel, next to the running and finished background jobs, instead of into the page; warnings about the data shown, help, empty and loading states stay on the page.

PR #355 by ponkritz.

## v7.61.0 — 2026-11-23

**Changed**
- **QMS-0025: one scroll bar** — the board table fills the screen down to the footer and scrolls on its own; the page no longer scrolls as well (on a phone the page scrolls) (BKL-45).
- **QMS-0025: Source details tab** — the "Source details and dates" table moved from the collapsible section under the board to its own **Source details (n)** tab next to the **QMS-0025** tab (BKL-12).

TC-BKL-01, TC-BKL-34.

PR #354 by ponkritz.

## v7.60.0 — 2026-11-23

**Changed** (owner decision 11)
- **LTE and PI Review snapshots hold all the data** — a snapshot now freezes all the app data present at the moment: the work items with their hours, the release data (release source, release views, Windchill exports, plans), capacity settings, people, baselines and settings (format version 2); earlier snapshots and My views stay out (SNP-05; OI-04 closed).

TC-SNP-02.

PR #353 by ponkritz.

## v7.59.0 — 2026-11-23

**Changed** (owner decision 10)
- **One list of finished states** — Closed, Resolved, Completed and Done count as finished on every page (Pulse Check, the Monthly pack, Planning Overview, Insights, My Tasks, query views); Removed and Cut are not finished (FET-23, KB-70).
- **The close date from the item's history** — a finished item without a Closed Date now counts in the month it was finished: its State Change Date, else its Resolved Date, else its history (read once and kept), and only then its last change (FET-24; DSK-04 adds the read-only history request; CR-PB-08).

DF-138; SM-92; TC-FET-11.

PR #352 by ponkritz.

## v7.58.0 — 2026-11-23

**Changed** (owner decisions on the design defaults review)
- **Monthly pack status "Not set"** — with no status chosen, the pack shows "Not set" with a grey circle instead of a green "On Track" nobody judged (PCK-08).
- **Overloaded means strictly above the limit** — everywhere (Dashboard, Team overview, Settings, Capacity vs Actual): exactly at the limit is no longer Overloaded (CAP-07, OV-14, SET-02; KB-69).
- **A connection without a role is read-only** — a role-less connection (older or hand-edited, also from Git) is Reference, never the writing role; an older Time Writing setup saved before roles existed keeps working (CON-100).
- **"Joined on" is now "Time tracking started"** — the date time tracking started for a person (not the real joining date); "Left on" is unchanged; saved dates are kept (CAP-14, CAP-15).

TC-CON-62, TC-PCK-06.

PR #351 by ponkritz.

## v7.57.0 — 2026-11-23

**Added**
- **Pages fill the width** — every page now fills the width beside the menu, also when the menu is folded, inside a thin border with a margin on each side (top, right, bottom, left; default 10 / 20 / 10 / 20 px), set in Look & feel → Page layout (NAV-50, KB-68).
- **Look & feel** — one page (profile menu) with a tab each: Page layout, Theme and zoom (in step with the top-bar button), Start view and menu, and Table and chart defaults (moved from Admin → Reports; for the roles allowed to change them) (SET-18).

TC-NAV-50, TC-SET-08.

PR #350 by ponkritz.

## v7.56.3 — 2026-11-23

**Fixed**
- **Edit form: Assigned to starts blank** — saving an unassigned item no longer assigns it to you; it stays unassigned unless you pick someone (without the right to assign others: an unticked "Assign to me") (BKL-44, KB-66; design defaults review DEF-05).

**Documentation**
- The owner's answers to the design defaults decisions 5, 7 and 10 are recorded; baseline rules and text dates in imports are in the backlog.

PR #349 by ponkritz.

**Fixed**
- **Person list hidden behind the Time Writing cards** — the list of the top-bar Person picker now opens over the page's sticky KPI cards instead of behind them (KB-67; NAV-48, ACT-22).

PR #349 by ponkritz.

## v7.56.2 — 2026-11-23

**Documentation**
- **UI uniformity agent** — a new change-team agent, `ui-uniformity`, brings pages and components in line with the UI standards (`docs/UI-STANDARDS.md`), one area at a time, without changing what they do; the read-only `review-uiux` checks the result.
- **Design defaults review** — the product owner's answers to the review's decisions are recorded in the report (UTC throughout, access fails closed, Monthly pack status "Not set", Edit form assignee starts blank, Overloaded strictly above, read-only for a connection without a role, …); each is built as its own change.

PR #348 by ponkritz.

## v7.56.1 — 2026-11-23

**Documentation**
- **UI standards (draft, for approval)** — `docs/UI-STANDARDS.md` sets one way for each component type: page layout, panels, forms, pop-ups, tables, buttons, tabs and filters, messages, KPI tiles and charts, the Release pages of every stream, colours and type, and the UI defaults. Each section lists where the app differs today. Nothing in the app changes yet.
- **UI/UX reviewer** — the independent UI/UX review now also lists every UI default (pre-ticked, pre-filled, pre-selected, first tab, default sort and filters) and checks each page against the UI standards.

PR #347 by ponkritz.

## v7.56.0 — 2026-11-23

**Changed**
- **SharePoint storage moved to the backlog** — SharePoint is not functional, so the SharePoint central storage (connection, initialize, pull, autosave) and the Microsoft sign-in are removed from the app (SNP-01…03, IF-04 retired; PROJECT-PLAN.md → Backlog). Shared data already lives in the private Git data repository (Git storage). The KPI tracker still reads its workbook from SharePoint in the desktop app.
- **Snapshots are saved to Git** — LTE and PI Review snapshots are saved as JSON files in `lte-snapshots/` of the Git data repository (`ponkritz/DemandPlanningStorage`), one commit each, as new files only, read back before success, at most 50 MB; the history lists them from Git with links to GitHub (SNP-04, SNP-06…08). Saving needs a Git token that can write and is off with the synthetic sample.
- **Security** — the Content-Security-Policy no longer allows framing the Microsoft sign-in (`frame-src 'none'`); the `@azure/msal-browser` package is removed.

LIM-16; SM-19; DF-22; PT-13 closed; CR-P1-05, CR-P1-06 no longer apply; TC-SNP-01…03.

PR #346 by ponkritz.

## v7.55.1 — 2026-11-23

**Documentation**
- **Independent design defaults review** — the second report of the independent review team (`docs/reviews/2026-11-23-design-defaults-review.md`): every default value and default behaviour in the code, scripts, CI and build settings, judged for safety and against the documents — 85 findings (2 Critical, 6 High, 24 Medium, 53 Low), a full defaults register and the decisions the product owner must make. OI-11 is closed (fixed by GIT-16). Nothing in the app changes.

PR #345 by ponkritz.

## v7.55.0 — 2026-11-23

**Added**
- **Close Task** — on Time Writing a **Close Tasks** mode next to Close Features (tick this month's Tasks, then Close N Tasks), and Close on a month Time Writing Task on My Tasks [Board]; both open the Close pop-up with the hours question (BKL-42).
- **Hours make work Active** — entering hours on a month Time Writing Task sets the Task and its Time Writing story to Active; a Closed one is reopened to Active, and the message names each change (BKL-41).
- **Closing a Feature early** — the Close pop-up also lists the later months' Time Writing Tasks of everyone (ticked, "→ Removed, 0 h"); on Close they are set to 0 h Original Estimate and Removed before anything closes; Tasks with Completed Work are left alone (BKL-43).

DF-136, DF-137; SM-91; TC-BKL-30, TC-BKL-31, TC-BKL-32.

PR #344 by ponkritz.

## v7.54.4 — 2026-11-23

**Fixed** (independent UI/UX review findings 1, 3, 4 and 7)
- **Pop-ups work with the keyboard** — the first field takes the focus, Tab and Shift+Tab stay inside, Escape closes the topmost pop-up (an open list inside it closes first) and the focus returns to the button that opened it (UI-18).
- **A click beside a pop-up no longer loses what was typed** — every Azure DevOps write pop-up and settings editor stays open; pop-ups without input still close on such a click (UI-19).
- **Loading from Git asks before replacing unsaved changes** — Load latest, Update & load, Load latest from Git and Load everything name what would be replaced, also after a save conflict (GIT-16).
- **Edit without a saved PAT** — the PAT field no longer disappears after the first character (BKL-40).

KB-62…65; DF-134, DF-135; TC-UI-11, TC-UI-12, TC-GIT-09, TC-BKL-29.

PR #343 by ponkritz.

## v7.54.3 — 2026-11-23

**Documentation**
- **Independent UI/UX review** — the first report of the independent review team (`docs/reviews/2026-11-23-ui-ux-review.md`): the UI/UX role read every component, page and style sheet in four slices, checked them in the running app (sample data, light and dark mode, 1440px and 390px) and listed 106 findings (3 High, 43 Medium, 60 Low), ranked, with the code locations. KB-53 is reopened: some texts still point to settings pages that do not exist. Nothing in the app changes; the findings are planned as later changes.

PR #342 by ponkritz.

## v7.54.2 — 2026-11-22

**Process**
- **Independent review team** — seven read-only Claude Code agents for an unbiased, line-by-line review of the code: `review-lead` (plans module slices, merges and ranks the findings) and six discrete reviewers — Developer, Tester, Peer review, Code review, UI/UX and Design defaults. Every finding is a Bug, Open Item, Future Item, Improvement or Weak Design with its location and evidence; the report goes to `docs/reviews/`. Method and rules: `docs/reviews/README.md`; DEVELOPMENT-PROCESS §4.

PR #341 by ponkritz.

## v7.54.1 — 2026-11-22

**Documentation**
- **Code Review Backlog** — imported from `ponkritz/DemandPlanning` (`docs/CODE-REVIEW-BACKLOG.md`): 8 P1 fixes (CR-P1-01…08) and 13 Potential Bugs (CR-PB-01…13), linked from the Project Plan's Backlog; each to be confirmed against this repository before it is fixed or closed.

PR #340 by ponkritz.

## v7.54.0 — 2026-11-22

**Changed**
- **The Close pop-up** — Close Features on Time Writing, and Close on a Feature or User Story row of My Tasks [Board] and Sprint check, list everything that would close with a tick box and its #ID (opens it in Azure DevOps): the Feature with its User Stories and Tasks; for a User Story the story alone, or — when it is the last open one — with the Feature, its Time Writing story and Tasks. Your items start ticked, other people's do not; a parent closes only with everything below it; closing a Time Writing Task first asks you to confirm its hours (BKL-39, ACT-18; replaces the follow-up questions of ATM-20).

DF-133, SM-90; TC-BKL-28.

## v7.53.1 — 2026-11-22

**Changed**
- **Footer** — shows only the desktop app download and the version and build, “v{x.y.z} (Build n)”, with Force Update; the build ID, build time and where data is saved are in the Force Update window (NAV-49, NAV-15).

TC-NAV-48, TC-UPD-02.

PR #338 by ponkritz.

## v7.53.0 — 2026-11-22

**Changed**
- **Time Writing cards stay at the top** — Capacity, Planned and Actual hours, Tasks, Monthly update and the last day stay under the top bar however far you scroll (ACT-22).
- **＋ Add a new activity** — now a button in the heading row of Your activities, next to Close Features and Save; the “Add activities” line that looked like a page heading is gone (ACT-20).

TC-ACT-17.

PR #337 by ponkritz.

## v7.52.1 — 2026-11-22

**Fixed**
- **My settings and other short pages** — since v7.52.0 a page with little content shrank to it and sat in the middle of the window; every page now keeps the full width and starts at the top, so all My settings sections have the same width and the tabs no longer move (KB-61, NAV-49).

TC-NAV-48.

PR #336 by ponkritz.

## v7.52.0 — 2026-11-22

**Added**
- **Profile** at the top right — My settings, Classic / Tile view, View as…, Search settings and Customize menu, moved from the menu (NAV-48, SET-15, NAV-46).
- **Footer** on every page — where data is saved, the desktop app, zoom (desktop app), the version and build with Check for updates / Force Update; sticky at the bottom and never covering the page: content ends where the footer starts and the Unsaved changes bar sits above it (NAV-49, NAV-15).
- **⟳ Time Writing** in the top bar — fetches only the Time Writing connection now, as Fetch in Admin → Streams does (FET-22).

**Changed**
- **Person** — one picker in the top bar on Time Writing, My Tasks [Board] and Sprint check, in place of Show work for / Activities of; My dashboard always shows you (NAV-47, ACT-14, MYD-01).
- ↻ Refresh fetches the Time Writing connection first, so a slow on-prem view no longer holds it up (FET-22, KB-60).

**Future plan**
- Hiding the side menu in the tile view is recorded as OI-16.

TC-NAV-47, TC-NAV-48, TC-FET-10; KB-60, OI-16.

PR #335 by ponkritz.

## v7.51.0 — 2026-11-22

**Changed**
- **Complete children per Epic** — Admin → Epic & Feature setup → Setup per Epic has “Offer ‘Complete children’ on the Features of this Epic”, a team setting in the shared setup, on by default; where it is off, the Epic's Features do not offer Complete children (BKL-38, BKL-10).
- **You choose the User Stories** — the Complete children pop-up lists the Epic's User Stories with none ticked, so you decide which to add, and lets you add one of your own (BKL-38, CON-53).

DF-132; TC-BKL-27.

PR #334 by ponkritz.

## v7.50.0 — 2026-11-22

**Added**
- **Home** — the app now opens on Home, first in the menu: a soft-coloured tile per area (My Work, My dashboard, Team Insights, I&D Board, Release Details, Planning & Baselines, QE Mapping, Snapshots & Documents, Admin, My settings), each opening its area and with links straight to its pages; Release Details links each stream; a search filters tiles and pages; only what the person's roles may open is shown (NAV-42, NAV-43, NAV-44).
- **Tile view or classic view** — a button at the top of the menu switches between the tile view (opens on Home) and the classic view (opens on My dashboard, without Home, as before); each person's choice is kept in their browser (NAV-46).

**Changed**
- In the tile view My dashboard is no longer the page the app opens on; it is a tile on Home and stays in the menu; the classic view still opens on it (MYD-01, NAV-46).

DF-122; TC-NAV-42, TC-NAV-46.

PR #318 by ponkritz.

## v7.49.0 — 2026-11-21

**Changed**
- **＋ Time Writing Task runs in the background** — Add n months closes the pop-up at once; the top bar shows the job's progress and result like the other long writes; one job per Feature and person; when it fails part-way it says what failed and which Tasks were made (BKL-37, NAV-36).

TC-BKL-26; DF-125.

PR #333 by ponkritz.

## v7.48.0 — 2026-11-21

**Changed**
- **Time Writing in order of Feature number** — Your activities, the suggestions and Leave and training are listed by the Feature's #ID, lowest first (a Task or story by the Feature above it) (ACT-21).

TC-ACT-16.

PR #332 by ponkritz.

## v7.47.0 — 2026-11-21

**Added**
- **Time Writing titles follow the Feature name** — when a Feature is renamed, its “… - Time Writing” User Story and “{Month} | …” Tasks (everyone's) take the new name automatically and silently the next time the Feature, a story or Task is saved in Edit, or a month Task's hours are saved; only sets made from the old name are renamed — leave, holidays and stories people titled themselves are left alone; no scheduled run (the PAT stays in the browser) (BKL-36).

DF-131, SM-89; TC-BKL-25.

PR #331 by ponkritz.

## v7.46.0 — 2026-11-21

**Changed**
- **＋ Time Writing Task: Assigned to** — the pop-up asks who the Tasks are assigned to, starting at the person creating (anyone in the backlog with the right “Assign new work to other people”); that person is the Assigned To of each Task and of its Time Writing User Story (a new story, or an existing one with no Assigned To; another person's story is never reassigned) (BKL-35).
- **A month that already has a Time Writing Task** — its row says so with the Task's hours; no second Task is created, the hours typed override its hours, and Add asks to confirm first (BKL-35).

DF-130, SM-88; TC-BKL-24.

PR #330 by ponkritz.

## v7.45.1 — 2026-11-21

**Tests**
- **End-to-end tests on a slow machine** — CI also runs every end-to-end scenario with the page on a CPU four times slower (Chromium's throttling), in its own job, so a step that only works because the app is fast fails in CI before users meet it (CI-12).

TC-CI-08.

PR #329 by ponkritz.

## v7.45.0 — 2026-11-21

**Added**
- **My page usage** (My settings) — off unless you turn it on: counts how often you open each page, in this browser only, and lists them most used first; never sent, shared or backed up; turning it off deletes the counts (NAV-45).

DF-129, SM-87; TC-NAV-45.

PR #328 by ponkritz.

## v7.44.1 — 2026-11-21

**Changed (code structure)**
- `src/azureDevOps.ts` (1,037 lines) is split in three: `azureClient.ts` (connection settings, the transport, api-version negotiation, the write guards and the request bodies), `azureRead.ts` (iterations, the backlog fetch and its mapping, field names, team members) and `azureDevOps.ts` (the writes), which re-exports the other two so every import stays as it was. No behaviour changes; the same unit and end-to-end tests pass.

PR #327 by ponkritz.

## v7.44.0 — 2026-11-21

**Added**
- **Admin → Overview warns about Feature setup gaps** — a DP or IOCC bulk creation Epic without a shared Feature setup (its Create Features would skip every row), and shared Feature setups whose Feature DoD is empty, each with a link to Feature setup (ADM-05).

TC-ADM-03.

PR #326 by ponkritz.

## v7.43.0 — 2026-11-21

**Changed (development process)**
- **CI writes the version, release notes and generated documents** — each pull request adds its own change note in `docs/changes/` (bump type and text) instead of editing `package.json` and the top of RELEASE-NOTES.md; after the merge, the new job *Write release commit* sets the version, writes the entry (with the PR number), regenerates the SWBOM and the traceability matrix and pushes one release commit, which the run then builds, tags and publishes. Open pull requests no longer conflict on these files. A run on main is no longer cancelled by the next merge, so every version is tagged (CI-07, CI-09, CI-11; LIM-13 closed).

DF-128, SM-86; TC-CI-05, TC-CI-07.

PR #325 by ponkritz.

## v7.42.4 — 2026-11-21

**Dependencies**
- Daily package update: `source-map-js` 1.2.3 → 1.2.4 (build-time, through Vite). `pnpm audit`: no known vulnerabilities before and after. Majors not taken: Electron 45, TypeScript 7, @types/node 26; Playwright stays at 1.56.1.

PR #324 by ponkritz.

## v7.42.3 — 2026-11-20

**Security**
- **Content-Security-Policy** on the built app: scripts only from the app itself, no inline or evaluated scripts, no plugins or foreign form posts, frames only for the Microsoft sign-in, requests only to https hosts. It narrows script injection as a way to the PATs and Git token kept in the browser. Checked on every menu page in the browser; the desktop app is still to be opened once with it (NFR-09, KB-59).

DF-127, SM-85, KB-59; TC-CSP-01. PR #323 by ponkritz.

## v7.42.2 — 2026-11-20

**Fixed**
- **Sample mode writes nothing** — with the synthetic sample loaded, every write to Azure DevOps is refused before anything is sent, from any page (before, only My Tasks [Board] blocked it) (SMP-05, OI-10).
- **Reset synthetic MVP data** asks first, names what is replaced, is recorded in History and is not offered while the planning data is stored in SharePoint (SMP-06, OI-09).

DF-126, SM-84; TC-SMP-02. PR #322 by ponkritz.

## v7.42.1 — 2026-11-20

**Changed**
- **Faster start** — pages now load when first opened instead of all at start, and the project documents only with the Documentation page: the first download is 814 KB (237 KB compressed) instead of 2.85 MB (830 KB), about 70 % less; a page shows "Loading the page…" for a moment the first time (NFR-08).

TC-PERF-01. PR #321 by ponkritz.

## v7.42.0 — 2026-11-20

**Changed**
- **＋ Time Writing Task asks for the months and hours** — on a Feature or User Story row (Backlogs, My Tasks [Board]) it opens a pop-up: the month in the header first, **＋ Add month** for the next one, any month changeable or removed, and the Original Estimate (and, except for a future month, Completed Work) of each; **Add n months** creates one Task per month by the usual Task rule. A month you already have a Task for is shown and kept; only the hours you type change it (BKL-34).


**Tests**
- E2E: a page reload with the synthetic sample now loads the sample again when the reload beat its background save (slow CI runners left New Feature disabled in TC-EPS-01).

DF-125; TC-BKL-23. PR #320 by ponkritz.

## v7.41.0 — 2026-11-20

**Removed**
- **Built-in Release Classification on New Feature** — the Major / Minor / MLD / Platform Update / Service Pack drop-down is gone from New Feature, and no "Release Classification :" line is written any more; the Parent Epic takes the full width. An Epic's own Release Classification field (Epic setup) is still asked for and still picks its DoD and User Stories (BKL-33, retires BKL-17).
- **Built-in Release Classification and Release / PU (MLD) lists everywhere** — the DP / IOCC Create Features pop-ups offer only the Epic's own Release Classification list (none without one); Release Details → DP has no Release type column; there are no built-in Release (PRD, SFV, DT, IQ/OQ) or PU sets — a bulk Epic without a Feature setup skips its releases; old Release / PU sets in a setup are no longer read; New Feature for an Epic without a setup offers no milestone stories and no PU / Full Release DoD (type the DoD); Content bulk writes no "Release Classification : NA" line (DPF-09; retires DPF-01, BKL-06, QV-61).


**Fixed**
- **Shared connections no longer lost** — saving the stream mapping or the connections to Git merges with the shared setup instead of overwriting it with one computer's list, which had dropped connections other computers added (e.g. a second CP query) for everyone (CON-98, KB-58).
- **Removed connections** — Settings → Streams finds connections dropped from the shared setup in the Git history and restores them, here and for everyone (CON-99).

DF-123, DF-124, SM-83, KB-58; TC-BKL-22, TC-DPF-08, TC-CON-61. PR #319 by ponkritz.

## v7.40.1 — 2026-11-20

**Documentation**
- **AGENTS.md** — instructions for coding agents other than Claude Code (e.g. Codex): follow CLAUDE.md, the checks before every push, the constraints, the roles in `.claude/agents/` as checklists, and one agent per branch and pull request (DEVELOPMENT-PROCESS.md §4, CONFIGURATION-MANAGEMENT.md).

PR #317 by ponkritz.

## v7.40.0 — 2026-11-20

**Added**
- **User Story templates** — Admin → Epic & Feature setup → User Story templates: a shared library of User Stories (title and description) tagged with Epics and Release Classification values (STT-01).
- **Pick templates per Epic** — Setup per Epic offers **＋ Add from templates** (matching ones first) and **Save as template** on a story; picked stories stay linked, so a template change reaches every Epic that uses it in New Feature (ticked) and bulk creation; **Unlink** keeps a copy. A story's description can now be edited in the setup (STT-02).

**Changed**
- The role right *Edit Epic setup value lists* is now *Edit Epic setup value lists and User Story templates*.

DF-121, SM-82; TC-STT-01, TC-STT-02. PR #316 by ponkritz.

## v7.39.0 — 2026-11-20

**Added**
- **DoD and User Stories by Release Classification** — Setup per Epic shows a tab per Release Classification value (the Epic's own list, else the built-in values) after *Epic default*; each value can have its own Definition of Done and User Stories. The value chosen in New Feature picks its set (DPF-07).
- **Release Classification per row in bulk** — DP and IOCC Create Features have a drop-down per release, prefilled from the release number, that picks the row's DoD and User Stories and is written as the Feature's Release Classification (DPF-08).

**Changed**
- The fixed *Release (Major, Minor)* / *PU (MLD, Platform Update)* tabs are replaced by the value tabs; sets saved there still apply to Major / Minor and MLD / Platform Update / Service Pack until a value gets its own.
- DP and IOCC bulk creation use the Epic's own DoD and User Stories when it has a setup; DP's built-in Release / PU sets only when it has none (KB-56).

**Fixed**
- Setup per Epic: the Epic list is at most 600px (or the window) tall with its own scroll bar, its search box stays on top and the list stays in view while the setup scrolls; on a narrow screen it is at most 320px (CON-97, KB-57).

DF-120, SM-81, KB-56, KB-57; TC-DPF-06, TC-DPF-07. PR #315 by ponkritz.

## v7.38.0 — 2026-11-20

**Added**
- **Start date on New Feature** — next to the Target date, empty = today, saved in the Feature's Start Date field. The Feature's Time Writing Tasks start in the Start date's month, never before the current month: a release starting in December gets no November Task (BKL-31).
- **Time Writing up to the Target date** — a new Feature gets one Time Writing Task for every month from its first month up to the Target date's month, and section 4 asks for the Original Estimate (and, for the current month, Completed Work) of each month in a table with totals; the months are shown under the dates and in the summary (BKL-32).


**Fixed**
- **Continue** in New Feature now moves the keyboard focus to the next section only after it is shown; before, the focus could be lost when the page was slow, and section 4 could not take the focus at all (BKL-30, KB-55).

DF-119, SM-80, KB-54, KB-55; TC-BKL-20, TC-BKL-21. PR #314 by ponkritz.

## v7.37.0 — 2026-11-20

**Changed**
- **Setup per Epic** — the Feature setup is redesigned as one screen per Epic (Admin → Epic & Feature setup): the Epic list with *All Epics (defaults)* first and each Epic marked *Uses defaults* or *n of 4 customized*; a preview of a new Feature; and four sections — Fields & title, Definition of Done, User Stories (Release / PU tabs for DP and IOCC), Month Task — each with one **Customize for this Epic** switch. *Use my own version* edits your own copy; one **Save to Git** saves everything. The pop-up editor, the Feature fields and Feature setup tabs and All Epic setups are replaced; old links open the new screen (CON-97; CON-96, EPS-08 retired).
- An Epic without a setup of its own now uses **All Epics** when All Epics has anything set; with All Epics empty, New Feature still offers the built-in PU / Full Release choice (CON-95).

DF-118; TC-CON-60. PR #313 by ponkritz.

## v7.36.2 — 2026-11-20

**Fixed**
- **Feature setup** — the "All shared setups" table is removed: it showed only what each Epic set itself (an inherited DoD read as Missing) and repeated **All Epic setups** (CON-61, CON-62 retired; KB-53).
- **Page names** — texts across the app now name the current pages: My settings, Admin → Streams, Stream options, Epic & Feature setup, People & roles, Capacity & time, Reports, Data & sharing (KB-53).

PR #312 by ponkritz.

## v7.36.1 — 2026-11-20

**Dependencies**
- Daily package update: @azure/msal-browser 5.29.1 → 5.30.0, electron 44.11.4 → 44.11.5. `pnpm audit`: no known vulnerabilities before or after; the minimatch overrides are still needed (without them the audit reports a moderate finding in electron-builder's dependencies). Skipped majors: Electron 45, TypeScript 7, @types/node 26; Playwright stays at 1.56.1.

PR #311 by ponkritz.

## v7.36.0 — 2026-11-19

**Fixed**
- **IOCC bulk Create Features uses the IOCC Feature setup** — without Release / PU sets of its own, the IOCC bulk Epic's Feature setup (its DoD and User Stories) is used, no longer DP's built-in sets; the pop-up says which it uses (QV-61, KB-52).
- **New Feature sections** — the next section no longer waits for a click outside the box: the Definition of Done and User Stories sections end with a **Continue** button that shows the next section and moves the focus to it, as stepped forms usually do (BKL-30, KB-51).

TC-BKL-19, TC-QV-42. PR #310 by ponkritz.

## v7.35.0 — 2026-11-19

**Added**
- **Choose the QE in the bulk pop-up** — in every bulk Create Features (DP, IOCC, Content) each release has a person drop-down, prefilled from the QE Mapping (Content: from Assign all), changeable per row; a release without a QE in the mapping is created once you pick one (DPF-06).

TC-DPF-05. PR #309 by ponkritz.

## v7.34.0 — 2026-11-19

**Changed**
- **Epic & Feature setup** — Epic setup and Feature setup are one Admin page, starting with **All Epic setups**: every Epic with Feature fields or a Feature setup, its fields, title pattern and Feature setup at a glance, searchable, with Fields and Feature setup buttons opening that Epic. Old links open the right section (EPS-08).

TC-EPS-06. PR #308 by ponkritz.

## v7.33.0 — 2026-11-19

**Changed**
- **On-prem fields are drop-downs** — an Epic setup field that names an on-prem field (e.g. Custom.Program) offers, in New Feature, the values of that field found in the fetched on-prem data (EPS-06).
- **The old title fields are gone** — Feature fields are set only in Admin → Epic setup; the Feature setup no longer reads, shows or saves its title fields, and **Remove the old title fields from Git** cleans the stored files. With a Release Classification field in the Epic setup, the built-in Release Classification picker is hidden so it is not asked twice (EPS-07; CON-75, BKL-18 retired).

TC-EPS-05. PR #307 by ponkritz.

## v7.32.0 — 2026-11-19

**Added**
- **Admin → Overview** — setup health in one list: the open Get started steps and the shared-setup checks (unsaved shared changes, no access roles or Tool Owner, no IOCC bulk Epic, no Epic or Feature setup…), each with a link straight to the setting (ADM-01).
- **Unsaved shared changes** — shown on the Overview with Save to Git, and as a count next to ADMIN in the menu (ADM-02).
- **Search settings** — Ctrl K (⌘ K) or Search settings in the sidebar finds any setting by name or topic and opens it (ADM-03).
- **History** — filter the changes by area and text (ADM-04). Undo is not there yet (OI-15).

DF-117; OI-15; TC-ADM-01, TC-ADM-02. PR #306 by ponkritz.

## v7.31.0 — 2026-11-19

**Added**
- **My naming patterns** (My settings) — your own release naming patterns for IOCC, Content and Tool Validations (never DP or CP), kept on this computer. Where you set them they replace the shared ones for you — release names, counts and figures — and **Use the shared patterns** goes back (QV-60).

DF-116; SM-79; TC-QV-41. PR #305 by ponkritz.

## v7.30.0 — 2026-11-19

**Added**
- **Feature setup in layers** — Built in → **All Epics** → the Epic's shared setup → Mine, field by field: the Feature DoD, the optional User Stories and the default estimate of the month Task can each be set on an Epic's setup or inherited from the layer above. **All Epics** (Admin → Feature setup) holds the defaults. The editor shows each field as *Set here* or *Inherited from …*, with **Override here** and **Revert to inherited**. Existing setups are unchanged (every field set) (CON-95, CON-96).

DF-115; TC-CON-59, TC-CON-60. PR #304 by ponkritz.

## v7.29.0 — 2026-11-19

**Added**
- **Epic setup** (Admin → Epic setup, replacing Master data) — per Epic, the extra fields its new Features carry (e.g. Program for DP, Platform for CP): Text, List (from shared value lists), Number or Date; each into the Description, the Title or both; If empty Optional, Warn or Block; an optional on-prem field and a title pattern, with a preview. **Copy to Epics** gives other Epics the same fields (e.g. the ECP Epics). Saved to Git (epic-setup.json) for everyone (EPS-01, EPS-05; SET-10 retired, OI-06 closed).
- **New Feature** asks for the Epic setup's fields (drop-downs for lists, required ones marked): the Title follows the pattern, the Description gets the field lines, an empty Block field stops creation and an empty Warn field is shown (EPS-02).
- **Bulk creation** (DP, IOCC, Content) applies the bulk Epic's setup: an empty Block field skips the release, an empty Warn field creates it and is listed (EPS-03).
- Two new permissions in Role rights: **Edit the Epic setup** (Tool Owner, Admin, Scrum Master) and **Edit Epic setup value lists** (Tool Owner, Admin); an access file saved by v7.27–7.28 gets them as by default (EPS-04).

DF-114; SM-78; OI-06; TC-EPS-01…04. PR #303 by ponkritz.

## v7.28.0 — 2026-11-19

**Changed**
- **My settings and Admin** — your work email, servers and PATs and your own views move to **My settings**, opened from your name at the bottom of the sidebar. The Settings menu group becomes **Admin**, holding the shared setup: Streams, Stream options (Epics to match Features in, Bulk creation Epics, Release counts), Feature setup, People & roles, Capacity & time (now with Historical hours), Reports (Monthly pack, Table and chart defaults), Data & sharing (Git, SharePoint, Other views, Read-only sources, Synthetic sample), Master data and History. Old links open the new place (SET-15; SET-14 retired).
- **Scope chips** — every settings section says whom a change affects: only you, this computer, everyone, or the Tool Owner only (SET-16).

**Added**
- **My views** — your own read-only views on a server you already have a PAT for, under Other views in your menu; kept on this computer only (never in Git, backups or SharePoint) and never a stream, so the release figures do not change (SET-17).

DF-113; SM-77; TC-SET-06, TC-SET-07. PR #302 by ponkritz.

## v7.27.0 — 2026-11-19

**Changed**
- **Role rights as a permission matrix** — every menu area and every action is now a permission of its own, in groups (Work items in Azure DevOps, Release data, Streams, Setup, Capacity and time, People and access, Reports and sharing), and each cell is **Allow**, **Deny** or **Not set** per role. A denial wins over any other role's allow. "Change work items" is split into create, edit fields, change state / close Features, move to a Sprint or PI, enter hours, comment and bulk create, each checked before anything is sent to Azure DevOps; "Manage shared settings" is split per Settings section (capacity, rules, holidays, period control, historical hours, people, capacity roles, Monthly pack setup, table defaults, shared setup, release counts, stream options). New permissions for QE Mapping edits, table export, Monthly pack text, the shared Feature setup and View as. The matrix can be searched, and **Check access** shows for a person and a permission whether it is allowed and which roles allow or deny it. An access.json saved before this version keeps every person's rights (CON-94).

DF-112; SM-76; TC-CON-58. PR #301 by ponkritz.

## v7.26.0 — 2026-11-19

**Changed**
- **Stream mapping locked to the Tool Owner** — a new app access role, Tool Owner (Role rights), alone changes the stream mapping and its query logic: servers, projects and queries of DP, CP, IOCC, Content and Tool Validations, their data sets and the shared release naming patterns. Admins no longer hold it by default; while nobody holds it, those who manage access can, so nobody is locked out; only a Tool Owner changes who holds it, and one must remain (CON-93, CON-42).

**Fixed**
- Monthly pack: a new bullet always takes the focus, so the first letters typed are no longer lost (KB-50).

DF-111; SM-75; KB-49, KB-50; TC-CON-57. PR #300 by ponkritz.

## v7.25.0 — 2026-11-19

**Added**
- **IOCC bulk Feature creation** — Select and Create Features on the IOCC release table, by the DP rules: release type from the release number, DoD and User Stories from the Feature setup of the IOCC bulk Epic, assigned to the QE from the QE Mapping by the release name; 100% matches cannot be selected (QV-59).
- **Bulk creation Epics** (Settings → Stream mapping) — for DP, IOCC and Content, a shared default Epic (saved to Git) and each person's own choice (this browser), which wins; built in DP #13946, Content #22919 (QV-59).

DF-110; SM-74; TC-QV-40. PR #299 by ponkritz.

## v7.24.0 — 2026-11-19

**Added**
- **Release counts for CP, DP and IOCC** — Completed and Supported releases of the month on My dashboard, the CP / DP / IOCC pages, Pulse Check and the Monthly pack; a stream without data for the month uses the counts an Admin entered (Settings → Stream mapping → Release counts), marked as entered, else a placeholder with the reason (QV-58).

DF-109; TC-QV-39. PR #298 by ponkritz.

## v7.23.0 — 2026-11-19

**Added**
- **Epics to match Features in** (Settings → Azure DevOps → Stream mapping): for DP, CP, IOCC and Content, the QMS-0025 Epics whose Features and User Stories their releases are matched to — the Board column, the DP view, the CP report and the existing-Feature check of Create Feature / bulk create; none chosen = the whole board; shared in Git (QV-57).

DF-108; TC-QV-38. PR #297 by ponkritz.

## v7.22.0 — 2026-11-19

**Added**
- **Sprint check → State checks: PI check** — an Active Feature still in an older PI than its Active User Stories is flagged with both PIs and **Move Feature to <PI>** (Iteration Path only, after a confirmation) (ATM-30).

**Changed**
- **Time Writing: ＋ Add a new activity** is a button at the top next to Activities of and opens the form as a pop-up; the activities list keeps the full width (ACT-20; ACT-19 retired).
- **My dashboard → My hours** says why you are not counted in the month (removed, team role not counted, Joined on / Left on, or no month Task yet) instead of showing 0h (CAP-56).

DF-103, DF-107; SM-73; TC-ATM-23, TC-ACT-15, TC-CAP-28. PR #296 by ponkritz.

## v7.21.1 — 2026-11-19

**Fixed**
- **Capacity by team Role only**: whether a person counts for capacity is decided only by their team Role in People & access (Lead and Manager not counted by default) — no longer by their app access role (Admin, People Manager, …) or the People manager tick. Capacity roles shows the team roles only (CAP-57, KB-48).

TC-CAP-29. PR #295 by ponkritz.

## v7.21.0 — 2026-11-19

**Added**
- **My dashboard → Signed by me**: the releases and documents you signed as Author, Reviewer or Approver, per stream (DP, CP, IOCC, Content, Tool Validations, S&S IT, ECP) and in total, for a from–to period you choose (this month, this quarter, this year, last 12 months); your own signature date where the field has one, else the document's approval date; a release counts once you signed any one of its documents; streams without such fields are named; the documents behind the figures are listed (MYD-13).

DF-106; TC-MYD-06. PR #294 by ponkritz.

## v7.20.2 — 2026-11-19

**Fixed**
- **Time Writing: Capacity 0h for yourself** — your capacity (and My dashboard's hours) is now found under every name your work email carries on the board, not one display name; when you are not counted, the Capacity tile says why (removed, role not counted, Joined on / Left on, or no month Task yet) instead of 0h (CAP-56, KB-47).

TC-CAP-28. PR #293 by ponkritz.

## v7.20.1 — 2026-11-19

**Updated**
- Daily package update: electron 44.11.3 → 44.11.4 (desktop app runtime), csstype 3.2.3 → 3.2.4 (types, development only).

**Security**
- `pnpm audit`: no known vulnerabilities (the picomatch ≤ 4.0.7 advisory open in v7.15.1 is no longer reported; picomatch stays 4.0.7, reached only through the build tools).
- This release also carries v7.20.0, whose versioned release was not published because its macOS packaging job got no runner.

PR #292 by ponkritz.

## v7.20.0 — 2026-11-18

**Changed**
- **Sprint check**: the Move to current PI + Sprint panel spans the page; **State checks** look like the backlog tree — each row expands to its User Stories or Tasks, and your own New User Stories can be set **Active** there (their New Feature follows) (ATM-29).

DF-105; SM-72; TC-ATM-22. PR #291 by ponkritz.

## v7.19.0 — 2026-11-18

**Added**
- **Charts: axis names and Data labels** — every chart names its X and Y axes; a Data labels box beside each chart writes the values on it (kept per chart on this computer); Settings → Table defaults → Charts turns them on for all charts (UI-17).

DF-104; TC-UI-10. PR #290 by ponkritz.

## v7.18.0 — 2026-11-18

**Added**
- **Close Features on Time Writing**: a check box next to Save; tick Features and close your own open Tasks, User Stories and the Feature (when nothing of others is open below it) in Azure DevOps after one confirmation; closed month Tasks are read-only (ACT-18).
- **Add a new activity folds** to its heading, folded until opened; the activities list then takes the full width (ACT-19).
- **The side menu folds to icons** with « / » in its header; names on hover; kept per computer (UI-16).

DF-102, DF-103; SM-71; KB-46; TC-ACT-14, TC-ACT-15, TC-UI-09. PR #289 by ponkritz.

## v7.17.0 — 2026-11-18

**Changed**
- **My Activities is now Time Writing and Assigned to Me is now My Tasks [Board]** — in the menu, the page headings, links, help texts, access rights and documents; the pages work as before and saved settings are kept (UI-15).

TC-UI-08. PR #288 by ponkritz.

## v7.16.0 — 2026-11-18

**Added**
- **Zoom in the desktop app**: − / % / + in the sidebar and Ctrl − / Ctrl + / Ctrl 0 / Ctrl + wheel; **Auto** (on by default) fits the page into the window and follows resizing; a hand-set zoom turns Auto off; kept per computer (UI-14).

DF-101; SM-70; TC-UI-07. PR #287 by ponkritz.

## v7.15.1 — 2026-11-18

**Updated**
- Daily package update: oxlint 1.93.0 → 1.94.0 (lint, development only).

**Open**
- picomatch ≤ 4.0.7 (high, ReDoS, GHSA-fc5q-39xc-vjpf), reached only through the build tools (Vite, tinyglobby): the patched 4.0.8 is not published yet, so no override can pin it; not part of the app at run time. Checked daily.

PR #286 by ponkritz.

## v7.15.0 — 2026-11-17

**Added**
- **Release naming patterns**, editable in Settings → Azure DevOps → Stream mapping (`*` any text, `{…}` the release name; Try a Title; shared in Git): Content groups its documents under the Title up to and including _RELEASE; IOCC names releases after "Conformance Verification" and "Test Tools", grouped by those labels; other Titles keep the stream rule (QV-55).

**Fixed**
- **DP Supported Releases** counts only the releases listed for the month (each once), so it is never more than the list (QV-56).

DF-99, DF-100; SM-69; TC-QV-36, TC-QV-37. PR #285 by ponkritz.

## v7.14.0 — 2026-11-17

**Added**
- **Content Create Features**: tick Content releases and create their Features in one go under Epic 22919 — Release Classification NA, DoD "All Documents are approved", one "Review of Deliverables - <title>" story in the current Sprint, the Time Writing story and a 4 h month Task — all assigned to one person chosen in a pop-up (CNB-01, CNB-02, UR-30, SR-34).
- **No duplicates in bulk creation**: in DP and Content Create Features, a release whose QMS-0025 Feature matches it 100 % cannot be selected; a similar Feature below 100 % is named in the pop-up and the release is still created (DPF-05).

DF-98; SM-68; TC-CNB-01, TC-CNB-02. PR #284 by ponkritz.

## v7.13.0 — 2026-11-17

**Added**
- **Type the formula (fx)** in the calculation-profile editor: the utilization formula typed as in Excel (figures in [brackets], + − * / ( ), MAX, MIN, ROUND, IF), starting from the ticks, with insert buttons and a check as you type. It drives Utilization and Planned utilization for each person, and the team figure as the formula on everyone's figures added up (CAP-55).

DF-97; SM-67; TC-CAP-27. PR #283 by ponkritz.

## v7.12.0 — 2026-11-17

**Added**
- **DP QE and bulk Features**: the DP table shows the Release type (Major, Minor, MLD, PU from x.y.z.a), the QE from the QE Mapping and the Possible QEs from the earlier releases of the product; tick releases and Create Features makes each Feature under Epic 13946 with its type’s DoD and User Stories, the Time Writing story and Task, assigned to the QE. The Release and PU sets and the QE Mapping columns are set in Feature setup → Epic 13946 (DPF-01…04, UR-29, SR-33).

DF-95, DF-96; SM-66; TC-DPF-01…04. PR #282 by ponkritz.

## v7.11.0 — 2026-11-17

**Changed**
- **KPI tracker hidden**: the KPI tracker page is no longer in the menu or Customize menu; it stays in the build (the copy in Git is kept) until it is shown again (KPT-01).

TC-KPT-01. PR #281 by ponkritz.

## v7.10.0 — 2026-11-17

**Changed**
- **DP planned releases**: a DP release without a DDT Date is now listed in the months of its Planned / ToBePlanned milestones (SFV, PRD, RPE with a date), marked "planned, not counted" in Month & Year; it is not counted as a Supported or Completed Release (QV-54).

TC-QV-35. PR #280 by ponkritz.

## v7.9.0 — 2026-11-17

**Added**
- **DP Month & Year**: the DP table (Release Details → DP) shows **Month & Year** — the month of each release's DDT Date, which the list filters on, or "No DDT Date" (listed only with All months) — and **Milestones** — each milestone's month and status, ✓ when Done with a date and so counted as Supported in that month — to trace releases missing from a month or a count (QV-53).

TC-QV-34. PR #279 by ponkritz.

## v7.8.0 — 2026-11-17

**Added**
- **KPI tracker** page (Data Insights): the team's KPI tracker Excel from SharePoint, read only, sheet by sheet. The desktop app reads it live with the company sign-in (a sign-in window; no tenant or client ID; GET only, nothing written to SharePoint); an admin's read is saved to Git as kpi-tracker.json, which everyone sees — in the browser and when SharePoint cannot be reached (KPT-01…05, IF-05, UR-28, SR-32).

DF-93, DF-94; SM-65; TC-KPT-01…03. PR #278 by ponkritz.

## v7.7.0 — 2026-11-16

**Fixed**
- **Changes saved to Git now reach everyone while the app is open**: the app checks Git every 5 minutes and when you come back to its window. Newer planning data (capacity, calculation profiles, resources, table defaults …) loads by itself unless you have unsaved changes; any other newer shared file (Monthly pack, QE Mapping, Access, Feature setup, connection setup …) is named in a "Newer data in Git" banner with Reload. Before, others saw your changes only after a reload or restart (GIT-15, KB-45).
- **Table defaults and the fuzzy match threshold are shared**: they are now saved in the planning file in Git; before, they stayed in the browser where they were changed (GIT-14, UI-12, KB-45).

DF-91, DF-92; SM-64; TC-GIT-07, TC-GIT-08. PR #276 by ponkritz.

## v7.6.0 — 2026-11-16

**Added**
- **Key takeaways** in the Monthly pack shows the Capabilities count in its Supported line: "Supported: … ; Capabilities (Projects & Services) = n" — the number of Features in the Capabilities bullet (PCK-12).

DF-90; SM-63; TC-PCK-10. PR #275 by ponkritz.

## v7.5.0 — 2026-11-16

**Changed**
- **Utilization formula builder** in the calculation-profile editor: the formula is shown as Top ÷ Bottom in the profile's own names and changed by ticking terms — Top (counts as utilized, with the planned-hours source) and Bottom (taken off Funded Hours, and Standard Hours); a figure is never in both. The profiles table shows the sentence (CAP-54).

DF-89; SM-62; TC-CAP-26. PR #274 by ponkritz.

## v7.4.0 — 2026-11-16

**Added**
- **Capabilities (Projects & Services)** bullet in the Monthly pack (Actions/Deliverables Realized): "Capabilities (Projects & Services) [n]: Feature, …" — the unique Features under the Epics chosen in Settings → Monthly pack (new Capabilities bullet: label and Epics) with actual hours (Completed Work on a month Time Writing Task) in the month, from anyone (PCK-11).

DF-88; TC-PCK-09. PR #273 by ponkritz.

## v7.3.0 — 2026-11-16

**Changed**
- **Content releases are named by the Title**: the Content page, Pulse Check (Releases, the Content quadrant, period totals), the Monthly pack and every other count use the document Title instead of a release name and number from the paths — one release per unique Title. The Content Releases table shows a Title column and no Release column; a Feature whose title holds the Title is its Time Writing Feature (QV-52).

DF-87; TC-QV-33. PR #272 by ponkritz.

## v7.2.1 — 2026-11-16

**Fixed**
- Monthly pack: a long typed bullet now wraps, and its field grows to show all of it; Enter still adds the next bullet (KB-44, PCK-10).

TC-PCK-08. PR #271 by ponkritz.

## v7.2.0 — 2026-11-16

**Changed**
- **Calculation profiles are all editable**: the built-in Current (v4) and Old Calculation get **Edit** like custom profiles (buckets, capacity base, Absence kinds, NPRA parts, …). A changed built-in profile keeps its place and stays the default, shows "Built-in, changed", and has **Reset to built-in** (CAP-53).

DF-86; SM-60; TC-CAP-25. PR #270 by ponkritz.

## v7.1.1 — 2026-11-15

**Changed**
- Daily package update within the current ranges (transitive, dev): @rolldown/pluginutils 1.1.0 → 1.1.1, postcss 8.5.32 → 8.5.33; graceful-fs 4.2.11 dropped (4.2.12 only). `pnpm audit`: no known vulnerabilities before or after; the minimatch overrides stay. Not updated (new majors): Electron 45, TypeScript 7, @types/node 26; Playwright stays pinned at 1.56.1 (the pre-installed browser).

PR #269 by ponkritz.

## v7.1.0 — 2026-11-14

**Changed**
- **Clean capacity cards**: Pulse Check → Last month shows four cards — Utilization, Funded Hours, Absence, NPRA Hours — each with only its formula in brackets; Overloaded and Has capacity are counted in the Who has capacity table (CAP-52).
- **Terms per calculation profile**: a profile now also chooses which leave kinds make up its **Absence** (unticked leave is ignored, not deducted) and whether its **NPRA Hours** include NPRA-tagged hours and/or Training; **Names** gives every profile, built-in ones included, its own names for Utilization, Funded Hours, Absence, NPRA Hours, Available hours and Project work, used by the cards, columns, charts and formula. Built-in profiles include everything: no figure changes (CAP-52, CAP-45).
- "Contractual hours" is now **Funded Hours** and the setting "Working hours per day" is **Funded hours per day** (CAP-45).

DF-85; SM-59; TC-CAP-24. PR #268 by ponkritz.

## v7.0.0 — 2026-11-14

**Changed**
- **People & access takes names and work emails from Azure DevOps**: the members of the Time Writing connection's team (read automatically when the page opens and after every refresh; ↻ Read the team again) and everyone Assigned To a fetched work item. Names and emails are shown read-only and are no longer typed; **Add a person** and **Add team members from Azure DevOps** are gone — add someone to the team in Azure DevOps and refresh. A person without an email in Azure DevOps is flagged; an email saved before is used until Azure has one. The app access role and the capacity roles link people by the Azure email (CAP-51, CAP-30, CAP-29, CAP-49; CAP-31 retired).
- The People table shows only setup (name, email, app access role, region, role, reports to, employment, Remove); the month figures (status, utilization, hours, available, streams) are on the Team overview and Pulse Check. People with settings who are not in Azure DevOps (historical hours, added by name earlier) are listed apart under "Not in Azure DevOps", their settings kept.

Major version: adding people moves from the app to Azure DevOps (the way users work changes); no data is changed. DF-84; SM-58; LIM-15; TC-CAP-22, TC-CAP-23 (UAT day 9). PR #267 by ponkritz.

## v6.3.1 — 2026-11-14

**Changed**
- Daily package update within the current ranges: @azure/msal-browser 5.29.0 → 5.29.1 (runtime, with @azure/msal-common 16.16.1 → 16.16.2), electron 44.11.1 → 44.11.3 (dev; it brings graceful-fs 4.2.12 next to 4.2.11). `pnpm audit`: no known vulnerabilities before or after; the minimatch overrides stay. Not updated (new majors): Electron 45, TypeScript 7, @types/node 26; Playwright stays pinned at 1.56.1 (the pre-installed browser).

**Fixed**
- Monthly pack: the new bullet now takes the focus without an extra render (a lint warning from v6.3.0, react set-state-in-effect; no change in behaviour, TC-PCK-08).

PR #266 by ponkritz.

## v6.3.0 — 2026-11-13

**Changed**
- **Monthly pack bullets with +**: the text boxes of the 2x2 and the Performance Pulse are replaced by bullets. Every bullet has a **+** that adds a new bullet right below it, and **+ Add bullet** adds one at the end of the box — Actions/Deliverables Realized now takes typed bullets too. Type in place, Enter adds the next one, ✕ removes one. The slides (.pptx, Copy) show each bullet where it was added. Save to Git saves the month's bullets and their place (`anchors` in monthly-pack/<month>.json); files saved before keep their typed lines at the end of each box (PCK-10).

DF-83; SM-57; KB-43; TC-PCK-08. PR #265 by ponkritz.

## v6.2.1 — 2026-11-13

**Changed**
- Daily package update within the current ranges: rolldown 1.2.18 → 1.2.19 (transitive, the bundler of vite; dev). Its WebAssembly fallback binding now resolves @napi-rs/wasm-runtime 1.2.6 with @emnapi 2.0.0-beta.2 (installed only on platforms without a native binding; not on Windows, macOS or Linux x64/arm64). `pnpm audit`: no known vulnerabilities before or after; the minimatch overrides stay. Not updated (new majors): Electron 45, TypeScript 7, @types/node 26; Playwright stays pinned at 1.56.1 (the pre-installed browser). SWBOM regenerated; the new platform-specific rolldown 1.2.19 bindings, @napi-rs/wasm-runtime 1.2.6, @emnapi 2.0.0-beta.2 / 2.2.0 and @tybys/wasm-util 0.10.4 are MIT (read with `npm view`).

PR #264 by ponkritz.

## v6.2.0 — 2026-11-12

**Changed**
- **New Feature on one page, section by section** instead of Next / Back pages: only section 1 (Feature) shows at first, and each section appears when the one before it is done: Definition of Done once section 1 is filled, User Stories once the DoD was checked (clicked into and left), Estimates for the month once the User Stories were chosen and left. The section to fill now is highlighted with what is missing or how to go on; done sections are ticked. Save is at the bottom; Enter in a field no longer creates the Feature (BKL-29).

DF-82; TC-BKL-19. PR #263 by ponkritz.

## v6.1.0 — 2026-11-12

**Changed**
- **New Feature in four steps**: 1 Feature (Parent Epic, title, Assigned to, PI → Sprint, Release Classification, Target date), 2 Definition of Done, 3 User Stories, 4 Estimates for the month (Original Estimate, Completed Work, and a summary). Next opens the following step only when this one is filled and names what is missing; Back and the step buttons keep what was entered; Save is only on the last step, and Enter on an earlier step moves on instead of creating the Feature. Complete Feature children is unchanged (BKL-29).

DF-82; TC-BKL-19. PR #262 by ponkritz.

## v6.0.1 — 2026-11-12

**Changed**
- Daily package update within the current ranges: electron 44.11.0 → 44.11.1, vite 8.3.7 → 8.3.8 (both dev). `pnpm audit`: no known vulnerabilities before or after; the minimatch overrides stay. Not updated (new majors): Electron 45, TypeScript 7, @types/node 26; Playwright stays pinned at 1.56.1 (the pre-installed browser).

PR #261 by ponkritz.

## v6.0.0 — 2026-11-11

**Changed**
- **Settings → People & access** replaces Resources and Access. **People**: one row per person with their Azure DevOps name, **work email**, **app access role**, region, team role, reports to and dates; **Add a person** needs all of them; anyone missing a mapping is flagged, and app access given to an email with no person is listed with *Add as person*. **Role rights**: what each app access role sees and may do. (CAP-49)
- **Remove** asks whether the person **left the team** (on a date; earlier months unchanged) or is **not part of the team** (left out of every month, restorable), and offers to remove their app access too (CAP-48).
- **Capacity roles**: which team roles and app access roles count for capacity. **Lead, Manager and People Manager are no longer counted by default** — they get no capacity and their hours leave the utilization figures; Pulse Check and People & access name them. Everyone else employed in the month and not removed counts (CAP-50).

Major version: who counts for capacity changes on install (team figures of past months change too unless they are locked — lock presented months before updating) and the Settings pages change. DF-80, DF-81; SM-56; TC-CAP-22 (UAT day 9). PR #260 by ponkritz.

## v5.3.2 — 2026-11-11

**Changed**
- Daily package update within the current ranges: @vitejs/plugin-react 6.2.1 → 6.3.0, electron 44.10.2 → 44.11.0, fake-indexeddb 6.2.7 → 6.2.8, oxlint 1.92.0 → 1.93.0, vite 8.3.6 → 8.3.7 (all dev). `pnpm audit`: no known vulnerabilities before or after; the minimatch overrides stay. Not updated (new majors): Electron 45, TypeScript 7, @types/node 26; Playwright stays pinned at 1.56.1 (the pre-installed browser). SWBOM regenerated; the new platform-specific oxlint 1.93.0 and rolldown 1.2.18 bindings are MIT (read with `npm view`).

PR #259 by ponkritz.

## v5.3.1 — 2026-11-09

**Fixed**
- Settings → Capacity & periods → Insight thresholds: each insight is named once (no longer repeated on every threshold row) and the separate Built-in column, which repeated the values, is gone; the built-in value shows under a value only while editing or where it differs (CAP-47).

PR #258 by ponkritz.

## v5.3.0 — 2026-11-09

**Added**
- **Insight thresholds** (Settings → Capacity & periods → Insight thresholds): the limits behind the Team overview insights — month-end forecast (±10%), plan accuracy (15% error, ±20% bias), stream momentum (3-month windows, ±20%, 8 h), resilience (80% / 90%), unusual months (±50%, 8 h, 3 months), plan health colours (75 / 50), persistent overload (3 months) and concentration (top 20%) — are set by roles that manage shared settings, shared in Git and audited, with ranges and the built-in value beside each. The insight texts and Definitions show the values in use. The built-in values are the ones used so far, so nothing changes until they are edited (CAP-47).

DF-79; SM-55; TC-CAP-21 (UAT day 9). PR #257 by ponkritz.

## v5.2.0 — 2026-11-09

**Added**
- **Bucket rules** (Settings → Capacity & periods → Bucket rules): the title words for Unplanned Leave, Sick Leave and PTO, the title words for Training under the absence Epic, and the Training and Other NPRA tags are now set by roles that manage shared settings, shared in Git and audited. A draft shows its effect on the month (Absence hours, Training, Other NPRA, Project work: saved vs draft) before saving; *Use built-in words* restores the defaults. The built-in rules are the words used so far, so no figure changes until the rules are edited. Locked months keep their figures (CAP-46).

KB-42 (accepted): My Activities still recognises a person's leave and training stories by the built-in words. DF-78; SM-54; TC-CAP-20 (UAT day 9). PR #255 by ponkritz.

## v5.1.1 — 2026-11-09

**Changed**
- Clearer names for the utilization figures on every page (Pulse Check, Team overview, Settings → Resources, the profile editor and the formulas): Contractual hours, Absence hours, Available hours, **Project work** (was Work), **Training** (was Trainings), Other NPRA, Common activities, **Total planned** (was Planned / Plan h), **Total actual** (was Utilized), **Actual utilization** (was Utilization) and Planned utilization. "Actual" always means Completed Work, "planned" Original Estimate. No figure changes; the Old Calculation tab keeps its names (CAP-45, CAP-38, CAP-39).

TC-CAP-19. PR #254 by ponkritz.

## v5.1.0 — 2026-11-09

**Added**
- **Profile picker** for Admins on Team overview and Pulse Check → Last month: view the page with another calculation profile (for example with or without absence deducted from capacity). Only that page and only for that Admin; nothing is saved and everyone else keeps the default. The page says which profile is viewed; locked months keep their figures; Lock figures locks the figures of the profile viewed (CAP-44).

**Changed**
- Settings → Capacity & periods: *Funded hours per day* is now called **Working hours per day**; the formulas say "working days employed × Working hours per day (8h)" (CAP-02).

DF-77; SM-53; TC-CAP-18 (UAT day 9). PR #253 by ponkritz.

## v5.0.0 — 2026-11-09

**Added**
- **Calculation profiles** (Settings → Capacity & periods → Calculation profiles): for each bucket — Work, Absence, Trainings, Other NPRA, Common activities — count as utilized, deduct from capacity or ignore; the planned hours (Original Estimate, Original Estimate else Completed Work, or Completed Work); the capacity base (working days × hours per day, or fixed hours a month pro rata), with or without Standard Hours; the shared-time groups counted; status from the recorded or planned utilization. Built-in *Current (v4)* (today's formula, the default) and *Old Calculation*; custom profiles are copied, edited, deleted and made the default by roles that manage shared settings, shared in Git and audited (CAP-41).
- The **default profile** produces every utilization figure (Pulse Check, Team overview, My dashboard, Resources, Monthly pack); its formula is shown with the figures (CAP-42). With *Current (v4)* as the default nothing changes.
- **Lock figures** on Team overview → Utilization (Admins): the month's person figures are kept with the profile used, who locked them and when; every page shows the locked figures with a note until an Admin unlocks the month with a reason (kept as history, audited) (CAP-43).

**Fixed**
- Saving *Edit capacity settings* no longer drops the period control's lock days and month locks (KB-41).

Major version: the capacity settings shared in Git gain the profiles and locked figures. An older version ignores them and drops them if it saves the capacity settings, so everyone who changes shared settings should update first. DF-75, DF-76; SM-52; TC-CAP-16, TC-CAP-17 (UAT day 9). PR #252 by ponkritz.

## v4.2.1 — 2026-11-09

**Changed**
- Daily package update within the current ranges: concurrently 10.0.6 → 10.0.7 (dev). `pnpm audit`: no known vulnerabilities before or after; the minimatch overrides stay. Not updated (new majors): Electron 45, TypeScript 7, @types/node 26; Playwright stays pinned at 1.56.1 (the pre-installed browser).

## v4.2.0 — 2026-11-08

**Changed**
- **Team overview → Old Calculation**: absence booked without an Original Estimate (PTO, sick, unplanned leave, holidays, other absence) now counts its Completed Work in Planned Hours (CAP-40).

## v4.1.1 — 2026-11-08

**Changed**
- Daily package update within the current ranges: @azure/msal-browser 5.28.0 → 5.29.0, oxlint 1.91.0 → 1.92.0. `pnpm audit`: no known vulnerabilities before or after. The pnpm overrides for http-cache-semantics, undici@6 and fast-uri are removed (electron-builder's dependencies now ship the fixed versions); the minimatch overrides stay. Not updated (new majors): Electron 45, TypeScript 7, @types/node 26; Playwright stays pinned at 1.56.1 (the pre-installed browser).

## v4.1.0 — 2026-11-07

**Added**
- **Team overview → Capacity and workload → Workload by person** shows the utilization split per person over the period: Contractual, Absence, Available, Work, Trainings, Other NPRA, Common activities, Plan, Utilized and both utilizations (CAP-39).
- **Team overview → Utilization** (new tab): for one month of the period, the same per-person table as Pulse Check → Last month and the team figure Σ utilized ÷ Σ available, with the region, role and team member filters (CAP-39).

## v4.0.0 — 2026-11-07

**Changed** (utilization figures change on every page)
- **Utilization = Utilized hours ÷ (Contractual hours − Absence hours)**: Contractual = working days employed × hours per day; Absence = PTO + Sick Leave + Unplanned Leave + public holidays + other absence; Utilized = Work + **Trainings** + **Other NPRA** + **Common activities**. Trainings, other NPRA and common activities are no longer deducted from the available hours — they count as utilized hours. Planned utilization uses the same formula with Original Estimate. The team figure is the sum over the people, so Team overview and Pulse Check now agree. Pulse Check shows the split per person; Settings → Resources shows "X h available = C h contractual − A h absence" (CAP-38; CAP-05 and CAP-06 retired; CAP-11, CAP-13, CAP-16, CAP-34 updated). The Old Calculation tab is unchanged.

## v3.6.0 — 2026-11-07

**Added**
- **Team overview → Old Calculation → Count in this calculation**: tick boxes for the shared-time groups **All**, **All-India**, **All-Netherlands** and **All-US** (with each group's hours). An unticked group is left out of everyone's Planned and Actual Hours there; set by Admins, shared in Git; other pages unchanged (CAP-37).

## v3.5.0 — 2026-11-07

**Changed**
- **Team overview → Old Calculation → Standard Hours**: 32 h of Standard Hours now come off every person's Net Capacity (working days × funded hours − Standard Hours). Admins edit them on the tab with a **breakup** (lines of label and hours; the total is their sum), shared with everyone through Git (CAP-36).

## v3.4.0 — 2026-11-07

**Added**
- **Team overview → Old Calculation**: for a chosen month, per person — Net Capacity (working days employed × funded hours per day), Planned Hours (every planned hour, absence, holidays and NPRA included), Planned Utilisation, Available Hours (capacity − planned), Status (from the Planned Utilisation), Actual Hours (every hour recorded) and Actual Utilisation, with a total row (CAP-35).

## v3.3.0 — 2026-11-07

**Added**
- **Settings → Resources → Remove**: a person can be removed (and restored under Removed people). Removed people are left out of every capacity figure — capacity, utilization and team totals, their hours too — on every page; Pulse Check names them (CAP-33).
- **Who counts in capacity**: Settings → Resources shows "Capacity in <Month>: n people, X h available = funded − absence − common activities − NPRA", the people in its Info and an Available column; the Team overview Utilization tile and Workload by person show the number of people and their capacity (CAP-34).
- **My Activities → Add a new activity → Task**: adds a work Task (not Time Writing) under one of the Feature's User Stories with the same fields and rules as a User Story — Title, Description, Sprint (current preselected), Comment, the story's Area Path, assigned to the person shown (ACT-17).
- **Get started opens when the fetch fails**: a missing, wrong or expired token or a broken connection opens Get started with the reason, the token step and Fetch now — also after "Don't show again" (NAV-41).

## v3.2.0 — 2026-11-07

**Changed**
- **Get started**: the work email is now the third step, after the Time Writing connection and your token (PAT). **Detect from my token** reads your email from a work item assigned to, created or changed by you in Azure DevOps (read-only, with your own token); you check it and press Save email. Typing it still works (NAV-39).
- **Get started is short**: each step shows its title, status, field and buttons only; why and how are in its **Info**. Step 2 is **Azure DevOps token (PAT) [QMS-0025]**; step 6 is renamed **TFS APAC settings [DP/CP/IOCC/Content]**. Each token step links to where the token is created (GitHub, Azure DevOps, TFS APAC); an Admin can set those links in the pop-up under Token links (admin), shared in Git with the planning data (NAV-40).

## v3.1.1 — 2026-11-07

**Changed**
- **Get started → Your work email**: the browser now offers the email address it has saved (as Settings → Your work email already did); one click fills it. Nothing is read without the user choosing it (NAV-38).

## v3.1.0 — 2026-11-07

**Added**
- **Get started** (first-time setup) feedback: the pop-up now has a field for each value a step needs — the GitHub token (Connect & load), your work email (Save email) and your Azure DevOps PAT (Save PAT) — next to the button that opens the settings. Each is saved in this browser exactly as its Settings page saves it, never in Git (NAV-38).

## v3.0.0 — 2026-11-07

**Changed** (shared setup and the way people work)
- **One Time Writing Task rule on every page**: New Feature and Complete children, My Activities and ＋ Time Writing Task all create the month Task the same way — "<Month> | <Feature>" under "<Feature> - Time Writing" (the person's own story first), assigned to the person, in the Feature's Area Path and the project root; any month Task of the person for that month under the Feature is reused (New Feature used to match only the exact setup title) (BKL-28, BKL-14).
- **Feature setup**: the Time Writing story and Task templates (titles, descriptions, assignees, Area and Iteration Paths) are removed and no longer used; only the **default hours** of a new month Task remain, now applied on every page unless hours are typed. Existing setup files still load (CON-52, CON-53, CON-61, CON-62; CON-66 retired).
- **＋ Time Writing Task** (Backlogs, Assigned to Me) creates the Task for the **month selected in the header** (BKL-22).

## v2.3.0 — 2026-11-07

**Changed**
- **One way to add a User Story**: the New User Story form, My Activities (short form) and Your own User Story on New Feature use the same rules — the Feature's Area Path; a current or future Sprint, the current one preselected and changeable, checked before anything is written; an optional comment added to the Discussion on every form (BKL-27, ACT-08).
- My Activities → User Story now offers the Sprint (it used the current Sprint only); the New User Story form and New Feature's own story get the Comment field.

## v2.2.0 — 2026-11-07

**Changed**
- **Feature state follows its User Stories**: a Feature becomes Active only when one of its User Stories is Active. Creating a Feature or adding a month Task no longer sets it Active (ACT-10 retired). Setting a User Story to Active (Assigned to Me, Edit) makes its New Feature Active; Assigned to Me and Edit refuse Active for a Feature without an Active User Story; Sprint check → State checks flag a New Feature with an Active User Story (ATM-28).
- **Feature title is free text** on the New Feature form; the Epic's Feature setup overrides it with its title fields when set. Without a setup, the milestone stories take the service and release of a "Program | Service | Release" title, else the whole title (BKL-04).

## v2.1.0 — 2026-11-07

**Changed**
- **One way to create a Feature**: every page — Backlogs, Assigned to Me, Release Details and My Activities — uses the same New Feature form and rules. The Epic's Feature setup applies everywhere (else the built-in rules); the Feature and its User Stories take the Epic's Area Path; the Feature goes to the PI and its stories to the Sprint chosen (current one preselected, changeable); the Time Writing story and Task take the setup's Area and Iteration Paths, else the Feature's area and the project root (BKL-26, BKL-14; KB-39).
- **My Activities → Add a new activity → Feature** opens that New Feature form for the person and month shown, instead of its own short form; the Time Writing Task is for the month shown (ACT-16; ACT-12, ACT-13 retired).

## v2.0.1 — 2026-11-07

**Changed** (dependencies)
- Daily package update within the current ranges: vite 8.3.5 → 8.3.6, @azure/msal-browser 5.27.0 → 5.28.0. `pnpm audit`: no known vulnerabilities before or after; the electron-builder overrides stay. Not updated (new majors): Electron 45, TypeScript 7, @types/node 26; Playwright stays pinned to 1.56.1 (the pre-installed browser).

## v2.0.0 — 2026-11-06

**Changed** (the way people work)
- **My Activities** moves from Testing to **My Work**, first, for everyone with the My Activities area (formerly *Monthly Time Writing* in access.json) (ACT-15, ACT-01).
- **Monthly Time Writing** is removed: the month's tasks and hours are entered on My Activities. Its Team view of every person's month Tasks goes with it (ACT-15; MON-01…05, MON-08…13, MON-16…19 retired).
- **Bulk actions** becomes **Sprint check**: Move to current PI + Sprint and the State checks stay; the month tasks are on My Activities. Creating month Tasks ahead up to a Feature's Target date is removed (ATM-07; ATM-10…12, ATM-18, ATM-21 retired).
- Links to the removed pages (My dashboard, Assigned to Me, Settings hints) open My Activities or Sprint check.

## v1.35.0 — 2026-11-06

**Changed**
- **My Activities**: the **Save** button sits at the top, in the heading row of "Your activities for <Month>" (ACT-02).

**Added**
- **My Activities → Activities of** (top right, beside the page title): show another person's month. Work saved for them is assigned to them and needs the right to create work for others; otherwise saving is refused with the reason (ACT-14).

## v1.34.1 — 2026-11-06

**Changed**
- **My Activities**: the header is one row of tiles of the same size — Capacity, Planned hours, Actual hours, Tasks, Monthly update (a small ring) and the last day to update — instead of a tall Monthly update card beside shorter tiles (ACT-02, ACT-05, ACT-11).

## v1.34.0 — 2026-11-06

**Added**
- **New Feature**: an optional **Your own User Story** (title, description), created under the new Feature in the Sprint chosen (BKL-25).
- **My Activities → Add a new activity → Feature**: **Add a User Story under it** — title, description and an optional comment, in the current Sprint (ACT-13).

**Changed**
- **My Activities layout**: KPI cards on top in the order Capacity, Planned hours, Actual hours, Tasks, with a small **% of capacity** badge on Planned and Actual (Actual also as % of plan); **Unsaved changes** only while you edit; **Your monthly update** with the progress ring and last day beside them; **Suggested missing items** below Your activities; columns **Epic, Activity, Planned, Actual** (ACT-02, ACT-05, ACT-11).
- **My Activities → Feature** is one drop-down you can type into to search (ID, title, Epic) (ACT-04).

**Fixed**
- **Fetch at start**: the Time Writing data was often not fetched when the app opened. The fetch now waits only for the connection setup from Git (at most 10 seconds) and shows in the top bar with its result or why it was skipped (FET-21; KB-38).

## v1.33.0 — 2026-11-06

**Added**
- **My Activities → KPI cards on top**: Tasks, Planned hours and Actual hours (the same figures as Monthly Time Writing for you), your Capacity (as on My dashboard), the Monthly update (% of activities updated, which replaces the ring) and Unsaved changes (ACT-11).
- **My Activities → Add a new activity → Feature**: create a Feature under an Active Epic — title, the mandatory Feature DoD and a description — assigned to you in the current PI, with your month Time Writing task and its hours when ticked; the Feature is then Active (ACT-12, ACT-10).

**Changed**
- **My Activities → Add a new activity**: the Feature list shows only **your** Features (assigned to you, or holding a story or task of yours), with a **search box** — type an ID, a title or an Epic to narrow it (ACT-04).

## v1.32.0 — 2026-11-06

**New**
- **My Activities**: the suggested missing items can be filtered by the Feature's state — **Active**, **New** or **Both** — and **Add all** moves the shown ones into Your activities (saved only with Save) (ACT-09).
- **Add a new activity**: the Feature can be chosen first — all Active and New Features are listed with their Epic, and choosing one fills in the Epic (ACT-04).
- Creating your month task under a Feature that is still **New** sets the Feature to **Active** in Azure DevOps (ACT-10).

**Fixed**
- **My Activities** (under Testing): Features without a task this month are no longer pre-selected in Your activities — they are only **suggestions** (with Epic and ID) in Your monthly update; **Add** puts one in your list, unticking returns it, and nothing is created until Save. This prevents saving tasks by accident (ACT-03, ACT-05; KB-37).

## v1.31.0 — 2026-11-06

**New**
- **Capacity vs Actual** (under Testing, Admin role only): capacity after leave and holidays against the hours booked — tiles for **capacity**, **actual**, **actual utilization** and **headroom / over capacity** against the month before; **12 months** of actual against capacity (bars in red when over); **by person** with % used and Over / On track / Under; **where the hours went** per Epic; Region, Epic and Owner filters (CVA-01…CVA-06).

## v1.30.0 — 2026-11-06

**New**
- **Planning Overview** (under Testing, Admin role only): the team's month on one page — Region, Epic and Owner filters; tiles for **planned utilization**, **delivery** (Features due this month done), **baseline exceptions** (more than 25% over) and **capacity risk**, against the month before where it applies; **workload and capacity** over 12 months (planned and actual hours against capacity, with a table view); an **exception queue** (over 25% baseline, missing baseline, capacity risk) linking to the items; **delivery health** per Epic for the next six months; and **Generate Monthly Pack** (OVW-01…OVW-08). Data completeness waits for its definition.

## v1.29.0 — 2026-11-06

**New**
- **Add a new activity** can add a **User Story** too: choose User Story, then the Epic and Feature, a title, a description and an optional comment; the story is created under the Feature, assigned to you, in the team's current Sprint, and the comment goes to its Discussion (ACT-08).

**Changed**
- **My Activities** (under Testing): two columns — your activities on the left, **Your monthly update** with **Add a new activity** below it on the right (ACT-02, ACT-07).
- **Add a new activity**: the fields are named **Epic** and **Feature**; only Features in state **Active** or **New** are offered; Epics and Features are listed with their ID, and the chosen ones open in Azure DevOps from their ID. The activities list shows each activity's ID as a link too (ACT-04).

## v1.28.1 — 2026-11-06

**Changed** (My Activities, under Testing)
- **Add a new activity** says what it adds: your month's Time Writing task under the Feature (in your Time Writing story there, created when you have none). Streams are the **Active** Epics only. When you already have the task, its current hours are shown and what you save replaces them — never added up, no second task (ACT-04).
- **Your recent updates** removed from Your monthly update: it ran outside its box (ACT-05).

## v1.28.0 — 2026-11-06

**New**
- **Testing** menu heading, for the Admin role only: pages being tried out before they replace others (ACT-01).
- **My Activities** (under Testing): a person's month on one page, in three cards — **Your activities** (month tasks with planned and actual hours; Features still without a task ticked to add; leave and training in a fold-out list), **Add a new activity** (stream, Feature, hours) and **Your monthly update** (progress ring, next last day to update, suggested missing items, recent updates). Same month-task rules as Bulk actions and Monthly Time Writing (ACT-02…ACT-07).

## v1.27.0 — 2026-11-06

**Changed**
- **Training versus leave**: under the Team Holidays and Training Epic a month Task is training (NPRA) when it or its User Story says "Training" — each person's "<Name> | Training | Time Writing" story — or carries a **Training** or **NPRA** tag; the Feature's title is no longer read, because leave and training share one Feature per person. A Training tag counts as NPRA anywhere (CAP-16, CAP-32; KB-35).
- **Historical hours**: an optional **Tag** column marks training / NPRA rows, so leave and training in the same Feature are told apart (HIS-16).
- **Bulk actions → Create month tasks**: the Leave list becomes **Leave and training** — your leave and training stories, each marked, unticked; training is no longer counted as missing work. A type you have no story for (PTO, Training, Sick Leave, Unplanned Leave) shows "Story + task missing" and creates **<Name> | <Type> | Time Writing** with the month's Task, like a Time Writing story (ATM-24, ATM-27).
- **Month locks**: Settings now says **Last day to update the plan / actuals** — the day entered is still open, the month locks from the next day (behaviour unchanged; MON-21, MON-23).

**Fixed**
- **Customize menu and View as** look tidy: full-width sidebar buttons, the menu listed by group with Pinned / In menu boxes, a stacked View as form, and the banner no longer repeats the role (MYD-07, CON-89; KB-36).

## v1.26.3 — 2026-11-06

**Security / dependencies** (daily check)
- `minimatch` 9.0.9 → 11.0.3 (override `minimatch@9`, used by electron-builder → @electron/universal): fixes the moderate advisory GHSA-g3hv-75wg-m249 (denial of service via globparts amplification). `pnpm audit` is clean.
- Updated within the current ranges: `joi` 18.3.1 → 18.3.2.
- Majors not taken: Electron 45, TypeScript 7, @types/node 26; Playwright stays pinned at 1.56.1.

## v1.26.2 — 2026-11-05

**Fixed**
- **Month locks**: every month now has its own planning and actuals lock dates — by default planning locks after the 5th of the month and actuals after the 4th of the next month (both days set in Settings → Capacity & periods → Period control), and any month can get dates of its own or be locked early, with a reason. The locks are kept with the capacity settings in **Git**, so every computer applies the same ones, and are worked out from the current time (checked every minute), so a new month starts open when the month rolls over. Before, locks were kept only in each browser, a month's actuals lock sat on the next month and the Monthly page checked the time only when opened (MON-06, MON-07, MON-21…MON-24, TC-MON-09, TC-MON-10, KB-34).

## v1.26.1 — 2026-11-05

**Fixed**
- **Historical hours**: changing the cut-off month on the import check now applies at once — moving it from October to November brings the October rows in without uploading again. Before, the later months were dropped while the file was read (HIS-15, TC-HIS-10, KB-33).

## v1.26.0 — 2026-11-05

**Added**
- **View as** (Admins only, sidebar footer → View as…): see the app as a chosen **person** — the menu and pages of their roles, their own My dashboard, Assigned to Me, Monthly Time Writing and personal views — or as a **role** alone. Read only: while it is on, nothing is saved to Azure DevOps or Git (refused before anything is sent); a banner names who you view as, with Change and Exit; it is never stored and a reload ends it (CON-89…CON-92, TC-ACC-04, TC-ACC-05, DF-51, SM-30).
- **Settings → Resources lists everyone**: besides the people with Time Writing Tasks, everyone else Assigned To fetched work, the people of the historical hours (leavers included), the Azure DevOps team members (**Add team members from Azure DevOps**, read only; the PAT needs Project and Team, Read) and people added by name — so region, role and dates can be set for all of them (CAP-29…CAP-31, TC-CAP-07, SM-31).

## v1.25.3 — 2026-11-05

**Fixed**
- **Historical hours**: Epic No and Feature No cells are read as Excel writes them ("37753.0", "#37753", several IDs — the first counts); any other text is listed with its row instead of being ignored, and each stream still needing an Epic says why (Feature No not in the fetched data, or neither column filled) (HIS-14, TC-HIS-09, KB-32).

## v1.25.2 — 2026-11-05

**Fixed**
- **Historical hours**: rows whose person is a group now apply to everyone in it, like a regional holiday Feature — **All** for everyone, **All-BLR**, **All-NL** and **All-US** for everyone in that region (Settings → Resources). Holidays under the Team Holidays and Training Epic count as public holidays, other group rows as reserved common time. Before, "All" rows were dropped and "All-BLR" counted as a person (HIS-13, TC-HIS-08, KB-31).
- **Historical hours** import check: rows left out by design (months from the cut-off on, months without hours) are counted apart from the **rows to check** (no person, no month, an unknown group), which are listed open (HIS-03).

## v1.25.1 — 2026-11-05

**Fixed**
- **Historical hours**: holiday rows of the workbook placed under a regional holiday Feature (by their Feature ID) now count for their own person only. Before, they were added up and the total given to everyone in the region, as a single Azure DevOps holiday booking is. Leave counts as absence and trainings as NPRA under the Team Holidays and Training Epic, as in Azure DevOps (HIS-12, TC-HIS-07, KB-30).

## v1.25.0 — 2026-11-05

**Added**
- **Historical hours** (Settings → Historical hours, roles with Manage shared settings): upload the team's planning workbook once and its **TransformedData** sheet brings the planned (Expected) and recorded (Actual) hours of the months before Time Writing in Azure DevOps into My dashboard, the Team overview, Pulse Check and the Monthly pack — people who have left included, by name. Before the cut-off month (default October 2026) only the history counts and the Azure DevOps Time Writing Tasks of those months are left out (they stay in Azure DevOps, the page shows how many); from the cut-off on, only Azure DevOps. The workbook is uploaded from your computer or read straight from the Git data repository (**From Git storage…**). A **Feature ID** column, when present, places the hours under that Azure DevOps Feature and its Epic (HIS-10, HIS-11). Names are matched to Azure DevOps names (checked and changeable before saving), streams without an Epic No are assigned an Epic, and every row not imported is listed with its reason. Kept in the Git data repository (`history-hours.json`), never in the app's source; nothing is written to Azure DevOps (HIS-01…HIS-11, UR-24, SR-28, UC-27, TC-HIS-01…06, DF-50, SM-29, KB-29).

## v1.24.2 — 2026-11-05

**Fixed**
- **S&S IT Supported releases**: a release now counts in every month in which one of its documents was signed (Last Modified), not only in the month of its newest document. The same applies to the month filter of every Windchill export page, the Quarter / Half-year / Year Pulse Check and the Monthly pack (CON-73, QV-33, KB-28).
- **Pulse Check over a Quarter, Half-year or Year** opens much faster the first time (it works out 24 months): DP and CP figures are read once per data set and picked per month (QV-51, KB-27).

## v1.24.1 — 2026-11-05

**Fixed**
- **Pulse Check** no longer freezes the app when opened: it never fetched, but it rebuilt the CP release tree and re-read the Windchill exports for every month shown on every open. The slow steps are now much faster, and the results are kept per data set and reused until the data changes (QV-51, TC-QV-32, KB-27, DF-49).

## v1.24.0 — 2026-11-05

**Added**
- **Expand all** / **Collapse all** above the sidebar menu: open or close every heading and both Release Details lists at once, remembered in this browser (NAV-37, TC-NAV-37).

**Changed**
- **Customize menu**: the **Pinned** box now sits on the left of each page name (MYD-07, TC-MYD-04).

## v1.23.0 — 2026-11-05

**Changed**
- **Team overview** replaces the Dashboard (Phase 3 of the insights plan): six headline tiles — Utilization, Overload and headroom, Plan accuracy, Plan health, Delivery, Forecast — each opening the tab that explains it; the 21 sections now sit in **Capacity and workload**, **Streams** and **Plan quality**, with a trail back. Same calculations; release counts per stream only on Pulse Check (MYD-10, MYD-11, TC-MYD-05; OV-11 updated, OV-13 retired).
- The tiles and the demand chart can be customized like My dashboard (MYD-06).

**Removed**
- The hidden **Insights workspace** and its code (MYD-12; WSP-01…07, SR-26, UR-22, DF-33 retired; LIM-09 closed).

## v1.22.0 — 2026-11-05

**Added**
- **Your own views** (Phase 2 of the insights plan): **Customize** on My dashboard shows, hides and reorders its sections; **Customize menu** pins pages to the top of the menu and hides others; the Dashboard and Pulse Check remember your period and filters. Kept in Git per person (`personal-views/<email>.json`) so they follow you to every computer; admins can save their layout as the default for everyone (MYD-06…MYD-09, TC-MYD-03, TC-MYD-04, DF-48, SM-28).

## v1.21.0 — 2026-11-05

**Added**
- **My dashboard** for everyone, the page the app opens on: your hours against your capacity, your open work and your streams and releases for the month, each count linking to its detail (MYD-01…MYD-04, TC-MYD-01).
- **Pulse Check periods**: Month, or a calendar Quarter, Half-year or Year compared with the period before — releases per stream (each once), change and work opened and closed (QV-50, TC-QV-31).

**Changed**
- **Team insights** access area: the Dashboard, Pulse Check, PI Review and the Insights workspace are shown by default only to Admin and People Manager; every role keeps My dashboard. Existing access files are updated the same way at the next start; change it per role in Settings → Access (MYD-05, TC-MYD-02, SM-27, DF-47).
- First step of the insights consolidation plan (Phase 1 of 3).

## v1.20.0 — 2026-11-05

**Changed**
- **No "v" before the release number** in the Feature titles the app builds (Create Feature on Release Details and the New Feature form): "DP | RSGMS | 3.0.0.2", CP "Care Pathways | 26.6". Features made earlier with "v" still match their release (BKL-24, TC-BKL-14).

**Added**
- **CP Platform releases**: a CP release container titled "PF1.0 <Name>-<Number>" or "PF2.0 <Name>-<Number>" is read straight from its title — the name with its variant ("PF2.0 Carpo") and the number after the last hyphen, letters allowed ("A12") (QV-49, TC-QV-30).

**Dependencies** (daily check 2026-11-05)
- `oxlint` 1.90.0 → 1.91.0 (build-time). Audit unchanged: one moderate advisory in the desktop packager (KB-16, no patched release).

## v1.19.3 — 2026-11-04

**Changed**
- Daily package update: `@vitejs/plugin-react` 6.1.2 → 6.2.1 (build-time; adds `semver` 7.8.6). No new advisories; the open one is unchanged (KB-16, minimatch in the desktop packager, no patched release).

## v1.19.2 — 2026-11-02

**Changed**
- Git history rewritten to remove work email addresses (KB-26): the addresses in old source files are now `name@company.com` and the commit author is ponkritz. Every commit ID changed; the files of every version are unchanged. Re-clone the repository. The version tags are re-pointed separately by the owner.

## v1.19.1 — 2026-11-02

**Security** (security scan: SM-26)
- Links of work items loaded from backups or Git are kept only when they are https (or empty), never `javascript:` or `data:` (KB-06, TC-STO-04).
- Rich-text fields (Description, Acceptance Criteria, …) are turned into text in one linear pass: a crafted 1 MB field no longer freezes the page (KB-03, TC-QV-12).
- The Excel reader refuses a sheet with cells beyond Excel's limits and caps cells and unpacked bytes, so a crafted upload cannot exhaust the tab (KB-04, TC-QEM-01).
- CI: the GitHub Actions are pinned to commit SHAs, and Dependabot opens weekly update pull requests (KB-08, R-07).
- Back up and clean up: a reset marker is applied once whatever its time, so a wrong clock cannot block a later clean-up (KB-25, TC-CON-56).
- Reported, not changed: two work email addresses in early commit history and one as a commit author (KB-26); the dependency advisory in the desktop packager is unchanged (KB-16); no Content-Security-Policy yet (R-08).

## v1.19.0 — 2026-11-02

**Added**
- **Back up and clean up the connections** (Settings → Storage → Shared setup in Git): download a backup of every connection and its query (no PATs), or back up and remove all of them — the backup is also saved to Git, the shared setup and the on-prem data in Git are emptied, and every other computer removes its old connections at its next start. PATs stay per server; the correct connections are then added again (CON-88, TC-CON-56, DF-46, SM-25).

**Changed**
- **New Feature: the Parent Epic starts blank** every time the form opens (QMS-0025, Assigned to Me, Create Feature on Release Details); choose the Epic from the list (BKL-23, TC-BKL-13).

## v1.18.1 — 2026-11-02

**Fixed**
- Settings → Azure DevOps → Stream mapping: **Edit**, **Set up** and **Add query** open the connection pop-up again. It was rendered only with the Other views section, so it showed there but not on Stream mapping (SET-14, KB-24, TC-SET-06).

## v1.18.0 — 2026-11-02

**Changed**
- More tables on the table design default (Columns, move by drag or ↑ ↓, Wrap text, Comfortable / Compact, one Export with Excel or CSV and real dates): Pulse Check's lists (Ongoing activities, Windchill exports, Supported Releases), the CP report, Baselines, Snapshots, Assigned to Me (its tree kept), Bulk actions' state checks, Monthly Time Writing (fields still editable) and Backlog Health (its own Columns dialog and Export CSV replaced) (UI-13, TC-UI-06).
- Summary tables stay plain, without the table toolbar: the Dashboard, Pulse Check's count tables, the capacity summaries, Insights, the Monthly pack KPI table and Documentation (UI-13).
- Still to come: the QMS-0025 backlog, Settings tables and QE Mapping (LIM-14).

## v1.17.0 — 2026-11-02

**Added**
- **One design default for tables** (Settings → Table defaults, shared, audited): every table built on it can resize columns, move them (drag a heading, or ↑ ↓ in the Columns list), show or hide columns, wrap text, switch Compact / Comfortable, and has **one Export** that offers Excel or CSV. Changing the default changes every such table (UI-07…UI-12, TC-UI-04).
- **Dates in exports are real date-times**: Excel gets dates it can show as a long date and time; CSV gets "yyyy-mm-dd hh:mm:ss" (UI-11, TC-UI-05).

**Changed**
- On the default now: every Release Details query output, the Azure release tables and the Windchill releases / projects, unique locations and raw data. Their old buttons (Export CSV, Export releases CSV, Export locations CSV, Columns, Reset widths) are replaced by the table's own controls. The other tables follow in the next versions (LIM-14).

## v1.16.1 — 2026-11-02

**Changed**
- Release Details pages take less room at the top: Refresh from Azure / Windchill and Import newer export are small icon buttons (↻, ⤒; hover for the name), and Load from Git, Connection settings and Remove are in a ⋯ menu (QV-48, TC-QV-28).

## v1.16.0 — 2026-11-02

**Added**
- **QE Mapping → ＋ Add row** opens a pop-up with a field per column; **Save** adds the row and saves the QE Mapping to Git straight away. The **QE Name** is chosen from the Resources list (Settings → Resources), in the pop-up and when editing a QE Name cell (QEM-12, TC-QEM-09).

**Changed**
- **Release Details pages show the consolidation and the raw data as two tabs** instead of the raw rows at the bottom: DP, CP, IOCC, Content and Tool Validations (Releases / CP report | Query output) and every Windchill export (Releases / Projects | Raw data) (QV-47, TC-QV-27).

## v1.15.0 — 2026-11-02

**Added**
- **Several ECP exports, each with its own setup:** the Windchill import has a **Logic** dropdown (Standard / ECP setup); for ECP, **Project details at** chooses the Location folder holding "Project number Project name" (2nd, 3rd… — type 1 is the 2nd), then you name the export (e.g. "ECP - Type 1"). Each ECP export has its own menu entry (with "＋ ECP export" to add another) and its own line in Pulse Check and the Monthly pack; the logic and folder are saved with the export and can be changed on its page (CON-87, TC-CON-55, DF-44).

## v1.14.1 — 2026-11-02

**Changed**
- ECP's release table and its CSV name the columns **Project No** and **Project Name** instead of Release and Release name (CON-86, TC-CON-54).

## v1.14.0 — 2026-11-02

**Changed**
- **QRE is renamed ECP** (menu, Pulse Check, Monthly pack, Create Feature "ECP | …"); an export imported earlier as "QRE" shows as ECP (CON-83, CON-85).
- ECP reads a Location as "Parent folder/Project number Project name/Phase/…": the release is the **second folder**, shown as "<number> <name>" (e.g. "123456 Patient Monitor"), with every document under it; a leading "/" does not count, and a number that is not "PJ-…" is kept as written, never "v<number>" (CON-83, TC-CON-51).

## v1.13.1 — 2026-11-02

**Fixed**
- The QRE export did not reach the QRE page when its file was not called "QRE…": "＋ QRE" (and "＋ S&S IT") now import the file named after the stream, so it becomes that stream's page, Pulse Check and Monthly pack source (CON-85, TC-CON-53, KB-23).

## v1.13.0 — 2026-11-02

**Changed**
- **QRE**: a release is now the Location folder at index 2 whatever its name, and every document anywhere under it counts to it; a "PJ-<number> <name>" folder is still split into number and name. Folders deeper down are no longer read as projects of their own (CON-83, TC-CON-51).

## v1.12.1 — 2026-11-02

**Fixed**
- Leave in Bulk actions still showed "Choose story" when your leave Feature holds one story of yours per leave type (PTO, Sick Leave, Unplanned Leave): each open story of yours is now its own Leave row ("Your name › PTO"), and ticking it creates that month's Task under that story, never duplicated (ATM-26, TC-ATM-18, KB-22).

## v1.12.0 — 2026-11-02

**Added**
- **QRE** joins the default streams under Release Details → Windchill exports: each release is a project "PJ-<number> <name>" read from the Location path at index 2, otherwise read like S&S IT (month, Pulse Check, Monthly pack, QMS-0025 match, Create Feature "QRE | PJ-1234 Name") (CON-83, TC-CON-51).
- **BRITE** has a place at the root of Release Details, not set up yet (CON-84, TC-CON-52).

**Fixed**
- Leave in Bulk actions showed "Choose story" on a shared leave Feature where everyone keeps a story of the same title: your month Task now goes under your own story there (any title), else a new one of yours — never under a colleague's (ATM-25, TC-ATM-17, KB-21).

## v1.11.0 — 2026-11-02

**Added**
- Bulk actions lists your leave Features (PTO, Sick Leave, Unplanned Leave) in a separate **Leave** list, unticked and never counted as missing; tick the leave you take that month (ATM-24, TC-ATM-16).
- **＋ Time Writing Task** on every Feature and User Story row of the QMS-0025 backlog and of Assigned to Me adds this month's Task for you under that Feature, by the Bulk actions rules (BKL-22, TC-BKL-12).

**Changed**
- The QMS-0025 backlog opens filtered to you (Assigned to me ✕), with the items above and below yours; clear it to see everyone's until the next start (BKL-21, TC-BKL-12).

## v1.10.0 — 2026-11-02

**Changed**
- The Absence Epic is now **Team Holidays and Training** (same ID). Training under it — a Task, Story or Feature titled with "Training", such as each person's *Training - Time Writing* story — counts as NPRA, not absence; PTO, Sick Leave, Unplanned Leave and the common holidays stay absence. Bulk actions and Assigned to Me offer the month Task for your own Training story. Settings names the Epic accordingly (CAP-16, TC-CAP-06).

## v1.9.0 — 2026-11-02

**Fixed**
- The work email was lost after an app update (Force Update): the app read it from the first saved connection instead of the Time Writing one and then saved the empty value back (KB-20).

**Changed**
- Your work email is now a setting of its own: Settings → Azure DevOps → **Your work email**, the first section. It is not part of the Time Writing connection or the stream mapping, and updates, Git syncs and connection edits do not change it; the Time Writing connection form no longer asks for it. On the first start the email already on your Time Writing connection is taken over (CON-82, TC-CON-50; DFMEA DF-43; SECURITY-ASSESSMENT SM-22).

## v1.8.0 — 2026-11-02

**Changed**
- Time Writing prompts in Bulk actions and Assigned to Me now cover every Feature where you have a User Story in your name — in any state but Removed, your own Time Writing story included — as well as the Features assigned to you; before, only open stories that were not Time Writing stories counted, so Features shared with a colleague could be missed. On a shared Feature, each person's month Task goes under their own Time Writing story, never under the other person's (ATM-23, TC-ATM-15).

## v1.7.0 — 2026-11-02

**Changed**
- Settings is now its own menu group with one page per area (Azure DevOps, Storage, Access, Feature setup, and for shared roles Capacity & periods, Resources, Master data, Monthly pack, Audit) instead of tabs on one page; the header names the page. Long pages are split into sections shown one at a time — Azure DevOps: Servers and PATs, Stream mapping, Other views, Read-only sources, Synthetic sample; Storage: Git storage, Load from Git, Shared setup in Git, SharePoint; Capacity & periods: Capacity and absence, Holidays and common activities, Period control. The last page and section are remembered, and Get started and the menu's ＋ entries open the section they are about (SET-14, NAV-17, TC-SET-06; NAV-04 retired).

## v1.6.0 — 2026-11-02

**Added**
- Successor and Predecessor IDs: work items read from Azure DevOps keep the IDs of their Successor and Predecessor links (Dependency link type). A view of its own — a connection that is not a stream or a stream's data set, such as an on-prem release query — shows them as **Successor ID** and **Predecessor ID** columns, sortable, searchable and in the CSV. Stream views are unchanged (CON-81, TC-CON-49).

## v1.5.1 — 2026-11-02

**Fixed**
- New users got the admin's work email pre-filled on their Time Writing connection, and with it the admin's access role and "my" work (KB-19). The work email is now personal: it is never written to the shared connection setup in Git, an email in an older file is ignored, a sync keeps the email entered on the computer, and an email inherited from the file is cleared once so each user enters their own (CON-80, TC-CON-48; DFMEA DF-43; SECURITY-ASSESSMENT SM-22).

## v1.5.0 — 2026-11-02

**Added**
- Create Feature on every stream: the IOCC, Content and Tool Validations release tables now end with the same **QMS-0025 match** column as DP, CP and S&S IT — the matched Feature / User Story, else the closest item and **Create Feature** on every release without a Feature, titled "{stream} | {release name} | v{release}" (QV-46, TC-QV-26). Before, these streams offered it only on releases that were not tracked or matched below the threshold.

**Changed**
- The Time Writing Feature column of those tables keeps its match and hours but no longer has its own Create Feature button (one per release, in the new column).

## v1.4.2 — 2026-11-02

**Changed**
- Daily package update: Electron 44.10.0 → 44.10.1 (desktop runtime, patch release); tslib no longer needed in the lockfile. SWBOM regenerated (CI-08).

**Security**
- `pnpm audit`: 1 moderate finding before and after — GHSA-g3hv-75wg-m249 in the build-time minimatch 3.x, 5.x and 9.x copies of electron-builder, which have no patched release in their lines (accepted, KB-16); not shipped. Secret scan of tracked files and history: clean.

## v1.4.1 — 2026-11-01

**Changed**
- Pulse Check: the DP **Supported Releases** list under the release quadrants is folded by default, showing only its title and count; **Show list** opens it when needed and the app remembers the choice per viewer (QV-32, TC-QV-17).

## v1.4.0 — 2026-11-01

**Added**
- Automatic tagging: every merge to main that passes the Windows, macOS and end-to-end builds is tagged `vX.Y.Z` by CI and gets its own GitHub release with both installers, their checksums and its entry from these release notes; nobody tags by hand (CI-10, `scripts/release-entry.mjs`).

**Changed**
- CONFIGURATION-MANAGEMENT.md §2, §4, §5 and §7, README and CLAUDE.md: tagging is done by CI, not after the merge by hand.

**Known issues**
- v1.3.0 (commit `503232d`) has no tag: it was merged before tagging was automatic, and the tag could not be pushed from the development session (LIM-13).

## v1.3.0 — 2026-11-01

**Added**
- Release notes with a version history, and a configuration management plan ([CONFIGURATION-MANAGEMENT.md](CONFIGURATION-MANAGEMENT.md)); every merged change now bumps the version and adds its entry here (CI-09).
- The stream mapping set by an admin in the shared setup in Git (DP, CP, IOCC, Content, Tool Validations and DP's data sets) is enforced for every user at their next start; an admin's change is saved to Git on every Save or Set up, with **Save stream mapping to Git** to write it again (CON-79, #178).

**Changed**
- DEVELOPMENT-PROCESS.md §8 (configuration management) now points to the configuration management plan; CLAUDE.md asks for the version bump and the release-notes entry in every pull request.

## Before v1.3.0 — 17 October to 1 November 2026

Versions 1.0.0 (17 October 2026) to 1.2.2 were released without individual notes; their changes are in the Git history and the merged pull requests up to #177. The main features of that period:

- **Planning and time writing:** Monthly Time Writing with planning and actuals locks, ad-hoc tagging after the planning lock, Assigned to Me, Bulk actions (month Tasks up to the Target date, move to the current Sprint, state checks), shared-activity month Tasks, New Feature / New User Story / Edit work item forms with Discussion, background jobs.
- **Capacity and insights:** capacity model with joining and leaving dates, Dashboard, Pulse Check, Monthly pack (.pptx in the team template), Backlog Health.
- **Release details:** DP from its own query with DDT month counts and the QMS-0025 match; IOCC, Tool Validations and Windchill (S&S IT) release counting; CP release reporting from QA/QE signatures in the release-folder tree query; tree and direct-links queries; Create Feature from every release view.
- **Settings and sharing:** servers with one PAT each, stream mapping, access roles, Feature setup per Epic, shared setup in Git, QE Mapping.
- **Validation Package:** three-level requirements, generated traceability matrix, test, UAT and verification plans, DFMEA, security assessment, known issues, software components and SWBOM, development process, E2E suite, daily dependency and secret check.
