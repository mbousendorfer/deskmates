// Home page only. site/main.js plays the schemes; this file drives the autonomy scheme from the real
// Suggest · Draft · Act control and counts the Fernway demo numbers up once.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')

  /* Autonomy: the radio group is the control; the scheme mirrors it. Static HTML shows Act, the scheme's end state. */
  const ctl = document.querySelector('[data-autonomy]')
  const dial = document.querySelector('.sc-autonomy-dial')
  if (ctl && dial) {
    const lines = [...document.querySelectorAll('[data-step-line]')]
    ctl.addEventListener('change', e => {
      const step = e.target.value
      ctl.style.setProperty('--i', ['suggest', 'draft', 'act'].indexOf(step))
      dial.classList.add('is-driven') // stops the intro story; .is-driven rules take over (site/home.css)
      dial.dataset.step = step
      lines.forEach(p => { p.hidden = p.dataset.stepLine !== step })
    })
  }

  /* Fernway demo numbers: count up once when the list is 35% in view. The HTML holds the final values. */
  const box = document.querySelector('[data-counters]')
  if (box && !reduce.matches && 'IntersectionObserver' in window) {
    const els = [...box.querySelectorAll('[data-count]')]
    const run = () => els.forEach(el => {
      const to = +el.textContent, t0 = performance.now(), dur = 1200
      el.style.minWidth = `${String(to).length}ch` // tabular digits: no shift while counting
      const tick = now => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3)
        el.textContent = Math.round(to * e)
        if (k < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run() } }, { threshold: 0.35 })
    io.observe(box)
  }
})()
