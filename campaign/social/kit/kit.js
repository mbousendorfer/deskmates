/* Agorapulse v2 · Social kit v3: the loop clock. API: campaign/social/kit/README.md.
   One clock drives every CSS animation on the page and the [data-count] numbers, so a recorder can capture exactly
   one period frame by frame and a browser preview shows the same thing.

   window.SV.period()      the loop period in ms (--ap-loop on <body>)
   window.SV.poster()      the poster time in ms (data-poster on <body>, a fraction, default .6)
   window.SV.seek(ms)      pause everything and show the frame at that time (the recorder calls this per frame)
   URL: ?t=<ms> freezes on that frame · ?poster freezes on the poster frame · ?guides=1 shows the margin.
   Under prefers-reduced-motion the page rests on the poster frame. */
(() => {
  const body = document.body
  const q = new URLSearchParams(location.search)
  if (q.get('guides') === '1') body.classList.add('sv-guides')
  body.classList.add('sv-loop')

  const period = () => parseFloat(getComputedStyle(body).getPropertyValue('--ap-loop')) || 8000
  const poster = () => period() * (parseFloat(body.dataset.poster) || 0.6)
  const frac = (el, name, d) => { const v = parseFloat(getComputedStyle(el).getPropertyValue(name)); return Number.isFinite(v) ? v : d }
  const ease = x => 1 - Math.pow(1 - x, 5) // ≈ --ap-ease cubic-bezier(.23,1,.32,1)

  // <b data-count="48" data-suffix="k" data-decimals="0" style="--on:.04">48k</b>: counts from data-from (0) to the
  // value over data-dur (a fraction, default .3) starting at --on, then holds. Pair it with .sv-countfade.
  const fmt = (v, d) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
  function counters(t) {
    const p = period()
    for (const el of document.querySelectorAll('[data-count]')) {
      const to = parseFloat(el.dataset.count), from = parseFloat(el.dataset.from || 0), d = parseInt(el.dataset.decimals || 0, 10)
      const on = frac(el, '--on', 0.04), dur = parseFloat(el.dataset.dur || 0.3)
      const x = (((t / p - on) % 1) + 1) % 1
      const v = from + (to - from) * ease(Math.min(1, x / dur))
      el.textContent = (el.dataset.prefix || '') + fmt(v, d) + (el.dataset.suffix || '')
    }
  }

  // t is not wrapped: every animation repeats on its own, so seek(period) must give the frame of seek(0)
  function seek(t) {
    for (const a of document.getAnimations()) { a.pause(); a.currentTime = t }
    counters(t)
    return t
  }
  window.SV = { period, poster, seek }

  const start = async () => {
    await document.fonts.ready
    const still = q.has('t') ? parseFloat(q.get('t')) : q.has('poster') || matchMedia('(prefers-reduced-motion: reduce)').matches ? poster() : null
    if (still !== null) { seek(still); return }
    const t0 = performance.now()
    const tick = now => { seek(now - t0); requestAnimationFrame(tick) }
    requestAnimationFrame(tick)
  }
  if (!navigator.webdriver) start() // the recorder drives the clock itself
  else seek(poster())
})()
