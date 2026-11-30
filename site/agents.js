// Agents overview and agent pages: play each agent mark's motion signature (brand/BRAND.md §6.5).
// The keyframes live inside each inlined svg.mark-motion and only exist under prefers-reduced-motion: no-preference,
// so without motion every mark simply shows its finished state. Schemes are played by site/main.js.
(() => {
  const play = svg => { svg.classList.remove('is-playing'); svg.getBoundingClientRect(); svg.classList.add('is-playing') }

  // Agent page hero: the mark plays once on load, with the text entrance.
  document.querySelectorAll('.ahero__mark').forEach(svg => setTimeout(() => play(svg), 240))

  // Overview: the six sign in turn, in department order, when the grid is 35% in view; once.
  const groups = document.querySelectorAll('[data-sig-group]')
  if (groups.length) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return
      io.unobserve(e.target)
      e.target.querySelectorAll('[data-sig] .mark-motion').forEach((svg, i) => setTimeout(() => play(svg), 120 + i * 140))
    }), { threshold: 0.35 })
    groups.forEach(g => io.observe(g))
  }

  // A card replays its signature when you point at it or tab to it.
  document.querySelectorAll('[data-sig]').forEach(card => {
    const svg = card.querySelector('.mark-motion')
    card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') play(svg) })
    card.addEventListener('focus', () => play(svg))
  })
})()
