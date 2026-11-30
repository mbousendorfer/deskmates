// Product pages: the autonomy control (autonomy.html) and the Activity filter (trust.html).
// Each block guards on its own markup. Scenes and [data-play] are played by site/main.js.
(() => {
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')

  /* ---------- Autonomy: three sample actions, each with Suggest · Draft · Act, drive one card ---------- */
  const dial = $('[data-dial]')
  if (dial) {
    const STEPS = ['suggest', 'draft', 'act']
    const card = $('[data-dial-card]', dial)
    const line = $('[data-dial-line]', dial)
    const count = $('[data-needs-count]', dial)
    const note = $('[data-needs-note]', dial)
    const rows = $$('[data-row]', dial)
    let active = rows.find(r => r.classList.contains('is-active')) || rows[0]

    const stepOf = row => $('input:checked', row).value
    const render = () => {
      const d = active.dataset, step = stepOf(active)
      card.className = card.className.replace(/\bis-\w+/g, '').trim() + ' is-' + d.agent
      $('[data-dial-mark]', card).src = `../shared/marks/${d.agent}.svg`
      $('[data-dial-name]', card).textContent = d.label
      $('[data-dial-agent]', card).textContent = d.name
      $('[data-dial-undo]', card).textContent = d.undo
      $('[data-dial-done]', card).textContent = d.done
      $$('[data-state]', card).forEach(s => s.classList.toggle('is-on', s.dataset.state === step))
      const pill = $('[data-dial-pill]', card)
      pill.textContent = step === 'act' ? d.done : step[0].toUpperCase() + step.slice(1)
      pill.className = 'pill ' + (step === 'act' ? 'pill--ok' : 'pill--agent')
      line.textContent = d[step]
      // The Desk: an action on Act leaves Needs you, and its slots stay dashed.
      let n = 0
      rows.forEach(r => {
        const gone = stepOf(r) === 'act'
        $$(`[data-for="${r.dataset.id}"]`, dial).forEach(li => { li.classList.toggle('is-gone', gone); if (!gone) n++ })
      })
      count.textContent = n
      note.setAttribute('aria-hidden', String(step !== 'act'))
      rows.forEach(r => r.classList.toggle('is-active', r === active))
    }
    rows.forEach(row => {
      const seg = $('.seg', row)
      const place = () => seg.style.setProperty('--i', STEPS.indexOf(stepOf(row)))
      row.addEventListener('change', () => { place(); active = row; render() })
      row.addEventListener('focusin', () => { if (active !== row) { active = row; render() } })
      row.addEventListener('click', e => { if (!e.target.closest('label, input') && active !== row) { active = row; render() } })
      place()
    })
    render()
    requestAnimationFrame(() => dial.classList.add('is-ready'))
  }

  /* ---------- Trust: Activity log filter (one agent at a time, plus Reversible only) ---------- */
  const ledger = $('[data-ledger]')
  if (ledger) {
    const agentChips = $$('[data-filter-agent]', ledger)
    const revChip = $('[data-filter-rev]', ledger)
    const rows = $$('.ledger__row', ledger)
    const empty = $('.ledger__empty', ledger)
    rows.forEach((r, i) => r.style.setProperty('--n', i))
    const apply = () => {
      const agent = agentChips.find(c => c.getAttribute('aria-pressed') === 'true')?.dataset.filterAgent || 'all'
      const rev = revChip.getAttribute('aria-pressed') === 'true'
      let k = 0
      rows.forEach(r => {
        const show = (agent === 'all' || r.dataset.agent === agent) && (!rev || 'rev' in r.dataset)
        r.hidden = !show
        r.classList.remove('is-in')
        if (show && !reduce.matches) { r.style.setProperty('--k', k++); void r.offsetWidth; r.classList.add('is-in') }
      })
      $$('.ledger__group', ledger).forEach(g => {
        const vis = $$('.ledger__row', g).filter(r => !r.hidden)
        g.hidden = !vis.length
        $$('.ledger__row', g).forEach(r => r.classList.toggle('is-first', r === vis[0]))
      })
      empty.hidden = rows.some(r => !r.hidden)
    }
    agentChips.forEach(c => c.addEventListener('click', () => {
      agentChips.forEach(x => x.setAttribute('aria-pressed', String(x === c)))
      apply()
    }))
    revChip.addEventListener('click', () => { revChip.setAttribute('aria-pressed', String(revChip.getAttribute('aria-pressed') !== 'true')); apply() })
    apply()
    rows.forEach(r => r.classList.remove('is-in'))
  }
})()
