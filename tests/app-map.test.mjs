import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { branchesOf, chartFile, drawMap, mapFile, readText } from '../scripts/app-map.mjs'
import { pages } from '../src/pages/registry.ts'
import { settingsPages } from '../src/settingsTabs.ts'
import { planningParts } from '../src/planningSplit.ts'

// DOC-33 (TC-DOC-18): docs/APP-MAP.md and its chart, docs/diagrams/app-map.svg.
const at = (path) => new URL(`../${path}`, import.meta.url)
const doc = readText(mapFile), branches = branchesOf(doc), rows = branches.flatMap((branch) => branch.rows)

test('DOC-33: the mind map is drawn from the tables and loads nothing (TC-DOC-18)', () => {
  const chart = readText(chartFile)
  assert.equal(chart, drawMap(doc), 'run node scripts/app-map.mjs')
  assert.equal([...chart.matchAll(/class="part"/g)].length, rows.length)
  assert.doesNotMatch(chart, /<script|<image|<foreignObject|\bon\w+=|href=|@import|url\((?!#)/i)
})

test('DOC-33: every page, Admin page and requirement area is in the map, and every code file it names exists (TC-DOC-18)', () => {
  const names = rows.map((row) => row.name)
  for (const page of pages.filter((entry) => entry.id !== 'admin' && !entry.hidden)) assert.ok(names.includes(page.label), `page ${page.label}`)
  const admin = branches.find((branch) => branch.name === 'Admin').rows.map((row) => row.name)
  assert.deepEqual(admin, settingsPages.map((page) => page.label))
  const active = readText(at('docs/REQUIREMENTS-SPECIFICATION.md')).split(/^## 5/m)[1]
  const areas = [...new Set([...active.matchAll(/^\| ([A-Z]{2,5})-\d+ \|/gm)].map((match) => match[1]))].sort()
  assert.deepEqual([...new Set(rows.flatMap((row) => row.areas))].sort(), areas)
  const folders = ['src/', 'src/pages/', 'src/components/', '']
  for (const file of rows.flatMap((row) => row.code)) assert.ok(folders.some((folder) => existsSync(at(folder + file))), file)
})

test('DOC-33: every file and folder the app keeps in Git storage is in the map (TC-DOC-18)', () => {
  // The names the code gives them: constants such as risksFile = 'risks/risks.json' or lockFolder = 'locks'.
  const sources = readdirSync(at('src')).filter((name) => name.endsWith('.ts')).map((name) => readText(at(`src/${name}`))).join('\n')
  const stored = [...sources.matchAll(/^export const \w+(?:File|Path|Folder|FolderName|FileName) = '([a-z][a-z/.-]*)'/gm)].map((match) => match[1])
  assert.ok(stored.length > 30, `${stored.length} names`)
  const section = doc.split(/^## /m).find((part) => part.startsWith('3.'))
  for (const name of new Set(stored)) assert.ok(section.includes(`\`${name}`) || section.includes(`\`${name.split('/').pop()}\``) || section.includes(`${name}/\``) || (name === 'setup' && section.includes('`setup/')), `${name} is not in section 3`)
  for (const part of planningParts) assert.ok(section.includes(`\`setup/${part.file}\``), part.file)
})
