// Stamps the brandbook frame (top bar, side nav with this page's section links, footer) into brandbook/*.html.
// Pages keep empty markers: <!-- bb:top --><!-- /bb:top -->, <!-- bb:side --><!-- /bb:side -->, <!-- bb:foot --><!-- /bb:foot -->.
// Section links come from each <section class="bb-sec" id="…"> and its <h2>. Idempotent. Run: node scripts/brandbook-shell.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const DIR = new URL('../brandbook/', import.meta.url)
const PAGES = [
  ['index.html', 'Overview'],
  ['foundations.html', 'Foundations'],
  ['agents.html', 'Agent marks'],
  ['schemes.html', 'Schemes and motion'],
  ['web.html', 'Website'],
  ['product.html', 'Product'],
  ['marketing.html', 'Display, OOH, email, film'],
  ['social.html', 'Social'],
]

const top = `<a class="skip" href="#main">Skip to content</a>
<header class="bb-top"><div class="bb-top__bar">
  <a class="wordmark" href="../index.html" aria-label="Agorapulse v2, home"><span class="wordmark__agora">agora</span><span class="wordmark__pulse">pulse</span><span class="v2">v2</span></a>
  <a class="bb-top__title" href="index.html">Brandbook</a>
  <a class="link bb-top__site" href="../index.html">Back to the site</a>
</div></header>`
const foot = `<footer class="bb-foot"><div class="bb-foot__bar">
  <p>Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand.</p>
  <p>Source: <a href="../brand/BRAND.md">brand/BRAND.md</a> · Process: <a href="PROCESS.md">PROCESS.md</a></p>
</div></footer>`

const stamp = (html, name, body) => html.replace(new RegExp(`<!-- bb:${name} -->[\\s\\S]*?<!-- /bb:${name} -->`), `<!-- bb:${name} -->\n${body}\n<!-- /bb:${name} -->`)

for (const [file] of PAGES) {
  const url = new URL(file, DIR)
  let html = readFileSync(url, 'utf8')
  const secs = [...html.matchAll(/<section class="bb-sec[^"]*" id="([^"]+)"[^>]*>\s*<h2[^>]*>([\s\S]*?)<\/h2>/g)].map(m => [m[1], m[2].replace(/<[^>]+>/g, '').trim()])
  const items = PAGES.map(([f, label]) => {
    const cur = f === file
    const sub = cur && secs.length ? `\n      <ul>${secs.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul>` : ''
    return `    <li><a href="${f}"${cur ? ' aria-current="page"' : ''}>${label}</a>${sub}</li>`
  }).join('\n')
  const side = `<nav class="bb-side" aria-label="Brandbook">\n  <ul>\n${items}\n  </ul>\n</nav>`
  html = stamp(stamp(stamp(html, 'top', top), 'side', side), 'foot', foot)
  writeFileSync(url, html)
  console.log(`stamped brandbook/${file} (${secs.length} sections)`)
}
