// Brandbook behaviour: inline SVGs that animate (marks, schemes), play them once in view, replay on click,
// and scale template iframes to their frame. Every block guards on its own markup.
const inlineSvg = async el => {
  try {
    const res = await fetch(el.dataset.svg)
    if (!res.ok) return
    el.innerHTML = await res.text()
  } catch { /* file:// or offline: leave the fallback content */ }
}
const play = el => {
  const svg = el.querySelector('svg') || el
  svg.classList.remove('is-playing')
  svg.getBoundingClientRect()
  svg.classList.add('is-playing')
}
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { play(e.target); io.unobserve(e.target) }
}), { threshold: 0.35 })

Promise.all([...document.querySelectorAll('[data-svg]')].map(inlineSvg)).then(() => {
  document.querySelectorAll('[data-play]').forEach(el => {
    io.observe(el)
    el.addEventListener('click', () => play(el))
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(el) } })
  })
})

// Template frames: scale the fixed-size iframe to the frame's width.
const frames = document.querySelectorAll('.bb-frame')
if (frames.length) {
  const ro = new ResizeObserver(entries => entries.forEach(e => {
    const w = parseFloat(getComputedStyle(e.target).getPropertyValue('--w'))
    e.target.style.setProperty('--s', e.contentRect.width / w)
  }))
  frames.forEach(f => ro.observe(f))
}
