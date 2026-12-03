# Site shell

The nav, footer, page template and class vocabulary every page of the marketing site shares (Web v4).
Styles: `site/styles.css` (class API at its top). Behaviour: `site/main.js` (one file, every block guards on its own
markup). Direction and copy: `brand/SITE-DIRECTION.md`, then `copy/site.md`, `copy/pricing.md`.

## Paths and the `{root}` rule

The site deploys to `https://mbousendorfer.github.io/deskmates/`. Every link and asset is **relative**.
`{root}` is the way back to the repo root from the page: `""` for root pages (`index.html`, `pricing.html`),
`"../"` for pages in `product/` and `agents/`. Never write an absolute site path or "agorapulse-v2" in a URL.

## Build a page

1. Copy the page template below, set `{root}`, title, description, canonical and og tags.
2. Leave the two shell markers empty, then run, from the repo root:

```sh
node scripts/shell.mjs product/desk.html          # stamps nav + footer from this file, {root} computed from depth
```

The script is idempotent: re-run it on every page whenever this file changes.
The current page is marked automatically (`aria-current="page"` on its link, `.is-current` on its dropdown
trigger) by `main.js`; do not hand-edit the nav.

## Page template

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Desk · Agorapulse v2</title>
<meta name="description" content="…from copy/site.md Meta…">
<link rel="canonical" href="https://mbousendorfer.github.io/deskmates/product/desk.html">
<meta name="theme-color" content="#FFFFFF">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Agorapulse v2">
<meta property="og:title" content="The Desk · Agorapulse v2">
<meta property="og:description" content="…same as description…">
<meta property="og:url" content="https://mbousendorfer.github.io/deskmates/product/desk.html">
<meta property="og:image" content="https://mbousendorfer.github.io/deskmates/site/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="{root}site/img/favicon.svg">
<link rel="apple-touch-icon" href="{root}site/img/apple-touch-icon.png">
<link rel="stylesheet" href="{root}shared/tokens.css">
<link rel="stylesheet" href="{root}shared/components.css"> <!-- marks, wash tiles, lockups, pills (brandbook) -->
<link rel="stylesheet" href="{root}site/styles.css"> <!-- the only site stylesheet: no page CSS -->
<script src="{root}site/main.js" defer></script>
</head>
<body>
<!-- shell:nav --><!-- /shell:nav -->
<main id="main">
  <section class="hero">…</section>
  <section class="section">…</section>
</main>
<!-- shell:footer --><!-- /shell:footer -->
</body>
</html>
```

Images inside `<main>` use `{root}` too (`{root}shared/marks/nova-tile.svg`). `shared/agents/` is retired: never link it.

## Nav (stamped by `scripts/shell.mjs`)

Wordmark · Product ▾ · Agents ▾ · Pricing · Try the demo (stroked, new tab) · Menu (below 960px).
The Agents dropdown shows each agent as its 32px wash tile (the mark inlined, so `.dd__row img` never rounds it);
the Product rows carry a neutral 24u line icon, never an agent colour (a feature is not an agent).
Dropdowns are disclosure buttons (`aria-expanded`); Esc closes and returns focus to the trigger, focus leaving
closes, click outside closes, hover intent opens them on desktop with a mouse. Below 960px the menu is a
full-screen sheet; the dropdowns become accordions in it; `main` and `footer` are inert while it is open.

```html shell:nav
<svg class="sprite" aria-hidden="true" focusable="false">
  <symbol id="i-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></symbol>
  <symbol id="i-out" viewBox="0 0 24 24"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></symbol>
  <symbol id="i-close" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></symbol>
  <symbol id="i-lock" viewBox="0 0 24 24"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
</svg>
<a class="skip" href="#main">Skip to content</a>
<header class="nav" data-nav>
  <div class="wrap nav__bar">
    <a class="wordmark" href="{root}home.html" aria-label="Agorapulse v2, home"><span class="wordmark__agora">agora</span><span class="wordmark__pulse">pulse</span><span class="v2">v2</span></a>
    <nav class="nav__menu" id="nav-menu" aria-label="Main" data-menu>
      <ul class="nav__list" role="list">
        <li class="nav__item" data-dd>
          <button class="nav__link" type="button" aria-expanded="false" aria-controls="dd-product">Product<svg class="ic" aria-hidden="true"><use href="#i-chev"/></svg></button>
          <div class="dd" id="dd-product">
            <ul role="list">
              <li><a class="dd__row" href="{root}product/desk.html"><span class="glyph" aria-hidden="true"><svg class="ic" viewBox="0 0 24 24"><path d="M4 13h4l1.5 3h5l1.5-3h4"/><path d="M5.5 6.5 4 13v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5l-1.5-6.5A2 2 0 0 0 16.6 5H7.4a2 2 0 0 0-1.9 1.5Z"/></svg></span><span><b>The Desk</b><small>What needs you, on one screen</small></span></a></li>
              <li><a class="dd__row" href="{root}product/autonomy.html"><span class="glyph" aria-hidden="true"><svg class="ic" viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg></span><span><b>Autonomy</b><small>You set how far each agent goes</small></span></a></li>
              <li><a class="dd__row" href="{root}product/trust.html"><span class="glyph" aria-hidden="true"><svg class="ic" viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg></span><span><b>Trust</b><small>Every action shows its work</small></span></a></li>
            </ul>
          </div>
        </li>
        <li class="nav__item" data-dd>
          <button class="nav__link" type="button" aria-expanded="false" aria-controls="dd-agents">Agents<svg class="ic" aria-hidden="true"><use href="#i-chev"/></svg></button>
          <div class="dd dd--agents" id="dd-agents">
            <ul role="list">
              <li><a class="dd__row" href="{root}agents/"><span><b>Meet the team</b></span></a></li>
              <li class="dd__sep" role="presentation"></li>
              <li><a class="dd__row" href="{root}agents/nova.html"><span class="tile tile--sm is-nova" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 4H16A5 5 0 0 1 21 9V12A5 5 0 0 1 16 17H11.2L7.3 20.4C6.65 20.95 5.7 20.5 5.75 19.65L5.95 16.4A5 5 0 0 1 3 12V9A5 5 0 0 1 8 4ZM6.5 10.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM10.5 10.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM14.5 10.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z" fill="#CC2878" fill-rule="evenodd"/></svg></span><span><b>Nova</b><small>Community</small></span></a></li>
              <li><a class="dd__row" href="{root}agents/atlas.html"><span class="tile tile--sm is-atlas" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 3.05C20.8 2.8 21.25 3.25 20.95 4.05L16.1 17.25C15.85 17.95 14.9 18 14.6 17.3L12.1 11.9 6.75 9.45C6.05 9.15 6.1 8.2 6.85 7.95Z" fill="#DC6A30" fill-rule="evenodd"/><path d="M3.5 20.5C4.25 17 6.5 14.75 9.75 14.25" stroke="#DC6A30" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span><b>Atlas</b><small>Publishing</small></span></a></li>
              <li><a class="dd__row" href="{root}agents/iris.html"><span class="tile tile--sm is-iris" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M2.5 12a9.5 9.5 0 1 1 19 0a9.5 9.5 0 1 1 -19 0ZM4.91 10.49L4.91 10.49A1 1 0 0 0 6.86 10.91A5.25 5.25 0 0 1 11.63 6.76A1 1 0 0 0 11.49 4.77A7.25 7.25 0 0 0 4.91 10.49Z" fill="#8A62CC" fill-rule="evenodd"/></svg></span><span><b>Iris</b><small>Insights</small></span></a></li>
              <li><a class="dd__row" href="{root}agents/echo.html"><span class="tile tile--sm is-echo" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9.5 12a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0ZM5.5 12a6.5 6.5 0 1 1 13 0a6.5 6.5 0 1 1 -13 0ZM7.5 12a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0ZM1.5 12a10.5 10.5 0 1 1 21 0a10.5 10.5 0 1 1 -21 0ZM3.5 12a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0 -17 0Z" fill="#12AABA" fill-rule="evenodd"/></svg></span><span><b>Echo</b><small>Listening</small></span></a></li>
              <li><a class="dd__row" href="{root}agents/sage.html"><span class="tile tile--sm is-sage" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17C7 9.5 11.5 4 20.5 3.5C20 12.5 14.5 17 7 17ZM10.71 14.71L16.21 9.21A1 1 0 0 0 14.79 7.79L9.29 13.29A1 1 0 0 0 10.71 14.71Z" fill="#42B85A" fill-rule="evenodd"/><path d="M3.5 20.5L8 16" stroke="#42B85A" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span><b>Sage</b><small>Strategy</small></span></a></li>
              <li><a class="dd__row" href="{root}agents/juno.html"><span class="tile tile--sm is-juno" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9.5 8.6C9.5 7.85 10.3 7.4 10.95 7.8L16.6 11.2C17.2 11.57 17.2 12.43 16.6 12.8L10.95 16.2C10.3 16.6 9.5 16.15 9.5 15.4Z" fill="#12A87A" fill-rule="evenodd"/><path d="M3 8V5.5A2.5 2.5 0 0 1 5.5 3H8M16 3H18.5A2.5 2.5 0 0 1 21 5.5V8M21 16V18.5A2.5 2.5 0 0 1 18.5 21H16M8 21H5.5A2.5 2.5 0 0 1 3 18.5V16" stroke="#12A87A" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span><b>Juno</b><small>Video</small></span></a></li>
            </ul>
          </div>
        </li>
        <li class="nav__item"><a class="nav__link" href="{root}pricing.html">Pricing</a></li>
      </ul>
      <a class="btn btn--primary nav__sheet-cta" href="https://mbousendorfer.github.io/protopulse/" target="_blank" rel="noopener">Try the demo<svg class="ic ic--out" aria-hidden="true"><use href="#i-out"/></svg><span class="sr">(opens in a new tab)</span></a>
    </nav>
    <a class="btn btn--secondary btn--sm nav__cta" href="https://mbousendorfer.github.io/protopulse/" target="_blank" rel="noopener">Try the demo<svg class="ic ic--out" aria-hidden="true"><use href="#i-out"/></svg><span class="sr">(opens in a new tab)</span></a>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="nav-menu" data-menu-toggle><svg class="ic" aria-hidden="true"><use href="#i-menu"/></svg><span data-menu-label>Menu</span></button>
  </div>
</header>
```

## Footer (stamped by `scripts/shell.mjs`)

```html shell:footer
<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__brand">
      <a class="wordmark" href="{root}home.html" aria-label="Agorapulse v2, home"><span class="wordmark__agora">agora</span><span class="wordmark__pulse">pulse</span><span class="v2">v2</span></a>
      <img class="footer__team" src="{root}shared/marks/team.svg" alt="" width="306" height="36">
      <p>Six AI agents and one Desk.<br> A 2028 product concept with a live demo.</p>
    </div>
    <nav class="footer__col footer__col--product" aria-labelledby="f-product">
      <h2 class="footer__h" id="f-product">Product</h2>
      <ul role="list">
        <li><a href="{root}product/desk.html">The Desk</a></li>
        <li><a href="{root}product/autonomy.html">Autonomy</a></li>
        <li><a href="{root}product/trust.html">Trust</a></li>
        <li><a href="{root}pricing.html">Pricing</a></li>
      </ul>
    </nav>
    <nav class="footer__col footer__col--agents" aria-labelledby="f-agents">
      <h2 class="footer__h" id="f-agents">Agents</h2>
      <ul role="list">
        <li><a href="{root}agents/">Meet the team</a></li>
          <li><a href="{root}agents/nova.html"><span class="tile footer__tile is-nova" aria-hidden="true"><img src="{root}shared/marks/nova.svg" alt="" width="12" height="12"></span>Nova</a></li>
          <li><a href="{root}agents/atlas.html"><span class="tile footer__tile is-atlas" aria-hidden="true"><img src="{root}shared/marks/atlas.svg" alt="" width="12" height="12"></span>Atlas</a></li>
          <li><a href="{root}agents/iris.html"><span class="tile footer__tile is-iris" aria-hidden="true"><img src="{root}shared/marks/iris.svg" alt="" width="12" height="12"></span>Iris</a></li>
          <li><a href="{root}agents/echo.html"><span class="tile footer__tile is-echo" aria-hidden="true"><img src="{root}shared/marks/echo.svg" alt="" width="12" height="12"></span>Echo</a></li>
          <li><a href="{root}agents/sage.html"><span class="tile footer__tile is-sage" aria-hidden="true"><img src="{root}shared/marks/sage.svg" alt="" width="12" height="12"></span>Sage</a></li>
          <li><a href="{root}agents/juno.html"><span class="tile footer__tile is-juno" aria-hidden="true"><img src="{root}shared/marks/juno.svg" alt="" width="12" height="12"></span>Juno</a></li>
      </ul>
    </nav>
    <nav class="footer__col footer__col--more" aria-labelledby="f-more">
      <h2 class="footer__h" id="f-more">More</h2>
      <ul role="list">
        <li><a href="https://mbousendorfer.github.io/protopulse/" target="_blank" rel="noopener">Try the demo<svg class="ic" aria-hidden="true"><use href="#i-out"/></svg><span class="sr">(opens in a new tab)</span></a></li>
        <li><a href="https://www.agorapulse.com">agorapulse.com</a></li>
      </ul>
    </nav>
    <div class="footer__base">
      <p>Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand.</p>
      <p>© Agorapulse</p>
    </div>
  </div>
</footer>
```

## Class vocabulary (Web v4)

The full class API is the comment at the top of `site/styles.css`; `index.html` uses every pattern. Pages add no CSS
and no inline style except the data variables the API names (`--w`, `--full`, `--crop`, `--ratio`, `--x`, `--y`).
The v3 pieces are gone: `.stage`, `.feature`, `.hero__grid`, `.hero--stack`, `.closing`, `.ticks`, `.seg`, scenes,
`[data-play]`, page CSS files (`site/home.css`). `.ap-navy` stays in `shared/tokens.css` for films and social only:
no dark section on the site.

| Section type | Markup |
|---|---|
| Hero | `section.hero` > `.wrap.hero__text` + `.hero__media` > `.wrap` > `figure.shot.shot--hero` |
| Chapter | `.chapter` (split 5/7) · `.chapter--flip` · `.chapter--wide` · `.chapter--text` |
| Tour | `.tour` > `.tour__tabs[role=tablist]` + `.tour__panel[role=tabpanel]` (main.js wires it) |
| Grid | `.tiles` · `.steps` · `.stats` · `.price-rows` |
| Band | `section.section--canvas` > `.wrap.band` |

Product captures: `figure.shot` with `style="--w:<png width / 2>"`, on a `.plate` (`.is-<agent>` for that agent's
wash). `.shot--crop` only when the crop's own card border is its edge (desk-batch, autonomy, plan-review,
insights-report, strategy-campaign, video-clips, promotion-request, focus-mode); other crops keep the frame border.
Captures: `site/img/product/README.md`.

Icons in the sprite: `i-chev`, `i-arrow`, `i-out` (new tab), `i-menu`, `i-close`, `i-plus`, `i-lock`, `i-check`:
`<svg class="ic" aria-hidden="true"><use href="#i-lock"/></svg>`. A page that needs more line icons adds its own
`<svg class="sprite">` after the nav (index.html: `i-gauge`, `i-undo`, `i-list`, `i-pause`, `i-key`).

## Motion

The hero text enters once (CSS), the hero frame fades in 120ms later. Tabs crossfade 180ms, hovers answer the
pointer, the FAQ plus turns 45°. Nothing moves on scroll, nothing loops, nothing counts up. Under
`prefers-reduced-motion: reduce` every element renders in its end state with no transition.

## Rules that the CSS already enforces (keep them)

Text grey-80 to grey-100 only; lines grey-20; electric blue only on links and controls; orange only for the primary
CTA (the nav's "Try the demo" is stroked, so the hero's orange button is the one per view); no uppercase labels; no
side accent bars (tabs use an underline); buttons auto width; card hover = blue border; one shadow, on a frame that
sits on a plate or band; no dark section.
