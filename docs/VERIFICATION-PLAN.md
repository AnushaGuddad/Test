# I&D Quality Demand Planning — Verification Plan

Verification is defined in [TEST-PLAN.md](TEST-PLAN.md) (TP-DPH-001), against the requirements in [REQUIREMENTS-SPECIFICATION.md](REQUIREMENTS-SPECIFICATION.md) (SRS-DPH-001). This page summarises the automated part and the evidence to keep.

## Automated checks (every pull request and every push to main)

- `pnpm lint` (oxlint), with zero errors.
- `scripts/verify-version.mjs`: the package version is `x.y.z`, and a release tag matches it.
- `pnpm test`: Node test runner over `tests/*.test.mjs`, including the document checks: the traceability matrix is current and gap-free (`scripts/traceability.mjs --check`) and the Validation Package documents are consistent (`validation-package.test.mjs`). The coverage per requirement is in TEST-PLAN.md §7 and, generated, in TRACEABILITY-MATRIX.md.
- `pnpm test:e2e` (job "End-to-end tests"): the Playwright suite over the built web app, automating the repeatable UAT scenarios.
- `E2E_CPU_SLOWDOWN=4 pnpm test:e2e` (job "End-to-end tests (slow machine)"): the same suite with the page on a CPU four times slower, to catch timing races (CI-12).
- `pnpm build:web` (`tsc -b && vite build`), which emits `build-info.json`.
- The Windows installer (NSIS) and the macOS universal disk image, each with SHA-256 sums, where CI builds them (Actions variables `BUILD_WINDOWS_INSTALLER` and `BUILD_MACOS_INSTALLER`, each `true` for its installer, CI-14).

## Manual verification

Run the L3 system test cases in TEST-PLAN.md §6 on the environments in §3. Record the results in §8, with the build number.

## Documents with every change

Update the requirements, technical design, test cases and coverage matrix in the same pull request as their related code. Update the UAT plan when a user acceptance case changes. Keep the README and User guide current.

Update the affected component inventory, known issues, DFMEA and security assessment. For a screen change, regenerate its synthetic guide images and clips with the existing screenshot scripts.

CI generates the traceability matrix and software bill of materials after the merge. The Documentation page includes the package of the running build.

## Evidence

Keep the following for each verified build:

- the CI run link (lint, test and build logs);
- `latest.json` and SHA256SUMS from `desktop-latest`;
- the completed result record;
- the Validation Package of the build (VALIDATION-PACKAGE.md with its signatures);
- screenshots for failed or UAT cases;
- the UAT sign-off.

