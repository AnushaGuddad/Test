import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { normalizeTableDefaults, popupWidths, tableDefaults } from '../src/tableDefaults.ts'

const panel = readFileSync(new URL('../src/components/DesignDefaultsPanel.tsx', import.meta.url), 'utf8')
const css = readFileSync(new URL('../src/App.css', import.meta.url), 'utf8') + readFileSync(new URL('../src/fresh.css', import.meta.url), 'utf8')
const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8')

test('UI-47: pop-up sizes — the built-in 620 / 680 / 1180 px, only the listed widths kept from Git (TC-UI-42)', () => {
  assert.equal(tableDefaults.popupWidth, 620); assert.equal(tableDefaults.popupWideWidth, 680); assert.equal(tableDefaults.popupLargeWidth, 1180)
  for (const [key, widths] of Object.entries(popupWidths)) assert.ok(widths.includes(tableDefaults[key]), `${key}: the built-in width is one of the choices`)
  assert.equal(normalizeTableDefaults({ popupWidth: 720, popupWideWidth: 1040, popupLargeWidth: 1400 }).popupLargeWidth, 1400)
  const bad = normalizeTableDefaults({ popupWidth: 99999, popupWideWidth: '840', popupLargeWidth: -1 })
  assert.deepEqual([bad.popupWidth, bad.popupWideWidth, bad.popupLargeWidth], [620, 680, 1180], 'an unlisted width or a text falls back to the built-in')
})

test('UI-47: every pop-up reads its width from the CSS variables the app sets on the page root (TC-UI-42)', () => {
  assert.match(css, /\.modal\{width:min\(var\(--popup-width,620px\),100%\)/)
  assert.match(css, /\.modal-wide\{width:min\(var\(--popup-wide-width,680px\),100%\)\}/)
  assert.doesNotMatch(css, /\.modal-wide\{width:min\(1040px/, 'the overridden 1040 px rule is gone')
  assert.doesNotMatch(css, /\.modal:has\([^)]*\)\{width:min\(\d+px/, 'no large editor keeps a fixed width')
  for (const name of ['--popup-width', '--popup-wide-width', '--popup-large-width']) assert.ok(app.includes(`setProperty('${name}'`), name)
})

test('UI-45: the Design defaults page — summaries with Edit…, Save only after a change, Reset asks first, the person named (TC-UI-42)', () => {
  for (const title of ['title="Tables"', 'title="Charts"', 'title="Pop-ups"']) assert.ok(panel.includes(title), title)
  assert.ok(panel.includes('SettingsSummary'), 'each section is a summary')
  assert.doesNotMatch(panel.replace(/function EditDefaults[\s\S]*/, ''), /onChange=/, 'nothing on the page itself saves on a tick')
  assert.match(panel, /disabled=\{!changed\.length\}>Save</, 'Save only after a change')
  assert.match(panel, /Reset every design default\?/); assert.match(panel, /Cancel<\/button><button type="button" className="danger-button"/, 'Cancel first, the reset last')
  assert.match(panel, /— by \$\{by/, 'the change log names the person')
})

test('UI-50: the preview draws the real table and chart under the values given, and the pop-up widths only as scaled boxes (TC-UI-45)', () => {
  const preview = readFileSync(new URL('../src/components/DesignPreview.tsx', import.meta.url), 'utf8')
  assert.match(preview, /<TableDefaultsContext\.Provider value=\{defaults\}>/, 'the values reach the preview alone')
  assert.match(preview, /<DataTable id="design-defaults-preview"/, 'the shared table')
  assert.match(preview, /<ParetoChart /, 'a real chart with its Data labels')
  assert.doesNotMatch(preview, /setProperty\(|--popup-width/, 'never the app\'s pop-up widths')
  assert.match(preview, /data-guard="off"/, 'trying the sample is no unsaved change (UI-48)')
  assert.match(panel, /<DesignPreview defaults=\{current\} \/>/, 'How it looks: the saved values')
  assert.match(panel, /<DesignPreview defaults=\{normalizeTableDefaults\(draft\)\} parts=\{\[section\]\} \/>/, 'each Edit… pop-up: the values being chosen')
})

test('UI-51: Alternating row colours — a Design default of every table, off unless set; kept from Git as a yes/no only (TC-UI-46)', async () => {
  const { normalizeTableDefaults, tableDefaults } = await import('../src/tableDefaults.ts')
  assert.equal(tableDefaults.stripedRows, false, 'off: tables look as before')
  assert.equal(normalizeTableDefaults({ stripedRows: true }).stripedRows, true)
  assert.equal(normalizeTableDefaults({ stripedRows: 'yes' }).stripedRows, false, 'only true or false')
  const table = readFileSync(new URL('../src/components/DataTable.tsx', import.meta.url), 'utf8')
  assert.match(table, /\$\{defaults\.stripedRows \? ' data-table-striped' : ''\}/)
  assert.match(css, /\.data-table-striped tbody tr:not\(\.data-table-group\):not\(\.matrix-total\):not\(\[class\*="hl-"\]\):nth-child\(even\) td\{background:var\(--row-stripe\)\}/, 'a token, not a colour of its own')
  assert.match(panel, /flag\('stripedRows', 'Alternating row colours'/, 'set in Design defaults → Tables → Edit…')
})

// KB-351: --surface-2 (#f3f4f6, 1.10:1 on white) was too light to see on many light screens.
test('UI-51: the stripe token --row-stripe shows on a light screen — at least 1.15:1 on --surface in the light theme, text still readable on it (TC-UI-46, KB-351)', () => {
  const tokens = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')
  const blocks = [tokens.split(':root[data-theme="dark"]')[0], ...tokens.split(/:root\[data-theme="dark"\]|:root:not\(\[data-theme="light"\]\)/).slice(1, 3)]
  const hex = (block, name) => `#${new RegExp(`--${name}:\\s*#([0-9a-fA-F]{6})\\b`).exec(block)?.[1]}`
  const luminance = (value) => { const [r, g, b] = [1, 3, 5].map((at) => parseInt(value.slice(at, at + 2), 16) / 255).map((c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
  const ratio = (a, b) => { const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y); return (high + 0.05) / (low + 0.05) }
  assert.equal(blocks.length, 3)
  for (const [index, block] of blocks.entries()) {
    const stripe = hex(block, 'row-stripe'), surface = block === blocks[0] ? '#ffffff' : hex(block, 'surface')
    assert.match(stripe, /^#[0-9a-f]{6}$/i, 'every theme block defines --row-stripe')
    assert.ok(ratio(stripe, surface) >= (index === 0 ? 1.15 : 1.1), `the stripe ${stripe} on ${surface}: ${ratio(stripe, surface).toFixed(3)}:1`)
    assert.ok(ratio(hex(block, 'text-2'), stripe) >= 4.5, 'secondary text stays readable on a striped row')
  }
  assert.match(css, /\.team-capacity-striped tbody tr:not\(\.matrix-total\):not\(\.data-table-group\):nth-child\(even\) td \{ background: var\(--row-stripe\); \}/, 'Team Capacity uses the same stripe')
})
