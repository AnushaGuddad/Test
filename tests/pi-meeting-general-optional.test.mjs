import test from 'node:test'
import assert from 'node:assert/strict'
import { groupSections, meetingFeatures, meetingSlides, personSections, teamParts, teamSectionOrder } from '../src/piMeeting.ts'
import { epicReleaseFigures } from '../src/piMeetingEpicReleases.ts'
import { meetingConfirmModel, notIncludedText } from '../src/piMeetingConfirm.ts'
import { defaultMeetingSettings, leaveOutGeneral, meetingSettingsChanges, parseMeetingSettings, readGeneral, serializeMeetingSettings } from '../src/piMeetingSettings.ts'
import { builtInFormSetup, parsePiFormSetup, serializePiFormSetup } from '../src/piReviewSetup.ts'

// PIR-275…PIR-278: General / Misc is optional in the PI Review Meeting (off by default). Synthetic data only.
const wi = (id, type, extra = {}) => ({ key: `example/project/${id}`, id, title: `${type} ${id}`, workItemType: type, state: 'Active', assignedTo: 'Rita Gomez', iterationPath: 'Project\\PI 26.4', ...extra })
const epic = (id) => wi(id, 'Epic', { assignedTo: '', iterationPath: 'Project' })
const epics = { 100: epic(100), 130: epic(130) }
// Rita: named group (201) and General / Misc (202, no Epic); Ana: only named (203); Lee: only General / Misc (204 in the no-group Epic 130).
const items = [wi(201, 'Feature', { parentId: 100 }), wi(202, 'Feature', { assignedTo: 'Rita Gomez' }), wi(203, 'Feature', { parentId: 100, assignedTo: 'Ana Silva' }), wi(204, 'Feature', { parentId: 130, assignedTo: 'Lee Park' })]
const rows = items.map((item) => ({ item, ...(item.parentId ? { epic: epics[item.parentId] } : {}) }))
const features = meetingFeatures(rows, () => undefined, builtInFormSetup(), '2026-09-21', 'PI 26.4')
const pls = { name: 'Platform Services', short: 'PLS', epics: [100] }
const base = { ...defaultMeetingSettings(), hiddenSlides: [], teams: [pls] }
const on = { ...base, general: { name: 'General / Misc', epics: [], include: true } }
const meetingOf = (settings, list = features) => ({ pi: 'PI 26.4', builtAt: '27 Nov 2026, 10:00 CET', builtBy: 'Rita Gomez', start: '2026-09-21', features: list, settings })

test('PIR-275, PIR-277: General / Misc is not included by default; include is read tolerantly and written only when true', () => {
  assert.equal(defaultMeetingSettings().general.include, undefined)
  assert.equal(parseMeetingSettings({ teams: [pls] }).general.include, undefined, 'missing = not included')
  assert.equal(readGeneral({ name: 'Misc' }, []).general.include, undefined)
  assert.equal(readGeneral({ include: true }, []).general.include, true)
  for (const value of ['yes', 1, null, 'true']) {
    const read = readGeneral({ name: 'Other work', include: value }, [])
    assert.equal(read.general.include, undefined, `${String(value)} = not included`)
    assert.equal(read.general.name, 'Other work', 'the name stays')
    assert.match(read.notes.join(' '), /not true or false/)
  }
  assert.equal(readGeneral({ include: false }, []).notes.length, 0)
  assert.equal('include' in serializeMeetingSettings(base).general, false, 'written only when true')
  assert.equal(serializeMeetingSettings(on).general.include, true)
  const saved = serializePiFormSetup({ ...builtInFormSetup(), meeting: on })
  assert.equal(JSON.parse(saved).meeting.general.include, true)
  assert.equal(parsePiFormSetup(saved).meeting.general.include, true, 'read back')
  assert.deepEqual(meetingSettingsChanges(base, on), ['groups'])
  // Untick: name and Epics stay saved.
  const off = { ...on, general: { name: 'Other work', epics: [130] } }
  assert.deepEqual(serializeMeetingSettings(off).general, { name: 'Other work', epics: [130] })
})

test('PIR-276, PIR-278: off — groupSections, the Agenda and the person sections leave General / Misc out; on — it is last', () => {
  const off = meetingOf(base, leaveOutGeneral(base, features, (feature) => feature.epicId).kept)
  assert.deepEqual(groupSections(off).map((section) => [section.label, section.features.map((entry) => entry.id)]), [['Platform Services (PLS)', [201, 203]]])
  assert.deepEqual(groupSections(meetingOf(on)).map((section) => section.label), ['Platform Services (PLS)', 'General / Misc'])
  // Even a Meeting made with the Features of General / Misc still in it leaves them out of the sections (one rule).
  const raw = meetingOf(base)
  assert.deepEqual(groupSections(raw).map((section) => section.label), ['Platform Services (PLS)'])
  assert.deepEqual(personSections(raw).map((section) => [section.name, section.features.map((entry) => entry.id)]), [['Ana Silva', [203]], ['Rita Gomez', [201]]], 'Rita keeps her section with the named-group Feature only; Lee (all in General / Misc) has none')
  assert.deepEqual(teamSectionOrder(raw).sections.map((section) => section.name), ['Ana Silva', 'Rita Gomez'])
  assert.deepEqual(personSections(meetingOf(on)).map((section) => section.name), ['Ana Silva', 'Lee Park', 'Rita Gomez'])
  // Dividers: one group only.
  const dividers = teamParts(raw).filter((part) => 'divider' in part)
  assert.equal(dividers.length, 1)
  assert.deepEqual(teamParts(meetingOf(on)).filter((part) => 'divider' in part).length, 2)
  // The Agenda and the slides.
  const agenda = meetingSlides(raw).find((slide) => slide.kind === 'agenda').body
  assert.doesNotMatch(agenda, /General/)
  assert.match(meetingSlides(meetingOf(on)).find((slide) => slide.kind === 'agenda').body, /General \/ Misc/)
  assert.equal(meetingSlides(raw).some((slide) => /General \/ Misc/i.test(`${slide.eyebrow} ${slide.title}`)), false)
})

test('PIR-276: no groups — the setting has no effect; Releases per Epic follows the same rule', () => {
  assert.deepEqual(leaveOutGeneral({ ...base, teams: [] }, features, (feature) => feature.epicId).left, [])
  assert.equal(groupSections(meetingOf({ ...base, teams: [] })).length, 0)
  assert.equal(personSections(meetingOf({ ...base, teams: [] })).length, 3)
  const split = leaveOutGeneral(base, features, (feature) => feature.epicId)
  assert.deepEqual([split.kept.map((entry) => entry.id), split.left.map((entry) => entry.id)], [[201, 203], [202, 204]])
  assert.equal(leaveOutGeneral(on, features, (feature) => feature.epicId).left.length, 0)
  assert.deepEqual(epicReleaseFigures(meetingOf(base)).map((entry) => entry.epicId), [100], 'Epic 130 (General / Misc) has no slide')
  assert.deepEqual(epicReleaseFigures(meetingOf(on)).map((entry) => entry.epicId), [100, 130])
})

test('PIR-276, PIR-278: the confirmation names what is left out — Features and people with none left in the meeting', () => {
  const titles = (id) => `Epic #${id}`
  const model = (settings) => meetingConfirmModel({ pi: 'PI 26.4', settings, rows, epicTitle: titles, at: new Date('2026-12-13T09:30:00Z'), builtBy: 'Rita Gomez', team: '' })
  const off = model(base).general
  assert.deepEqual([off.included, off.shown, off.leftOut], [false, false, { features: 2, people: 1 }])
  assert.equal(notIncludedText(off.leftOut), 'Not included in the meeting: 2 Features, 1 person')
  assert.equal(notIncludedText({ features: 1, people: 2 }), 'Not included in the meeting: 1 Feature, 2 people')
  const included = model(on).general
  assert.deepEqual([included.included, included.shown, included.leftOut], [true, true, null])
  assert.equal(model({ ...base, teams: [] }).general.leftOut, null, 'no groups: nothing is left out')
})
