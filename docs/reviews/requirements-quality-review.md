# I&D Quality Demand Planning — Requirements quality review

**Status:** Documentation revision for product-owner and quality review. No application behaviour changes with it.

## 1. Scope

The review covers the three requirement levels of the current application. It rewrites the requirement statements in simpler English: one "shall" per statement, at most 50 words, no vague wording. Independent outcomes of a long statement get their own detailed IDs. The full earlier text, with its conditions, examples, labels and formats, moves to the requirement's own entry in [Technical design](../TECHNICAL-DESIGN.md), so no acceptance detail is lost.

Requirement rows changed or added after the revision was prepared keep their current text. They are listed as "kept as written" below and are rewritten later, area by area. Their design entry holds their full text.

## 2. Requirements quality results

| Measure | Before this revision | After this revision |
|---|---:|---:|
| Active user requirements | 52 | 52 |
| Active system requirements | 59 | 59 |
| Active detailed requirements | 1,827 | 2,646 |
| Retired detailed requirements | 182 | 182 |
| Active statements with exactly one "shall" | 1,216 | 2,688 |
| Active statements with more or fewer than one "shall" | 722 | 69 |
| Active statements above 50 words | 1,607 | 105 |
| Active statements with a selected vague word ("etc.", "and/or", "as needed" …) | 8 | 0 |
| Active detailed requirements with their own design entry | 11 | 2,646 |
| Active test cases | 1,726 | 2,028 |

The revision adds 819 detailed requirements that separate existing behaviour into single outcomes. It adds 302 planned manual verification cases (TEST-PLAN.md §6.52) with individual pass criteria; they stay planned until they are run on a build. Existing test cases keep their evidence.

The remaining statements with more or fewer than one "shall" or more than 50 words are among the 162 rows kept as written (§1). The counts above are taken from the documents of this build: each active statement without its design link and code formatting.

## 3. Implementation and verification evidence

Each design entry starts with its references: the system requirement, the planned test cases, and the source and test files that name the requirement ID (file and first line). Where no file names the ID, the entry lists candidate components or planned test files. A reference helps a reviewer find the code. It does not show that a test passed; the CI run and the result record of the build do.

## 4. Resolved requirement wording

The former compound statements now have separate outcomes and design entries. Important reconciliations include private view preservation during a shared reset (CON-88), personal versus shared restore (CON-112), Product Owner posting rights (CON-113), the locked PI start date (PIR-251), current PI Discussion read concurrency (PIR-205), review-store reads (DSC-08), current Topic grouping (PIR-246 and PIR-247), current slide defaults (PIR-281 and PIR-287), and the v3 capacity profile default (CAP-77 and CAP-78).

Where a later requirement replaces an earlier one, the later requirement and the current code decide. Technical design keeps the earlier text for history.

## 5. Open implementation differences

| Issue | Expected and observed behaviour |
|---|---|
| KB-364 | Release-name comparison examples disagree with the configured similarity calculation. See NAV-26, NAV-98 and NAV-99. |
| KB-365 | OND-164 calls for the reason for every skipped bulk row. A synthetic 21-row case shows the first 20 reasons and a remaining count. |
| KB-366 | OND-108 requires the apostrophe prefix for uploaded text that begins with a tab or carriage return. The importer trims the text first. The product owner confirms the intended normalisation. |

These differences stay open in [Known issues](../KNOWN-ISSUES.md). The requirements keep the expected behaviour.

## 6. Ongoing quality control

- Write each new or changed requirement as one "shall" statement of at most 50 words ([Development process](../DEVELOPMENT-PROCESS.md) §12). Put the detail in its design entry.
- Review the meaning of every new or changed statement against its source need, its system requirement, its design entry and its test cases.
- Run the planned manual checks, the manual system scenarios and UAT on the build, and keep the evidence and approvals in the existing validation process.

## 7. References

- [INCOSE Guide to Writing Requirements, version 4 summary](https://www.incose.org/docs/default-source/working-groups/requirements-wg/guidetowritingrequirements/incose_rwg_gtwr_v4_summary_sheet.pdf?sfvrsn=73644bc7_2)
- [ISO/IEC/IEEE 29148:2018 — Requirements engineering](https://www.iso.org/standard/72089.html)
- [Requirements specification](../REQUIREMENTS-SPECIFICATION.md)
- [Technical and detailed design](../TECHNICAL-DESIGN.md)
- [Test plan](../TEST-PLAN.md)
- [Development process](../DEVELOPMENT-PROCESS.md)
- [Known issues](../KNOWN-ISSUES.md)
