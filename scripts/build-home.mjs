#!/usr/bin/env node
// Composes home.html from its blocks (contract: brand/HOME-BLOCKS.md):
//   the <head> of the current home.html (its site/home.css and site/blocks/*.css links swapped for the blocks' CSS,
//   in page order) · the shell nav (site/SHELL.md) · site/blocks/<id>.html in BLOCKS order · the shell footer,
//   then inlines the schemes and marks (scripts/inline-agents.mjs). A missing block is skipped with a warning.
//   node scripts/build-home.mjs [--out <file>]      (default home.html; --out writes elsewhere, e.g. a test build)
import { readFile, writeFile, access } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

export const ROOT = fileURLToPath(new URL('..', import.meta.url))
export const BLOCKS = ['hero', 'before', 'team', 'features', 'control', 'week', 'reassurance', 'pricing', 'close']
const at = p => resolve(ROOT, p)
const exists = p => access(at(p)).then(() => true, () => false)

// The page head, stripped of block and home stylesheets, with `css` (repo-relative paths) linked after viz.css.
export async function head(css) {
  const html = await readFile(at('home.html'), 'utf8')
  const end = html.indexOf('</head>')
  if (end < 0) throw new Error('home.html has no </head>')
  const links = css.map(p => `<link rel="stylesheet" href="${p}">`).join('\n')
  return html.slice(0, end)
    .replace(/^<link rel="stylesheet" href="site\/(home|blocks\/[a-z-]+)\.css">\n/gm, '')
    .replace(/(<link rel="stylesheet" href="site\/viz\.css">\n)/, `$1${links}${links && '\n'}`) + '</head>'
}

// One shell part from site/SHELL.md, wrapped in its markers so scripts/shell.mjs can restamp it.
export async function shell(name) {
  const doc = await readFile(at('site/SHELL.md'), 'utf8')
  const m = doc.match(new RegExp('```html shell:' + name + '\\n([\\s\\S]*?)\\n```'))
  if (!m) throw new Error(`site/SHELL.md has no shell:${name} block`)
  return `<!-- shell:${name} -->\n${m[1].replaceAll('{root}', '')}\n<!-- /shell:${name} -->`
}

export const inline = file => execFileSync(process.execPath, ['scripts/inline-agents.mjs', file], { cwd: ROOT, stdio: 'inherit' })

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const i = process.argv.indexOf('--out')
  const out = resolve(i > 0 ? process.argv[i + 1] : at('home.html'))
  const parts = [], css = []
  for (const id of BLOCKS) {
    if (!(await exists(`site/blocks/${id}.html`))) { console.warn(`skip ${id}: no site/blocks/${id}.html`); continue }
    parts.push(`<!-- block:${id} -->\n${(await readFile(at(`site/blocks/${id}.html`), 'utf8')).trim()}\n<!-- /block:${id} -->`)
    if (await exists(`site/blocks/${id}.css`)) css.push(`site/blocks/${id}.css`)
  }
  const page = [await head(css), '<body>', await shell('nav'), '<main id="main">', ...parts, '</main>', await shell('footer'), '</body>', '</html>', ''].join('\n')
  await writeFile(out, page)
  inline(out)
  console.log(`${out}: ${parts.length} blocks, ${css.length} stylesheets`)
}
