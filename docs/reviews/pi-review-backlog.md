# PI Review backlog (product owner, from 30 Nov 2026)

Collect all points first, then build in one go (one PR, or a few if large).

## PIR-B1 — Editable "Advise to discuss the Feature during the Review meeting" values
Verbatim: "In the PI Review Form Setup , the advise to discuss the feature during review meeting is locked. I want to be able to edit the values. I want to add 1. Review Offline 2. Discuss Learnings in Review Meeting 3. Discuss Struggles in Review Meeting 4. Discuss both during Review Meeting = Discuss during Review Meeting (Ppl have already updated it using Discuss during  Meeting)"
- The value list becomes editable in Admin → PI Review form setup.
- Values: Review Offline; Discuss Learnings in Review Meeting; Discuss Struggles in Review Meeting; Discuss both during Review Meeting.
- Existing reviews that say "Discuss during Meeting" read as "Discuss both during Review Meeting" (no data rewrite needed).
- Open: which values count as "Discuss during Meeting" for the deck / Topics (PIR-41, PIR-60)? Default stays "none" (PIR-13).
- Answer to "which values put a Feature into the meeting discussion" (30 Nov): "Skip it.. I have changed.. but the PI review slide should list based on the selection only." → to clarify: the slide shows only what was selected (e.g. Discuss Learnings → only Learnings), and/or the deck lists Features by the selected value.
- Clarified (30 Nov): **Show only that part** — Discuss Learnings → the Feature slide shows only Learnings; Discuss Struggles → only Struggles; Discuss both → both; Review Offline → no Feature slide (only listed).
- Correction (30 Nov): "Retained the old "Discuss during Meeting" considering that as discuss both since ppl have already filled it in." → no rename: the values are Review Offline, Discuss Learnings in Review Meeting, Discuss Struggles in Review Meeting, **Discuss during Meeting (= both)**. Existing reviews need no mapping.

## PIR-B2 — More placeholders for the team template's Feature slide (proposed 30 Nov, waiting for "yes")
From the product owner's template: {FeatureDescription}, {DefinitionOfDone}, {ReasonForNotCompletingFeature}, {ExpectedStatusAtPIClosure} are used but unknown; "Team and booked hours", "Stakeholders and roles", "Demo link", "Final decision on next steps" have no placeholder.
Proposed: {FeatureDescription} (Azure Description), {DefinitionOfDone} (Acceptance Criteria (Feature DoD)), {ReasonForNotCompletingFeature} and {ExpectedStatusAtPIClosure} (review form fields — confirm they exist), {DemoLink} and {FinalDecision} (new form fields), optional {Field:Name} for any review-form field. Use {Team} for team and hours, {ProductOwner} for stakeholders.
- Decided (30 Nov): **add to backlog**. Skip {DemoLink} and {FinalDecision}. Build: {FeatureDescription}, {DefinitionOfDone}, {ReasonForNotCompletingFeature}, {ExpectedStatusAtPIClosure}, and {Field:Name} for any review-form field. Open: whether the last two exist as review-form fields (else map to the closest existing field / {Field:Name}).

## To verify (before / while building)
- V1: "Expected status at PI closure" and "Reason for not completing the Feature" — product owner thinks both already exist as PI Review form fields. Verify in the form setup / pi-review-form.json; map {ExpectedStatusAtPIClosure} and {ReasonForNotCompletingFeature} to them. If missing, report back before building.
