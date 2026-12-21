# I&D Quality Demand Planning — product design instructions for coding agents

**Default to continuity.** A person moving between features should recognize the same product and know what will happen next. Preserve the existing design when updating a feature.

For a new task, reuse the closest existing interaction and layout. Apply this to every user-visible change, including generated output, onboarding, settings, error recovery and future feature types.

## 1. Start from evidence

1. Identify the user, their task, the decision they need to make, the next action and what happens to their data. Name the screen or output being changed. Keep unrelated improvements out of the change.
2. Read [UI-STANDARDS](docs/UI-STANDARDS.md) and [the skill index](.claude/skills/ui-design-system/SKILL.md). Use the index to read every applicable skill.
   - Every coding agent reads the same files, including the files under `.claude`. The approved standard governs covered app behavior.
   - Follow an explicit user request for a change within its stated scope and record any exception.
   - Keep the shared standard intact unless the owner asks to change it.
3. Pick **one primary reference**. Use the user's named example first.
   - Otherwise use the current version of the feature being edited.
   - For new work, find the nearest sibling with the same user task, interaction, permissions and data density.
   - Prefer an implementation that uses the approved components.
   - If two candidates are equally close, use the one linked below for the relevant task.
   - Do not mix the most attractive pieces of several screens.
4. Read that feature, its shared components, styles, tests and defaults.
   - Inspect the rendered screen with synthetic data.
   - Check the working tree before using Git history.
   - Preserve work already present.
   - An old guide image or an agent's last experiment can be stale.
   - Where an existing page differs from the standard, follow the standard for new work and record the discrepancy separately.
5. Before editing, record the following in the task plan or working notes. Reuse it at handoff so the next agent sees the same target.

```text
Task and user goal
Reference file, component, route or output, and revision
State used for comparison (role, data, theme, density, viewport)
Shared components and skills
Keep unchanged
Requested differences
How we will check the result
```

For a content refresh, preserve the template, hierarchy, responsive behavior, controls, shortcuts, print behavior and interaction model. Change the content and its supporting data. A redesign requires an explicit design request. A request to clean up the interface permits simplification within the shared system.

## 2. Find the right pattern

This is a starting map. Follow the same method for features that have no entry.

| User task | Start here | Preserve |
|---|---|---|
| Find a destination or learn a workflow | [Page registry](src/pages/registry.ts), [Home links](src/appHomeTiles.ts), [tour](src/guidedTour.ts) | A single name and destination across menu, search, shortcuts, help and training. Check availability for the current role. |
| Scan a page, compare results and act | [Backlog Health](src/pages/BacklogHealthPage.tsx), [shared UI](src/components/ui.tsx) | One title in the top bar. Follow the existing order of context, filters, actions, metrics and panels. Omit sections with no job. |
| Review a list or inspect a record | [People](src/components/PeoplePanel.tsx), [DataTable](src/components/DataTable.tsx), [record details](src/components/RecordDialog.tsx) | Shared table and detail primitives, stable IDs, current sorting and selection, record order, focus return and unsaved-change handling. |
| Create, configure or edit | [Admin](src/pages/AdminPage.tsx), [shared UI](src/components/ui.tsx), [record workflow](src/pages/RecordsPage.tsx) | Match the existing editor for the task. Reuse field labels, help placement, required marks, action order, validation, permission explanations and recovery. |
| Compare periods, metrics or trends | [Team Capacity](src/pages/TeamCapacityPage.tsx), [Pulse Check](src/pages/PulseCheckPage.tsx), [charts](src/components/InsightCharts.tsx) | Same scope for numbers and drill-downs. Preserve units, rounding, status meanings, legend order and filter reset behavior. |
| Work with releases or configurable pages | [Board](src/pages/BoardPage.tsx), [On-Demand](src/pages/OnDemandPage.tsx) | Use the relevant page family and its shared options. Respect the viewer's saved layout and defaults. |
| Wait for work or recover from failure | [Data status](src/components/DataStatus.tsx), [background jobs](src/backgroundJobs.ts), [shared UI](src/components/ui.tsx) | Keep work visible, explain what is pending or saved and preserve user input on failure. Use existing job reporting. |
| Present or export existing work | [Meeting viewer](src/components/PiMeetingDeck.tsx), [meeting template](src/piMeetingHtmlTemplate.ts), [standalone viewer](src/standalone/ViewerApp.tsx) | Identify the actual output first. Reuse that output's template and renderer. Keep export and on-screen data consistent. Standalone training material inherits its own file's layout. |

**If the pattern is new**, split it into familiar tasks. For example, a new exception review could reuse the reporting page shell, the existing period selector, a filtered result list and an existing review action.

Introduce only the interaction the product lacks. Give it one reusable implementation, cover its states and document its use.

If a genuine design choice would change the whole product, show the owner the difference before making it the new default.

## 3. Build it once

### Shared interactions

| Need | Implementation | Feature responsibility |
|---|---|---|
| Nothing to show | [EmptyState](src/components/ui.tsx) | Supply the reason and a next step. Distinguish an empty source from a filter with no matches. |
| Step through related records | [Drawer](src/components/ui.tsx) with ‹ › in its header ([UI-STANDARDS](docs/UI-STANDARDS.md) §4a) | Step through the rows in the table's current order with "n of m". Ask before leaving a record with unsaved edits. |
| Leave with unsaved edits | [Modal and Drawer](src/components/ui.tsx) | Use their built-in unsaved-changes question (**Keep editing** / **Discard changes**). Keep editing has initial focus. Only an explicit discard closes and drops the edits. |

### Implementation rules

- Import the real shared component. Copy the sibling's composition and change its data, labels and actions. Do not copy the component's internals into a feature. Add an optional shared capability when needed, keeping the existing default. Check another consumer whenever a shared primitive changes.
- Trace styling through [tokens](src/index.css), [base app styles](src/App.css) and [later overrides](src/fresh.css). Inspect computed values in the browser.
  - Inherit type, color, grid, spacing, alignment, density, radius, borders, shadows, icons, focus and motion.
  - Never reproduce the reference with a second set of hard-coded measurements or a page-specific theme.
- Keep user preferences working. Verify existing table IDs, filter keys, remembered widths, collapsed sections, themes and roles. Check a fresh session as well as a returning user.
- Match behavior as carefully as appearance. Preserve keyboard navigation, focus, selection, scroll position, cancellation, retry, safe defaults and the destination of every save. Make the outcome of a destructive or shared change clear before it happens.
- For generated outputs, edit the source template or data model. Check the output itself. Keep any fixed canvas, editable content, asset handling, shortcuts and offline behavior that belong to that format.
- Keep optional external design skills subordinate to the product's rules. Never import a signature style, new UI kit, font, icon set or motion library merely because an agent prefers it.

## 4. Remove clutter without losing information

For every visible element ask **what decision, action, orientation or recovery does this support?** Remove material added by the change that has no answer. When cleaning up an existing area, protect meaningful content and established workflows.

| Look for | Prefer |
|---|---|
| A hero, welcome paragraph or repeated title above a working screen | Begin with the task. Keep one short line only if it explains scope or consequences. |
| A panel inside another panel, a grid of decorative cards, oversized numbers | Use the existing grouping and spacing. Keep comparable data aligned and easy to scan. |
| Gradients, glowing shadows, random accent colors, emoji or icons on every label | Use the product's semantic tokens and icons only where they carry meaning. Keep established branding. |
| Every value shown as a badge, every action competing for attention | Use plain text for ordinary data. Reserve status treatment for meaningful states and emphasis for the next action. |
| The same control in multiple places or an extra toolbar for one option | Put the action beside the scope it affects. Retain shortcuts serving a distinct workflow. |
| “Manage your experience”, “Something went wrong”, “Success!” | Name the object and outcome. For example, “Save failed. Your edits are still here. Retry.” Only promise recovery when the code supports it. |
| Blank results that hide setup or permissions | Distinguish no source, no matches, missing rights, loading, stale data and a real zero. Give the next useful action. |
| Animation after every click or a wide empty layout | Preserve the shared motion and density. Keep important comparisons visible. Respect reduced motion. |

Never remove a required label, focus indicator, meaningful unit, data source, warning, history, permission explanation or recovery action to make a screen look cleaner. Avoid blanket restyling of unrelated screens. When an existing design is inconsistent, record the specific difference and propose a shared fix.

## 5. Prove it matches

1. Capture the reference and the result with the same synthetic fixture, date, role, theme, density, browser zoom, menu state and viewport.
   - Use 1440 × 900 for the main comparison, 1024 × 768 for a constrained window and 390 × 844 for narrow layouts where applicable.
   - Also try 200% zoom, dark mode and a long label.
   - Keep real team data out of screenshots.
2. Compare corresponding areas side by side.
   - For unchanged regions, compare an overlay or image diff with the same browser and fonts.
   - Ignore genuinely variable data only.
   - Inspect computed styles when spacing, type, wrapping, height or alignment differs.
   - Fix unexplained differences at the source.
   - Never refresh the reference just to make a difference disappear.
3. Exercise the primary task and applicable states. Check first use, populated, filtered empty, blocked, loading, pending, saved, failed and retry. Use keyboard alone for one pass. Check focus after closing or returning, visible actions on small screens and no unintended page overflow. Wide data can scroll inside its designated region.
4. Run the relevant component tests and the matching browser scenario. Run the repository checks in [CLAUDE.md](CLAUDE.md) before pushing. The skill tests check names and paths. They cannot prove a visual match. If rendering is blocked, report exactly what was and was not verified.
5. In the handoff, name the reference, the shared implementation reused, intentional differences, checks run and remaining gaps. Include comparable screenshots for visual work when practical. Keep changes to the baseline explicit and separate from feature work.

**Done means** a user familiar with the reference can complete the new task using the same mental model. Any visible difference should be explained by the task, the data or an approved change.
