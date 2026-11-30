#!/usr/bin/env node
// Inlines schemes and mark signatures into the site pages so CSS can play them.
// Scenes:  <!-- scene:desk-batch --><!-- /scene -->  inlines shared/scenes/desk-batch.svg as is (it keeps
// its role="img" and aria-label). Re-run after `node scripts/build-scenes.mjs`.
// Marks:  <!-- mark:nova-motion --><!-- /mark -->  (see below).
//   node scripts/inline-agents.mjs [index.html agents.html]
import { readFile, writeFile } from 'node:fs/promises'

const pages = process.argv.slice(2).length ? process.argv.slice(2) : ['index.html', 'agents.html']

for (const page of pages) {
  const html = await readFile(page, 'utf8')
  let out = html
  const scenes = [...out.matchAll(/<!-- scene:([a-z0-9-]+) -->[\s\S]*?<!-- \/scene -->/g)]
  for (const m of scenes.reverse()) {
    const svg = (await readFile(`shared/scenes/${m[1]}.svg`, 'utf8')).trim()
    out = out.slice(0, m.index) + `<!-- scene:${m[1]} -->${svg}<!-- /scene -->` + out.slice(m.index + m[0].length)
  }
  // Mark signatures:  <!-- mark:nova-motion --><!-- /mark -->  inlines shared/marks/nova-motion.svg, decorative
  // (the name is written next to it) and with data-play, so site/main.js plays it once when it scrolls into view.
  const marks = [...out.matchAll(/<!-- mark:([a-z]+-motion) -->[\s\S]*?<!-- \/mark -->/g)]
  for (const m of marks.reverse()) {
    const svg = (await readFile(`shared/marks/${m[1]}.svg`, 'utf8')).trim()
      .replace(/<title>[^<]*<\/title>/, '').replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true" focusable="false" data-play')
    out = out.slice(0, m.index) + `<!-- mark:${m[1]} -->${svg}<!-- /mark -->` + out.slice(m.index + m[0].length)
  }
  await writeFile(page, out)
  console.log(`${page}: ${scenes.length} scenes, ${marks.length} marks inlined`)
}
