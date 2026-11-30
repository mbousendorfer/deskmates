#!/usr/bin/env node
// Builds the three product pages after their source edits: stamps the shell, inlines the schemes, then
// fills <!-- team-row --> with the six on-dark tiles. Idempotent. Run from the repo root:
//   node scripts/product-pages.mjs
import { readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'

const pages = ['product/desk.html', 'product/autonomy.html', 'product/trust.html']
const team = ['nova', 'atlas', 'iris', 'echo', 'sage', 'juno']
execFileSync('node', ['scripts/shell.mjs', ...pages], { stdio: 'inherit' })
execFileSync('node', ['scripts/inline-agents.mjs', ...pages], { stdio: 'inherit' })
for (const page of pages) {
  let html = await readFile(page, 'utf8')
  const row = `<div class="team-row" aria-hidden="true">${team.map(id => `<span class="tile is-${id}"><img class="mark" src="../shared/marks/${id}-on-dark.svg" alt=""></span>`).join('')}</div>`
  html = html.replace(/<!-- team-row -->(?:<div class="team-row"[\s\S]*?<\/div>)?/, `<!-- team-row -->${row}`)
  if (html.includes('shared/agents/')) throw new Error(`${page} still links shared/agents`)
  await writeFile(page, html)
}
