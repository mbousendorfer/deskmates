#!/usr/bin/env node
// Stamps the site shell (nav + footer) from site/SHELL.md into pages, between empty or stale markers:
//   <!-- shell:nav --><!-- /shell:nav -->   <!-- shell:footer --><!-- /shell:footer -->
// {root} becomes "../" per folder level of the page, so every link stays relative. Idempotent.
//   node scripts/shell.mjs index.html pricing.html product/desk.html agents/nova.html
import { readFile, writeFile } from 'node:fs/promises'

const doc = await readFile('site/SHELL.md', 'utf8')
const block = name => {
  const m = doc.match(new RegExp('```html shell:' + name + '\\n([\\s\\S]*?)\\n```'))
  if (!m) throw new Error(`site/SHELL.md has no shell:${name} block`)
  return m[1]
}
const parts = { nav: block('nav'), footer: block('footer') }

for (const page of process.argv.slice(2)) {
  const root = '../'.repeat(page.split('/').length - 1)
  let html = await readFile(page, 'utf8')
  for (const [name, body] of Object.entries(parts)) {
    const re = new RegExp(`<!-- shell:${name} -->[\\s\\S]*?<!-- /shell:${name} -->`)
    if (!re.test(html)) { console.warn(`${page}: no shell:${name} marker`); continue }
    html = html.replace(re, () => `<!-- shell:${name} -->\n${body.replaceAll('{root}', root)}\n<!-- /shell:${name} -->`)
  }
  await writeFile(page, html)
  console.log(`${page}: shell stamped (root "${root}")`)
}
