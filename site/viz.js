// Agorapulse v2 site · figures (Web v5). Plays each [data-fig] once when 35% of it is in view, runs its counts and
// mark signatures, and drives the hero's one loop. The markup is the end state; the rewound states live in
// site/viz.css under html.js, which the page's <head> sets before first paint. Contract: top of site/viz.css.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const figs = [...document.querySelectorAll('[data-fig]')]
  if (!figs.length) return
  const lead = 150
  const delayOf = el => (parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0) + lead

  // A count runs from 0 to the number in the markup: 800ms, ease-out, integer steps, width held.
  const count = el => {
    const end = parseInt(el.textContent.replace(/\D/g, ''), 10)
    if (!end) return
    if (!(el instanceof SVGElement)) { el.style.display = 'inline-block'; el.style.minWidth = el.offsetWidth + 'px' }
    const fmt = n => n.toLocaleString('en-GB')
    el.textContent = '0'
    setTimeout(() => {
      const t0 = performance.now()
      const step = now => {
        const p = Math.min(1, (now - t0) / 800)
        el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }, delayOf(el))
  }

  const play = fig => {
    // Rows that wait one row up (.m-push) move by the height of the row that arrives on top of them.
    const first = fig.querySelector('[data-arrives]')
    if (first) fig.style.setProperty('--shift', first.offsetHeight + 'px')
    fig.classList.add('is-in')
    fig.querySelectorAll('[data-count]').forEach(count)
    fig.querySelectorAll('[data-sign]').forEach(el => setTimeout(() => el.classList.add('is-playing'), delayOf(el)))
  }

  if (reduce || !('IntersectionObserver' in window)) figs.forEach(f => f.classList.add('is-in'))
  else {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return
      io.unobserve(e.target)
      play(e.target)
    }), { threshold: 0.35 })
    figs.forEach(f => io.observe(f))
  }

})()

;// Schemes from shared/scenes (inlined svg.ap-scheme): play once when 35% in view (contract: shared/scenes/README.md).
// The hero scheme replays every 12 s while on screen: the page's one loop, paused by its button, a hidden tab or
// reduced motion (the schemes then show their end state).
(() => {
  const svgs = [...document.querySelectorAll('svg.ap-scheme')]
  if (!svgs.length || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
  const play = svg => { svg.classList.remove('is-playing'); svg.getBoundingClientRect(); svg.classList.add('is-playing') }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); play(e.target) } }), { threshold: 0.35 })
  svgs.forEach(s => io.observe(s))

  const box = document.querySelector('[data-loop]'), hero = box?.querySelector('svg.ap-scheme'), btn = box?.querySelector('.fig-pause')
  if (!hero) return
  let onScreen = false, held = false
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting }).observe(hero)
  setInterval(() => { if (onScreen && !held && !document.hidden) play(hero) }, 12000)
  btn?.addEventListener('click', () => { held = !held; btn.setAttribute('aria-pressed', String(held)) })
})()
