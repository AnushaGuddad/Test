// The mind map of the app (DOC-33): draws docs/diagrams/app-map.svg from the tables of docs/APP-MAP.md §2, so that the
// chart and the tables cannot say different things.
//   node scripts/app-map.mjs          write the chart
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
export const mapFile = new URL('docs/APP-MAP.md', root), chartFile = new URL('docs/diagrams/app-map.svg', root)
export const readText = (url) => readFileSync(url, 'utf8').replace(/\r\n/g, '\n')

// The branches: each ### heading of section 2 with the rows of its table.
export function branchesOf(text) {
  const section = text.split(/^## /m).find((part) => part.startsWith('2.')) ?? ''
  return section.split(/^### /m).slice(1).map((part) => ({
    name: part.slice(0, part.indexOf('\n')).trim(),
    rows: [...part.matchAll(/^\| (?!Part \||-)(.+) \|$/gm)].filter((match) => !match[0].startsWith('|---')).map((match) => {
      const [name, link, setup, code, areas] = match[1].split(' | ')
      return { name, link, setup, code: [...code.matchAll(/`([^`]+)`/g)].map((entry) => entry[1]), areas: areas.split(', ') }
    }),
  }))
}

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const colours = ['#2563a8', '#2f7d4f', '#b4540a', '#526070', '#4f46e5', '#7e3fa3', '#0b7b70', '#a3341c', '#8a6100', '#374151']
const leftCount = 4, line = 40, gap = 26, width = 1560, hubX = 260, hubWidth = 190, leafX = 40, leafWidth = 380, top = 70

export function drawMap(text) {
  const all = branchesOf(text).map((branch, index) => ({ ...branch, colour: colours[index % colours.length] }))
  const heightOf = (branches) => branches.reduce((sum, branch) => sum + Math.max(branch.rows.length * line, 44) + gap, -gap)
  const sides = [all.slice(0, leftCount), all.slice(leftCount)]
  const height = Math.max(...sides.map(heightOf)) + top + 30, middle = top + (height - top - 30) / 2
  const out = []
  sides.forEach((branches, side) => {
    const left = side === 0
    // Positions from the middle outwards, mirrored for the left side.
    const x = (offset) => left ? width / 2 - offset : width / 2 + offset
    let y = middle - heightOf(branches) / 2
    for (const branch of branches) {
      const size = Math.max(branch.rows.length * line, 44), centre = y + size / 2
      const near = x(hubX - hubWidth / 2 - 10), far = x(hubX + hubWidth / 2 - 10)
      out.push(`<path d="M${x(95)} ${middle}C${x(140)} ${middle} ${x(120)} ${centre} ${near} ${centre}" fill="none" stroke="${branch.colour}" stroke-width="3"/>`)
      branch.rows.forEach((row, index) => {
        const at = y + index * line + line / 2 + (size - branch.rows.length * line) / 2, start = x(hubX + hubWidth / 2 + leafX - 10)
        const mid = x(hubX + hubWidth / 2 + leafX / 2 - 10), anchor = left ? ' text-anchor="end"' : ''
        out.push(`<path d="M${far} ${centre}C${mid} ${centre} ${mid} ${at} ${start} ${at}" fill="none" stroke="${branch.colour}" stroke-width="1.5"/>`)
        out.push(`<text class="part" x="${x(hubX + hubWidth / 2 + leafX - 4)}" y="${at - 2}" font-size="14" font-weight="700" fill="#1d2939"${anchor}>${escape(row.name)}</text>`)
        out.push(`<text x="${x(hubX + hubWidth / 2 + leafX - 4)}" y="${at + 14}" font-size="12" fill="#526070"${anchor}>${escape(`${row.link} · ${row.areas.join(', ')}`)}</text>`)
      })
      out.push(`<rect x="${Math.min(near, far)}" y="${centre - 20}" width="${hubWidth}" height="40" rx="10" fill="${branch.colour}"/>`)
      out.push(`<text class="branch" x="${(near + far) / 2}" y="${centre + 5}" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">${escape(branch.name)}</text>`)
      y += size + gap
    }
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="Inter,Segoe UI,Arial,sans-serif">
<title>Mind map of the app: its parts and what they are connected to</title>
<rect width="${width}" height="${height}" fill="#f6f8fa"/>
<text x="${width / 2 - leafWidth}" y="34" font-size="13" font-weight="700" letter-spacing="1.5" fill="#526070" text-anchor="middle">BEHIND THE PAGES</text>
<text x="${width / 2 + leafWidth}" y="34" font-size="13" font-weight="700" letter-spacing="1.5" fill="#526070" text-anchor="middle">THE PAGES, BY MENU GROUP</text>
${out.join('\n')}
<rect x="${width / 2 - 95}" y="${middle - 38}" width="190" height="76" rx="16" fill="#0f2440"/>
<text x="${width / 2}" y="${middle - 4}" font-size="16" font-weight="700" fill="#fff" text-anchor="middle">I&amp;D Quality</text>
<text x="${width / 2}" y="${middle + 18}" font-size="16" font-weight="700" fill="#fff" text-anchor="middle">Demand Planning</text>
</svg>
`
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(chartFile, drawMap(readText(mapFile)))
  console.log('Wrote docs/diagrams/app-map.svg.')
}
