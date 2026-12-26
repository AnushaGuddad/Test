# I&D Quality Demand Planning — working notes

## Keep the documents current with every change

Update the documents **in the same commit / pull request** as the code, never as a follow-up:

- **Write in Simple English** (`docs/DEVELOPMENT-PROCESS.md` §12): short sentences, active voice, one idea each. Requirement rows: one measurable "shall" sentence per row, with its key numbers. Put the detail (labels, exact texts, layout, formats, algorithms, code names) in `docs/TECHNICAL-DESIGN.md` under the requirement's ID. A new document gets its V-model phase (`src/docs/index.ts`, `docs/VALIDATION-PACKAGE.md` §1.1).
- `docs/REQUIREMENTS-SPECIFICATION.md`: add or change the requirement row(s) (`| ID | text | Ver. | Pri. | Trace |`). Retire a row by prefixing its text with `*(Retired — see …)*` and moving it, with the test cases and design that cover only it, to `docs/RETIRED-REQUIREMENTS.md` (DOC-28); never delete it.
- `docs/TEST-PLAN.md`: a test case in §6 for each new or changed requirement (`**TC-AREA-NN Title** — Req … — L1 \`file.test.mjs\` ("test name") ; browser check …`), plus its row in the §7 coverage matrix and, when relevant, the use-case table. Test-case IDs must stay unique.
- `docs/UAT-PLAN.md`: when a case is marked **UAT**, or a UAT case is retired.
- `README.md`: the user-facing description of the feature.
- **A change note** `docs/changes/<name>.md` (see `docs/changes/README.md`): front matter `bump: major | minor | patch` (major: breaks data, shared setup or the way users work; minor: feature; patch: fix, dependency update, docs), then the release-notes text with the requirement IDs. Do **not** change the version in `package.json` or the top of `docs/RELEASE-NOTES.md`, and do not write the PR number: after the merge CI's release commit sets the version, writes the entry with the PR number and regenerates the SWBOM and the matrix (CI-09, CI-11); CI fails a pull request without a note or with a changed version. CI tags the release commit `vX.Y.Z` and publishes its release (CI-10); do not tag by hand (`docs/CONFIGURATION-MANAGEMENT.md`).
- `docs/APP-MAP.md`: when a page, Admin page, requirement area or file in Git storage is added or removed; then run `node scripts/app-map.mjs` (DOC-33).
- `docs/USER-GUIDE.md` and `docs/QUICK-START.md`: when a task a user follows changes.
- Other files in `docs/` when they describe the changed area (`azure-devops-connection.md`, `VERIFICATION-PLAN.md`).

### Validation Package documents

- `docs/SOFTWARE-COMPONENTS.md`: when a source, script, test or E2E file is added, removed or repurposed. List every file once, with its requirement areas.
- `docs/KNOWN-ISSUES.md`: when a bug, open issue or limitation is opened, fixed or accepted.
  - A new row goes in §1 Open, in its kind's table. Accepted rows stay there.
  - A fixed or closed row moves to the same kind's table in `docs/FIXED-ISSUES.md` (DOC-30). Change only its Status, with the fixing PR. Never delete a row.
  - Add a LIM row only for a limitation a user can hit. A note on what a function does not do goes in the requirement text or in `docs/TECHNICAL-DESIGN.md`.
- `docs/DFMEA.md` and `docs/SECURITY-ASSESSMENT.md`: when a function, control, import/export format or trust boundary changes. Name the DF / R / SM rows in the PR.
- `docs/DEVELOPMENT-PROCESS.md`: when the process changes.

### Requirement levels and traceability

- Requirements have three levels. A new area needs a user requirement (UR) and a system requirement (SR) whose "Refined by" names the area's prefix. Detailed rows need `Ver. | Pri. | Trace` filled.
- Each `| XXX-NN |` requirement row must appear in TEST-PLAN.md; ranges like `ATM-07…09` count. `pnpm test` and `node scripts/traceability.mjs --check` fail on a gap (also levels, UAT days, components, cited IDs).

### Written by CI — leave out of the pull request (CI-11)

- `docs/TRACEABILITY-MATRIX.md`: never edit it by hand. You may run `pnpm trace` to look at it.
- The row counts in `docs/DFMEA.md` (Failure modes analysed) and `docs/KNOWN-ISSUES.md` (Open / Fixed).
- The SWBOM, except when `pnpm-lock.yaml` changed: then run `pnpm swbom` and commit it (it needs the installed packages for licences).

### UI and E2E

- New and changed UI follows `docs/UI-STANDARDS.md` (one way for each component type). Name a deliberate exception in the pull request.
- Build UI with the **UI design skills** in `.claude/skills/` (CI-13): start with `ui-design-system`, then the skill of each component type you touch, and run its checklist before pushing. `pnpm test` fails when a skill names a building block that no longer exists: update the skill in the same change.
- The UI lint (CI-16, `node scripts/ui-lint.mjs`) fails `pnpm test` when a file gains a `window.confirm`, `window.alert`, `h4`, hex colour, inline `style` or off-scale font size. Lower `tests/fixtures/ui-lint-baseline.json` when you remove one.
- User-facing scenarios get an E2E scenario in `e2e/*.e2e.mjs`, named after its UAT test case. Wait for what the step needs, never on time.
- CI runs the scenarios of the changed areas on a pull request (CI-24), all of them after the merge, and all of them every night on a 4x slower CPU (`E2E_CPU_SLOWDOWN=4`, CI-12).

The Documentation page bundles `docs/*.md` at build time (`src/docs/index.ts`), so the app shows the documents of its own build.

## Checks before every push

```
npx tsc -b
pnpm lint
pnpm test
pnpm -s build:web
pnpm test:e2e:changed   # after build:web: the scenarios of what changed (CI-24)
```

## Constraints

- PATs stay in browser / desktop local storage; never in Git or backups. One PAT per server.
- Writes go to dev.azure.com only; on-premises servers are read-only (web app and desktop proxy).
- The desktop updater downloads only from the fixed `desktop-latest` release and verifies SHA-256 — of the built-in repository, or (MOV-05, MOV-06) of the repository Admin → App address names, only in a build with the repository variable `ALLOW_UPDATE_SOURCE_CHANGE=true` and after the person confirms it in the desktop app's own dialog.
- No confidential data, personal email addresses or secrets in the repository. Test and sample data is synthetic.

## Agent team

Eight Claude Code agents in `.claude/agents/` share the work of a change (who owns what: `docs/DEVELOPMENT-PROCESS.md` §4).
Start with `requirement-gathering` when a change adds or changes requirement rows, a
write path, a trust boundary or an import / export format; run the specialists its brief names (agents do not start
other agents); finish with the lead's checklist. A smaller change (a fix inside one function, a document correction)
may skip the team: do each role's part yourself, as `AGENTS.md` describes, and still run `security` when it touches a
write, credentials or Git storage, a format or a trust boundary. Open questions go to
the user before any specialist starts.

A separate **independent review team** of seven agents (`review-lead`, `review-developer`, `review-tester`,
`review-peer`, `review-code`, `review-uiux`, `review-defaults`) reviews the code itself when asked; it never edits code.
Run `review-lead` to plan, each reviewer on its slices, then `review-lead` to merge — see `docs/reviews/README.md`.

## Working next to another agent

Claude Code and Codex both work here. Keep one agent per branch and pull request, and check that a new ID is free on `main` and on open pull requests (`AGENTS.md`).

## Ask the app coverage

For each new or changed feature, page, setting or on-page action, follow `.claude/skills/ask-app-coverage/SKILL.md`: it keeps **Ask the app** complete. Always: never infer permissions from Git state; never store records or viewer-specific handlers in the search index.
