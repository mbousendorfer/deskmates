// Agorapulse v2 marketing site. Vanilla, no build, one file for every page. Each block guards on its own markup.
// Contract: site/SHELL.md.
(() => {
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const desktop = matchMedia('(min-width: 960px)')
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)')

  /* ---------- Nav ---------- */
  const nav = $('[data-nav]')
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 8)
    addEventListener('scroll', onScroll, { passive: true }); onScroll()

    // Current page: mark the link whose URL is this page, and its dropdown's trigger.
    const here = location.pathname.replace(/index\.html$/, '')
    $$('a[href]', nav).forEach(a => {
      if (a.target === '_blank' || new URL(a.href).pathname.replace(/index\.html$/, '') !== here) return
      a.setAttribute('aria-current', 'page')
      a.closest('[data-dd]')?.querySelector('.nav__link')?.classList.add('is-current')
    })

    // Dropdowns: disclosure buttons (aria-expanded), one open at a time, Esc closes and returns focus,
    // hover intent on desktop with a fine pointer, click anywhere else closes.
    const items = $$('[data-dd]', nav)
    const btnOf = li => li.querySelector('.nav__link')
    const setOpen = (li, open) => {
      li.classList.toggle('is-open', open)
      btnOf(li).setAttribute('aria-expanded', String(open))
    }
    const closeAll = except => items.forEach(li => li !== except && li.classList.contains('is-open') && setOpen(li, false))
    items.forEach(li => {
      const btn = btnOf(li)
      let timer, hoveredAt = 0
      btn.addEventListener('click', () => {
        // A click right after hover-intent opened it keeps it open instead of closing it.
        if (li.classList.contains('is-open') && performance.now() - hoveredAt < 400) return
        const open = !li.classList.contains('is-open')
        closeAll(li); setOpen(li, open)
      })
      li.addEventListener('pointerenter', e => {
        if (e.pointerType !== 'mouse' || !desktop.matches || !finePointer.matches) return
        clearTimeout(timer)
        timer = setTimeout(() => { if (!li.classList.contains('is-open')) { closeAll(li); setOpen(li, true); hoveredAt = performance.now() } }, 80)
      })
      li.addEventListener('pointerleave', e => {
        if (e.pointerType !== 'mouse' || !desktop.matches) return
        clearTimeout(timer)
        timer = setTimeout(() => setOpen(li, false), 220)
      })
      li.addEventListener('focusout', e => { if (desktop.matches && !li.contains(e.relatedTarget)) setOpen(li, false) })
    })
    document.addEventListener('click', e => { if (!e.target.closest('[data-dd]')) closeAll() })

    // Mobile: full-screen sheet. The page behind is inert while it is open.
    const toggle = $('[data-menu-toggle]', nav), label = $('[data-menu-label]', nav)
    const setMenu = open => {
      nav.classList.toggle('is-open', open)
      toggle.setAttribute('aria-expanded', String(open))
      label.textContent = open ? 'Close' : 'Menu'
      toggle.querySelector('use')?.setAttribute('href', open ? '#i-close' : '#i-menu')
      document.body.classList.toggle('menu-open', open)
      $$('body > main, body > footer').forEach(el => { el.inert = open })
      if (!open) closeAll()
    }
    toggle?.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')))
    $('[data-menu]', nav)?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false) })
    desktop.addEventListener('change', () => { if (nav.classList.contains('is-open')) setMenu(false) })

    addEventListener('keydown', e => {
      if (e.key !== 'Escape') return
      const open = items.find(li => li.classList.contains('is-open'))
      if (open) { setOpen(open, false); btnOf(open).focus(); return }
      if (nav.classList.contains('is-open')) { setMenu(false); toggle.focus() }
    })
  }

  /* ---------- Tabs (home: the Desk) ----------
     [data-tabs] > [role=tablist] > button[role=tab][aria-controls] + [role=tabpanel] (hidden unless selected).
     A click, Enter or Space selects; arrows, Home and End move focus along the row (manual activation, so nothing
     switches until the reader asks). Roving tabindex: only the selected tab is in the Tab order. */
  $$('[data-tabs]').forEach(box => {
    const tabs = $$('[role="tab"]', box)
    const select = tab => tabs.forEach(t => {
      const on = t === tab
      t.setAttribute('aria-selected', String(on))
      t.tabIndex = on ? 0 : -1
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on
    })
    const list = $('[role="tablist"]', box)
    box.addEventListener('click', e => { const t = e.target.closest('[role="tab"]'); if (t) select(t) })
    list.addEventListener('keydown', e => {
      const i = tabs.indexOf(document.activeElement)
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key]
      if (i < 0 || to === undefined) return
      e.preventDefault()
      const next = tabs[(to + tabs.length) % tabs.length]
      tabs.forEach(t => { t.tabIndex = t === next ? 0 : -1 }) // Tab from the focused tab then reaches the panel
      next.focus()
    })
    // Leaving the row puts the selected tab back in the Tab order
    list.addEventListener('focusout', e => { if (!list.contains(e.relatedTarget)) tabs.forEach(t => { t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1 }) })
  })

  /* ---------- Accordion (home: autonomy) ----------
     [data-acc] > .acc__item > h3 > button[aria-expanded][aria-controls] + .acc__panel. One row open at a time;
     the open row's button closes it. The height eases through grid-template-rows (site/home.css). */
  $$('[data-acc]').forEach(acc => {
    const items = $$('.acc__item', acc)
    acc.addEventListener('click', e => {
      const btn = e.target.closest('.acc__btn')
      if (!btn) return
      const item = btn.closest('.acc__item'), open = btn.getAttribute('aria-expanded') !== 'true'
      items.forEach(it => {
        const on = it === item && open
        it.classList.toggle('is-open', on)
        $('.acc__btn', it).setAttribute('aria-expanded', String(on))
      })
    })
  })

  /* ---------- Pricing: Monthly / Annual ----------
     <fieldset data-billing> with two radios (value annual|monthly). Every [data-price] holds data-annual and
     data-monthly; every [data-billing-text] holds both wordings the same way. */
  const billing = $('[data-billing]')
  if (billing) {
    const thumb = $('.billing__thumb', billing)
    const status = $('[data-billing-status]')
    const place = () => {
      const label = $('input:checked + label', billing)
      if (!label || !thumb) return
      thumb.style.setProperty('--w', label.offsetWidth + 'px')
      thumb.style.setProperty('--x', label.offsetLeft + 'px')
    }
    const swap = (el, text, dir) => {
      if (el.textContent === text) return
      if (reduce.matches || !el.animate) { el.textContent = text; return }
      el.getAnimations().forEach(a => a.cancel())
      el.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${-dir * 35}%)`, opacity: 0 }], { duration: 120, easing: 'ease-in' })
        .finished.then(() => {
          el.textContent = text
          el.animate([{ transform: `translateY(${dir * 35}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' })
        }).catch(() => { el.textContent = text })
    }
    const apply = () => {
      const mode = $('input:checked', billing).value
      const dir = mode === 'monthly' ? 1 : -1
      $$('[data-price]').forEach((el, i) => setTimeout(() => swap(el, el.dataset[mode], dir), reduce.matches ? 0 : Math.min(i, 4) * 30))
      $$('[data-billing-text]').forEach(el => { el.textContent = el.dataset[mode] })
      if (status) status.textContent = mode === 'monthly' ? 'Showing prices billed monthly.' : 'Showing prices billed annually.'
      place()
    }
    billing.addEventListener('change', apply)
    addEventListener('resize', place)
    document.fonts?.ready.then(place)
    place()
    requestAnimationFrame(() => billing.classList.add('is-ready'))
  }
})()
