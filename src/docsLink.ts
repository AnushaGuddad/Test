// UI-59: open the Documentation page on a document and one of its sections (e.g. a fixed rule of Design defaults → the
// section of UI-STANDARDS). The link only asks; the app opens the page through its leave guard and only then remembers
// the document (the Documentation page's own choice) and the section (read once) — Keep editing changes nothing (DF-836).
export const docsTabKey = 'demand-planning-docs-tab-v1'
export const docsTargetKey = 'demand-planning-docs-target-v1'
export const openDocsEvent = 'demand-planning-open-docs'
export interface DocsTarget { file: string; section: string }
export const openDocs = (file: string, section = '') => window.dispatchEvent(new CustomEvent<DocsTarget>(openDocsEvent, { detail: { file, section } }))
export function rememberDocsTarget({ file, section }: DocsTarget) {
  try { localStorage.setItem(docsTabKey, file); if (section) sessionStorage.setItem(docsTargetKey, section) } catch { /* the page opens on its first document */ }
}
export function takeDocsTarget() {
  try { const target = sessionStorage.getItem(docsTargetKey) ?? ''; sessionStorage.removeItem(docsTargetKey); return target } catch { return '' }
}
