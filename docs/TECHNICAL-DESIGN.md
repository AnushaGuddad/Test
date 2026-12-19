# I&D Quality Demand Planning — Technical Design

| | |
|---|---|
| Document | TDS-DPH-001 |
| Part of | [VALIDATION-PACKAGE.md](VALIDATION-PACKAGE.md), phase 4 Design outputs |
| Design inputs | [REQUIREMENTS-SPECIFICATION.md](REQUIREMENTS-SPECIFICATION.md) |
| Status | Skeleton. The detail of each area moves here when the area is rewritten in Simple English ([DEVELOPMENT-PROCESS.md](DEVELOPMENT-PROCESS.md) §12). |

## 1. Purpose

The requirements say **what** the app shall do. This document says **how** the app does it.

- It holds the detail that does not belong in a requirement row: labels, exact wording, layout, error texts, file formats, algorithms and code names.
- Each detail sits under the ID of the requirement it belongs to, in the section of that requirement's area.
- The area sections use the same prefixes as the requirements.
- Until an area is rewritten, its detail is still in the requirement rows.

## 2. Architecture overview

| Part | How it works |
|---|---|
| Web app | A single-page app written in TypeScript against the React API and rendered with Preact (`preact/compat`, NFR-10). Vite builds it. GitHub Pages hosts it. There is no server of its own (NFR-01). |
| Desktop app | An Electron shell (`electron/main.cjs`) loads the same built web app from disk. It runs on Windows and macOS (DSK area). The installer and update feed keep the name Demand-Planning-Hub. |
| Desktop proxy | In the desktop app, Azure DevOps, Windchill and SharePoint requests go through the main process (`electron/azure-devops.cjs`, `windchill.cjs`, `sharepoint-file.cjs`). It uses the system certificate store and proxy, so on-premises servers work. It times out after 45 s and removes the PAT from error texts (NFR-03, NFR-05). |
| Azure DevOps | The app reads work items, iterations, areas and fields over REST (IF-01). It writes only a fixed set of fields (IF-02), and only to dev.azure.com. On-premises Azure DevOps Server is read-only, in the web app and in the desktop proxy. Every write is read back (NFR-04). |
| Credentials | PATs stay in browser or desktop local storage. They never go to Git, backups or SharePoint. There is one PAT per server. |
| Local storage | App data is kept in IndexedDB; settings and remembered choices in localStorage (STO area, NFR-02). |
| Git storage | Shared planning data, page files, snapshots and setup are JSON files in a private GitHub repository, read and written through the GitHub contents and Git Data APIs (GIT area, IF-03). Saves are queued and merged (GIT-17). |
| Lazy modules | The first download holds the shell and the Home page. Every other page, the documents and most pop-ups are separate chunks, loaded when first used (`src/appModules.ts`, NFR-08). |
| Documents | The Documentation page bundles `docs/*.md` at build time (`src/docs/index.ts`), so the app shows the documents of its own build (DOC-02). |
| Updates | The web app checks its build manifest (UPD area). The desktop updater downloads only from the fixed `desktop-latest` release and verifies SHA-256 (DSK area). |

## 3. Detail by requirement area

Each section takes the detail of its area when the area is rewritten. Write it under the requirement ID, for example `#### OND-28`.

### Navigation and layout (NAV)

Detail for NAV-xx requirements goes here.

**Tool Validations sources (NAV-63).** `toolSourceRefs` reads the `azure` and `windchill` sources of `tool-validations.json` (their `ref` is a connection id or an export id). `otherMenuViews` takes them out of Other views and returns them as `tool`. `AppSidebar` lists them right after the Tool Validations entry of Release Details. `releasePins` keeps their pin ids and puts them in the group Release Details.

### Overview and Team overview (OV)

Detail for OV-xx requirements goes here.

### Azure DevOps connections and views (CON)

Detail for CON-xx requirements goes here.

### Fetching and saving Azure DevOps data (FET)

Detail for FET-xx requirements goes here.

### Time Writing naming rules (TWN)

Detail for TWN-xx requirements goes here.

### Monthly Time Writing (MON)

Detail for MON-xx requirements goes here.

### My Tasks [Board] (ATM)

Detail for ATM-xx requirements goes here.

### Time Writing backlog view (BKL)

Detail for BKL-xx requirements goes here.

### Read-only query views and Releases (QV)

Detail for QV-xx requirements goes here.

### Dashboard (OVR)

Detail for OVR-xx requirements goes here.

### Capacity model (CAP)

Detail for CAP-xx requirements goes here.

### Baselines (BAS) *(retired)*

The Baselines page was removed (NAV-65). Its rules and release scopes stay in the planning data: `src/baseline.ts` keeps only their types and normalisers, used by `gitStorage.ts` and `planningSplit.ts` (GIT-03).

### Git storage (GIT)

Detail for GIT-xx requirements goes here.

### Snapshots (SNP)

Detail for SNP-xx requirements goes here.

### Settings (SET)

Detail for SET-xx requirements goes here.

### Local storage, backup and recovery (STO)

Detail for STO-xx requirements goes here.

### Web update (UPD)

Detail for UPD-xx requirements goes here.

### Desktop app and updater (DSK)

Detail for DSK-xx requirements goes here.

### Sample data (SMP)

Detail for SMP-xx requirements goes here.

### Documentation (DOC)

Detail for DOC-xx requirements goes here. The first entries:

#### DOC-01, DOC-17

- `src/docs/index.ts` lists the documents (`projectDocs`). Each entry has a file, a tab label and a phase.
- `docPhases` fixes the phases and their order: Start here, 1 Plan, 2 Design inputs, 3 Risk and security, 4 Design outputs, 5 Verification, 6 Validation, 7 Release and transfer, Reference.
- Start here holds the User guide and the Quick start (DOC-12, DOC-16). The other phases follow VALIDATION-PACKAGE.md §1.1.
- `src/pages/DocsPage.tsx` shows one tab row (`role="tablist"`, "Documents"). Each phase is a group with its name above its tabs. Each tab names its phase through `aria-describedby`.
- The Version history tab sits right before Release notes, in phase 7 (DOC-15).
- A phase with no document is not shown.

### User interface (UI)

Detail for UI-xx requirements goes here.

#### UI-61 Group by on every table

- `DataTable` reads `groupFilter` in three ways (`groupMode` in `src/tableGroups.ts`):
  - Left out (the default): Group by only. Filter by column is not added.
  - `true`: Group by and Filter by column, as before (with `filterByColumn` and `defaultGroupBy`).
  - `false`: the table opts out. It has no Group by.
- Group by stands in the table's filter row (`FilterBar`, UI-49). It folds with the row.
  - A table with filters (`toolbar`): Group by comes after Reset filters (as UI-37).
  - A table without filters: Group by gets a filter row of its own, named "Group the table". It has the ▾ fold and shares the line with Columns and Export (`.filter-bar-group-only`).
  - Every control is `--control-height` high (UI-43).
- The columns offered (`offeredByDefault`):
  - A column is offered when two rows share a value, in any case.
  - A right-aligned column (a figure) is not offered.
  - `groupable: true` always offers a column. `groupable: false` never does.
  - A column of the grouping in use stays offered.
  - No column to offer: no Group by control.
- The grouping is part of the person's own view and of the view for everyone (UI-28). Save view for everyone opens its pop-up, which names the grouping.
- A view saved before, without `groupBy`, loads without grouping, or with the table's built-in grouping.
- Tables that opt out (`groupFilter={false}`):
  - Tables in pop-ups: `drill:*`, `sprint-check:time-writing-move`, `dp-milestone-sprints-plan`, `health:time-writing-titles`, `pir-move-after-meeting`, `start-from-file:columns`, `pireview:summary-closed`, `pireview:search`, `dashboard-blocks`.
  - Tables with their own groups or tree: `releases:*` (a Release page's Releases table, which has its own Group by), `time-writing-activities`, `my-work`.
  - Matrices: `dashboard-block:*`, `pulse:cumulative`, `my-hours`, `published-report:*`.
  - A key-value table: `pireview:deck-placeholders`.

#### UI-62 Group by ignores case

- `groupTree` groups by `groupValueKey` (trim and lower case, as `normalValue` in `src/replaceValues.ts`).
- The group label is the spelling most of its rows use. On a tie, it is the first spelling met (as `distinctValues`).
- A row is in a group once, even when one cell holds the value twice in different cases.
- The group key is built from the normalised values. So a group's open or closed state does not depend on its spelling.
- The cells keep their own spelling.
- A pick-list filter (Filter by column) matches in any case. A pick list offers each value once, with the first spelling given (`uniqueOptions`).
#### UI-52 Design defaults page

- Product owner, 18 Dec 2026: "Make design defaults as a separate page in Admin and move sections as tabs", "Also bring in the page layout into this", "Do a clean up".
- Admin → **Design defaults** is the page after Pages & reports (`settingsTabs.ts`, page key `design`). It needs the right "Table, chart and page defaults" (`layout.defaults`). It loads when opened (`DesignDefaultsPage.tsx`, lazy in `AdminPage.tsx`).
- Tabs, in order (`designTabs.ts`): Page layout, Panels, Forms, Pop-ups, Drawers, Tables, Buttons, Tabs & filters, Messages, KPI cards, Charts, Colours & type, Dates & numbers, UI defaults. The last tab is remembered.
- A tab with values to set shows a summary with **Edit…**, **How it looks** and **Fixed rules**. Edit… is a pop-up with the fields, a live preview, Cancel and Save. Save is enabled only after a change (`DesignTabs.tsx`).
- One **Reset to the built-in defaults…** for the page asks first: "Reset every design default?", Cancel, **Reset for everyone**.
- Every save writes an audit entry with the changed keys and the person's name. The values stay in `table-defaults.json` (key `tableDefaults`).
- Old places open the new page (SET-28): `tables`, `pack:tables`, `look:tables` and `pages:tables` (a remembered Pages & reports tab follows).

#### UI-53 Pop-up widths

- Product owner, 18 Dec 2026: "set defaults in terms of percentages"; chose a share of the window with a minimum and a maximum.
- Each size (Pop-up, Wide pop-up, Large editor) is `{ pct, min, max }`. Lists: share 30–100 %, at least 320–800 px, at most 520–1600 px (`widthChoices`).
- The app root gets `--popup-width`, `--popup-wide-width`, `--popup-large-width` as `clamp(min px, pct vw, max px)`. The `.modal` rules keep `min(var(…),100%)`, so a phone uses its whole width.
- Built in: 50 % 480–620 px, 50 % 560–680 px, 90 % 720–1180 px. On a 1440 px screen that is 620, 680 and 1180 px, as before.
- An older file with a number (px) is read as the same width on a 1440 px screen (`widthFromPx`). An unlisted value falls back to the built-in. "At least" above "at most" cannot be saved; when read, the lower limit is lowered.
- The preview draws the widths on a screen of 1024, 1280, 1440, 1920 or 2560 px. Fonts and control heights stay fixed.

#### UI-54 Drawer width

- `--drawer-width`, built in 40 %, 400–520 px (520 px on 1440 px). The `.drawer` rule keeps `min(var(--drawer-width),100vw)`; a phone uses the whole width.
- Whether a row opens in a drawer or a pop-up stays each table's own.

#### UI-55 KPI cards

- Tiles per row: Auto (built in: the count rule of UI-STANDARDS §9), 4, 5 or 6, from 1000 px. Room: Compact (built in) or Roomy.
- `Metrics` reads both from `useTableDefaults()` and sets `data-per-row` and `data-size`. Tile rows built by hand do not follow (LIM-719). A change against last month on a tile is top-10 item D7, not done.

#### UI-56 Filters

- **Filter rows start folded** (built in: open): `FilterBar` (UI-49) starts folded when the person has no own choice for that row (`demand-planning-filter-bars-v1`).
- **The Filter by column row starts shown** (built in: hidden): `DataTable` starts its filter row from `filterRowOpen`.

#### UI-57 Dates and numbers

- Date format: As built in (long dates in text, "5 Dec 2026" in tables), 18 Dec 2026, 2026-12-18 or 18/12/2026. Hour decimals 0, 1 or 2 (built in 2). Thousands separator on (built in) or off.
- The app sets the format once for the helpers of `format.ts` (`setDisplayFormat`): `formatDate`, `formatShortDate`, `formatDateTime`, `formatHours`, `formatInteger`. The PI Review Meeting deck uses these helpers too.
- Exports keep real dates (Excel and CSV) and file names keep YYYY-MM-DD. Text a page formats by itself does not follow (LIM-719).

#### UI-58 Team page layout

- Product owner, 18 Dec 2026: chose "Team default + own".
- Margins top, right, bottom, left (0–64 px) and the border, built in 10 / 20 / 10 / 20 px with the border (`pageLayout` in the design defaults).
- Order: the person's own layout (Look & feel, `demand-planning-page-layout-v1`), else the team default, else built in (`effectivePageLayout`).
- Look & feel shows **Team default** or **Your own layout**. **Use the team default** removes the own layout. A layout saved before this version counts as the person's own.

#### UI-59 Fixed rules per component

- Product owner, 18 Dec 2026: "Every UI / UX design is there — put it in Design Defaults."
- Each tab lists the fixed rules of its kind of component, a line each (`designTabs.ts`), and **Read §n in Documentation →**. The link opens the Documentation page on that heading with `openDocAt` (HLP-06), through the leave guard.
- Tabs without values to set: Panels, Forms, Buttons, Messages, Colours & type, UI defaults.

### Build and deployment (CI)

Detail for CI-xx requirements goes here.

### QE Mapping (QEM)

Detail for QEM-xx requirements goes here.

### Monthly pack (PCK)

Detail for PCK-xx requirements goes here.

### Insights workspace (WSP)

Detail for WSP-xx requirements goes here.

### My dashboard and team insights (MYD)

Detail for MYD-xx requirements goes here.

### Historical hours (HIS)

Detail for HIS-xx requirements goes here.

### Time Writing (ACT)

Detail for ACT-xx requirements goes here.

### Planning Overview (OVW) *(retired)*

Detail for OVW-xx requirements goes here.

### Capacity vs Actual (CVA) *(retired)*

Detail for CVA-xx requirements goes here.

### KPI tracker (KPT)

Detail for KPT-xx requirements goes here.

### DP releases: QE and bulk Features (DPF)

Detail for DPF-xx requirements goes here.

### Content releases: bulk Features (CNB)

Detail for CNB-xx requirements goes here.

### Epic setup (EPS)

Detail for EPS-xx requirements goes here.

### Admin overview, search and history (ADM)

Detail for ADM-xx requirements goes here.

### User Story templates (STT)

Detail for STT-xx requirements goes here.

### On-Demand pages (OND)

Detail for OND-xx requirements goes here.

### Custom streams (STR)

Detail for STR-xx requirements goes here.

### Page builder (PGB)

**Tabs on a built-in page (PGB-41…PGB-43).**

- **Storage.** `builtin-page-tabs.json`, next to the planning data: `{ schema: 1, kind: 'builtin-page-tabs', pages: { teamcapacity: { owners: [...], tabs: [{ id, name }] } } }`. It is not kept in `menu-layout.json`, because older app versions rebuild each placement field by field and would drop the list on their next menu save. Older versions never read or write this file.
- **Reading.** Only pages in `builtinTabHosts` (`src/builtinPageTabs.ts`; Team Capacity only) are kept. Co-owners are work emails, lower case. Tabs follow the PGB-37 rules: a valid page id, a name of up to 40 characters, no repeat, at most 8.
- **Saving.** Queued and merged (GIT-17): tabs by id with `mergePageTabs` (the same function as the page files), co-owners as sets with `mergeOwners`. The merge function is loaded only when a save needs it.
- **Tab pages.** Each tab is an added page created hidden (PGB-19) in the host's menu group (`data-insights`), with the host's co-owners and `tabOf: "teamcapacity"`. A lost list is found again from `tabOf` (PGB-38). Added pages may not take the id `teamcapacity`.
- **Rights.** Tabs: the Tool Owner and the page's co-owners. Co-owners: the Tool Owner only. Both fail closed without the roles file, in View as, without Git, with a read-only token or with the sample.
- **Code.** `TabsHost` (`src/pageTabs.ts`) is the host of a tab list. `pageHost()` adapts an added page; `useBuiltinPageTabs()` adapts a built-in page. `useTabsUi()` gives both the same ⋯ items, tab row and pop-ups. On Team Capacity the ⋯ comes before the page ⚙, which stays last (UI-STANDARDS §6).

**Order of the groups (PGB-44).** Every group entry in `menu-layout.json` can have `order`. A custom group always has one. `menuGroups` uses the orders only when every built-in group has one (`hasGroupOrder`); otherwise it gives the default order: the built-in groups, with the custom groups after On-Demand. `moveGroup` writes 1…n on all groups. `resetGroupOrder` takes the orders off the built-in groups. Equal orders keep the default order. The merge (`mergeMenuLayoutText`) merges `order` field by field, as every other field. An older app drops the built-in orders when it saves; the menu then shows the default order (LIM-731). Admin (Settings) is not a layout group and stays last.

**Order of the pages of the tool (PGB-45).** A built-in group entry can have `pageOrder`, a list of page ids of that group (`builtInPagesInGroup`: Data Insights, My Work, Data & governance; not Release Details). The parser drops unknown ids. `builtInPagesOf` gives the kept order, then the pages not in the list in build order. The sidebar, Customize menu and the Home tiles use it.

**Tab pages and ↑ ↓ (PGB-46).** The Pages table builds its rows per group: pages of the tool, Tool Validations tabs (in Release Details), then each added page followed by its tab pages (`tabOf`). `movePage` leaves out tab pages, moves a shown page past hidden ones, and keeps every field of the page's place (also `contribute`, `contributors`, `sharedRows`, KB-352).

**Renamed pages (PGB-47).** `listOnDemand` marks a page as `moved` when its file stem changed. `pageListChange` reads such a page again, unless it is the page in use with unsaved edits. `usePageGitChanges` lists the folder quietly when the open-app check finds a changed file in `on-demand/`. Menu groups & pages allows no change until `menu.loaded`.

### On-Demand Dashboard pages (DSH)

Detail for DSH-xx requirements goes here.

### Chart options (CHT)

Detail for CHT-xx requirements goes here.

### Tool Validations master list (TVL)

Detail for TVL-xx requirements goes here.

### PI Review (PIR)

Detail for PIR-xx requirements goes here.

### Built-in lists (LST)

Detail for LST-xx requirements goes here.

### Publishing report pages (PUB)

Detail for PUB-xx requirements goes here.

### Guided tour (TOUR)

Detail for TOUR-xx requirements goes here.

### Connection speed (SPD)

Detail for SPD-xx requirements goes here.

### DP milestone Sprints (DMS)

Detail for DMS-xx requirements goes here.

### Project risks (RSK)

Detail for RSK-xx requirements goes here.

### Scope for Improvements (IMP)

Detail for IMP-xx requirements goes here.

### AI Initiatives (AII)

Detail for AII-xx requirements goes here.

### PI review store (DSC)

Detail for DSC-xx requirements goes here.

### Risks, improvements and AI initiatives: setup, pages and rights (REC)

Detail for REC-xx requirements goes here.

### Content / Model Releases (CMR)

Detail for CMR-xx requirements goes here.

### Records custom fields (RCF)

Detail for RCF-xx requirements goes here.

### Create Feature from records (RFE)

Detail for RFE-xx requirements goes here.

### PI Review Testing (PRT)

Detail for PRT-xx requirements goes here.

### People and access change log (PAL)

Detail for PAL-xx requirements goes here.

### Formula columns in query tables (QFC)

Detail for QFC-xx requirements goes here.

### Insights as slides of the PI Review Meeting (PIS)

Detail for PIS-xx requirements goes here.

### Broadcasts (BRD)

Detail for BRD-xx requirements goes here.

### Who adds Insights on Risks, Improvements and AI initiatives (RIN)

Detail for RIN-xx requirements goes here.

### Where the app lives — App address (MOV)

Detail for MOV-xx requirements goes here.

### Page rights on the page (PGR)

Detail for PGR-xx requirements goes here.

### Ask the app (HLP)

The search runs in the browser over the documents bundled in the build (`src/askTheApp.ts`): the User guide ranks first, then the README, then the requirements; passages under "What's new" weigh 0.3. Answers are plain text, never HTML from the documents. The drawer, README and search index load only when the drawer is first opened. Pictures come only from the build's own image files (`mediaUrl`). No network call, no key, no AI.

### Non-functional requirements (NFR)

Detail for NFR-xx requirements goes here.

### Interface requirements (IF)

Detail for IF-xx requirements goes here.
