// Wraps site/og/favicon-64.png (rendered from touch-icon.html) into site/img/favicon.svg, so every page keeps
// its <link rel="icon" href="…/favicon.svg">. The letter is Averta, which a favicon cannot load as a font.
import { readFileSync, writeFileSync } from 'node:fs'
const png = readFileSync(new URL('./favicon-64.png', import.meta.url)).toString('base64')
writeFileSync(new URL('../img/favicon.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 64 64" role="img"><title>Agorapulse v2</title><image width="64" height="64" href="data:image/png;base64,${png}" xlink:href="data:image/png;base64,${png}"/></svg>\n`)
