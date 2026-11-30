#!/usr/bin/env node
// Static checks over every site page (not brandbook/): each relative href/src lands on a file, each #fragment on
// an id; no absolute site path, no "agorapulse-v2" in a URL, no v1 characters (shared/agents) and no screenshots
// (site/img/product); nav and footer are byte-identical across pages once {root} is put back.
//   node scripts/check-links.mjs
import { readFile, access } from 'node:fs/promises'
import { dirname, join, normalize } from 'node:path'

const PAGES = ['index.html', 'pricing.html', 'agents.html', 'product/desk.html', 'product/autonomy.html', 'product/trust.html',
  'agents/index.html', ...['nova', 'atlas', 'iris', 'echo', 'sage', 'juno'].map(a => `agents/${a}.html`)]
const exists = f => access(f).then(() => true, () => false)
const ids = new Map()
const idsOf = async f => {
  if (!ids.has(f)) ids.set(f, new Set([...(await readFile(f, 'utf8')).matchAll(/\sid="([^"]+)"/g)].map(m => m[1])))
  return ids.get(f)
}
let bad = 0
const fail = msg => { bad++; console.log('FAIL ' + msg) }
const external = new Set()
const shells = { nav: new Map(), footer: new Map() }

for (const page of PAGES) {
  const html = await readFile(page, 'utf8')
  const root = '../'.repeat(page.split('/').length - 1)
  for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const url = m[1]
    if (/agorapulse-v2/.test(url)) fail(`${page}: "${url}" names the repo`)
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) { if (!url.startsWith('https://mbousendorfer.github.io/deskmates/')) external.add(url); continue }
    if (url.startsWith('/')) { fail(`${page}: absolute path ${url}`); continue }
    if (/shared\/agents\//.test(url)) fail(`${page}: v1 character ${url}`)
    if (/site\/img\/product/.test(url)) fail(`${page}: screenshot ${url}`)
    const [file, frag] = url.split('#')
    let target = file ? normalize(join(dirname(page), file)) : page
    if (file.endsWith('/') || target === '.' ) target = join(target, 'index.html')
    if (target.startsWith('..')) { fail(`${page}: ${url} leaves the site root`); continue }
    if (!(await exists(target))) { fail(`${page}: ${url} -> ${target} missing`); continue }
    if (frag && target.endsWith('.html') && !(await idsOf(target)).has(frag)) fail(`${page}: ${url} -> no #${frag}`)
  }
  for (const part of ['nav', 'footer']) {
    const m = html.match(new RegExp(`<!-- shell:${part} -->([\\s\\S]*?)<!-- /shell:${part} -->`))
    if (!m) { if (page !== 'agents.html') fail(`${page}: no shell:${part} markers`); continue }
    const body = root ? m[1].replaceAll(`"${root}`, '"{root}') : m[1].replace(/(href|src)="(?!https?:|#)/g, '$1="{root}')
    if (!shells[part].has(body)) shells[part].set(body, [])
    shells[part].get(body).push(page)
  }
}
for (const [part, map] of Object.entries(shells)) if (map.size > 1) fail(`${part} differs: ${[...map.values()].map(v => v.join(',')).join(' | ')}`)
console.log('external links:', [...external].join(' '))
console.log(bad ? `${bad} failure(s)` : 'links and shell ok')
process.exit(bad ? 1 : 0)
