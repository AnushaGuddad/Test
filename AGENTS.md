# Instructions for coding agents (Codex and others)

This repository is worked on by more than one coding agent (Claude Code and Codex). **`CLAUDE.md` holds the working
rules and is the source of truth**. If your tool does not load it by itself, open and read it before any change, and
follow it as if it were written here. This file only points to it and repeats what must never be missed. Where the two
differ, `CLAUDE.md` wins; correct this file in the same pull request.

The skills (`.claude/skills/*/SKILL.md`) and roles (`.claude/agents/*.md`) are plain Markdown files. Read them by path
when your tool does not load them.

## Every change

- **Documents in the same pull request as the code**, never as a follow-up: requirement rows, technical design, test
  cases and the coverage matrix, UAT plan, README, User guide and the Validation Package documents of the changed area.
  The full list is in `CLAUDE.md` → "Keep the documents current with every change".
- **One change note** in `docs/changes/`: the bump type and the release-notes text. Never edit the version or the top of
  `docs/RELEASE-NOTES.md`: CI writes both after the merge.
- **Never delete a row.** Retired requirements and test cases move to `docs/RETIRED-REQUIREMENTS.md`; fixed or closed
  issues move to `docs/FIXED-ISSUES.md`.
- **Written by CI, leave out of the pull request**: `docs/TRACEABILITY-MATRIX.md` and the row counts in `docs/DFMEA.md`
  and `docs/KNOWN-ISSUES.md`. Run `pnpm swbom` and commit the software bill of materials only when `pnpm-lock.yaml`
  changed.
- **Simple English** in every document (`docs/DEVELOPMENT-PROCESS.md` §12).
- **Checks before every push** — all must pass:

  ```
  npx tsc -b
  pnpm lint
  pnpm test
  node scripts/traceability.mjs --check
  pnpm -s build:web
  pnpm test:e2e:changed   # after build:web: the scenarios of what changed (CI-24)
  ```

## UI changes

- Read `.claude/skills/ui-design-system/SKILL.md`, then the `.claude/skills/ui-*/SKILL.md` of every component type you
  touch, and follow them literally (building blocks, pattern, checklist). They apply to every agent, not only Claude
  Code, so the app looks the same whoever builds it. `docs/UI-STANDARDS.md` wins where they differ.
  `pnpm test` runs the UI lint (CI-16): a file may not gain a `window.confirm`, `window.alert`, `h4`, hex colour, inline `style` or
  off-scale font size. A new owner starts with `docs/HANDOVER.md`.

## Constraints (never break these)

- PATs stay in browser / desktop local storage; never in Git or backups. One PAT per server.
- Writes go to dev.azure.com only; on-premises servers are read-only (web app and desktop proxy).
- The desktop updater downloads only from the fixed `desktop-latest` release and verifies SHA-256 (approved
  exception, MOV-05 and MOV-06: `CLAUDE.md` → Constraints). Installers are built and published by CI only; do not tag or
  publish releases by hand.
- No confidential data, personal email addresses or secrets in the repository. Test and sample data is synthetic.

## Roles

`.claude/agents/*.md` describe eight roles and what each owns; `docs/DEVELOPMENT-PROCESS.md` §4 shows the order.

- A change that adds or changes requirement rows, a write path, a trust boundary or an import / export format starts with
  `requirement-gathering` and follows its brief.
- A smaller change may skip the team: do each role's part yourself. Still do the `security` review when it touches a write,
  credentials, Git storage, a format or a trust boundary.
- An agent that cannot run the roles as sub-agents reads them as checklists and does each part itself.
- Ask the user open questions before the work starts, instead of assuming.

A second, independent review team (`review-lead` and six reviewers) reviews the code when asked and never edits it; its
method is in `docs/reviews/README.md`.

## Working next to another agent

- **One agent per branch and pull request.** Do not change a branch another agent is working on.
- Each pull request has its own change note, so pull requests do not conflict on the version, the release notes or
  the generated documents. If a conflict appears in a generated file anyway, take `main`'s version of it.
- Requirement, test-case and risk IDs must stay unique: check the highest ID on `main` and on open pull requests before adding
  one.

## Ask the app coverage

For each new or changed feature, page, setting or on-page action, follow `.claude/skills/ask-app-coverage/SKILL.md`: it keeps **Ask the app** complete. Always: never infer permissions from Git state; never store records or viewer-specific handlers in the search index.
