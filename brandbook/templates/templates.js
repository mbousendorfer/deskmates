// Reference templates: read ?family, ?agent and ?guides from the URL. Works on file:// (render.mjs) and http.
// Default family and agent come from <body data-family data-agent>.
const q = new URLSearchParams(location.search)
const b = document.body
// Film frames take ?frame=title|lower|number|end, mapped onto the four family slots.
const FRAME = { title: 'product', lower: 'education', number: 'data', end: 'event' }
const fam = FRAME[q.get('frame')] || q.get('family') || b.dataset.family || 'product'
const agent = q.get('agent') || b.dataset.agent || 'nova'
b.dataset.family = fam
b.classList.add(`is-${agent}`)
b.classList.toggle('ap-navy', fam === 'data' || b.dataset.ground === 'navy')
if (q.has('guides')) document.documentElement.classList.add('guides')
// Swap every agent mark marked data-agent-mark to the chosen agent (light or dark file by ground).
const dark = b.classList.contains('ap-navy')
document.querySelectorAll('img[data-agent-mark]').forEach(img => {
  const kind = img.dataset.agentMark // '', 'tile'
  img.src = img.src.replace(/(marks\/)[a-z]+(-tile)?(-on-dark)?\.svg$/, `$1${agent}${kind === 'tile' ? '-tile' : ''}${dark ? '-on-dark' : ''}.svg`)
})
document.querySelectorAll('[data-agent-name]').forEach(el => { el.textContent = agent[0].toUpperCase() + agent.slice(1) })
const DEPT = { nova: 'Community', atlas: 'Publishing', iris: 'Insights', echo: 'Listening', sage: 'Strategy', juno: 'Video' }
document.querySelectorAll('[data-agent-dept]').forEach(el => { el.textContent = DEPT[agent] })
