#!/usr/bin/env node
/**
 * build-social-reference.mjs — the Social v3 reference posts (BRAND.md §10.2.1): the bar the rebuild must reach.
 *
 *   node scripts/build-social-reference.mjs           # HTML in campaign/social/kit/reference/
 *   node scripts/build-social-reference.mjs --png     # + posters in campaign/png/social/reference/ (+ contrast audit)
 *   node scripts/build-social-reference.mjs --mp4     # + the seamless MP4 loops (and their poster PNGs)
 *   add a post id after the flag to build only that one (e.g. --mp4 nova-card)
 *
 * Built with the kit only (campaign/social/kit/social-kit.css + kit.js, scripts/lib-social.mjs). Copy is the existing
 * copy deck (copy/social-edu-events.md, copy/social-product-data.md), unchanged.
 */
import { writeFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { ROOT, LEGAL, DEPT, NAME, head, mark, markSrc, netSprite, net, wordmark, renderPng, recordLoop, audit, close } from './lib-social.mjs'

const DIR = resolve(ROOT, 'campaign/social/kit/reference')
const PNG = resolve(ROOT, 'campaign/png/social/reference')
const R = '../../../../' // reference/ → repo root
const ORDER = ['nova', 'atlas', 'iris', 'echo', 'sage', 'juno']

const lock = (a, dark) => `<span class="sv-lock is-${a}"><img src="${markSrc(a, { root: R, dark })}" alt=""><b>${NAME(a)}</b><span>${DEPT[a]}</span></span>`
const tileImg = (a, dark, ts) => `<span class="sv-tile is-${a}"${ts ? ` style="--ts:${ts}px"` : ''}><img src="${markSrc(a, { root: R, dark })}" alt=""></span>`
const mk = (a, dark) => `<img class="sv-mk" src="${markSrc(a, { root: R, dark })}" alt="">`
const legal = `<p class="sv-legal">${LEGAL}</p>`

const doc = ({ title, cls, format, poster = 0.6, css = '', ground, stage, safe, extra = '' }) => `<!doctype html>
<html lang="en">
<head>
${head({ root: R, title })}
<!-- Built by scripts/build-social-reference.mjs with the Social v3 kit (campaign/social/kit/README.md). Edit the generator. -->
<style>${css}</style>
</head>
<body class="sv ${cls}" data-format="${format}" data-poster="${poster}">
${netSprite()}
<div class="sv-ground" aria-hidden="true">${ground}</div>
<div class="sv-stage" aria-hidden="true">${stage}</div>
<div class="sv-grain" aria-hidden="true"></div>
<div class="sv-safe">${safe}</div>${extra}
</body>
</html>
`

const P = []

/* (a) Agent card · Nova · 1080 × 1350 · navy, solo glow, the mark large and cropped, the inbox floating in depth */
P.push({ id: 'nova-card', w: 1080, h: 1350, mp4: true, html: doc({
  title: 'Nova · Community · agent card', cls: 'ap-navy is-nova', format: 'portrait',
  css: `
  .sv-top { justify-content: flex-start; }
  .who { margin-top: auto; }
  .sv-h { margin-top: 28px; max-width: 940px; font-size: 100px; }
  .lead2 { margin-top: 18px; font-size: 54px; font-weight: 700; letter-spacing: -0.025em; line-height: 1.05; color: var(--ap-ink-2); }
  .big { left: 380px; top: -150px; --size: 940px; --sig: .1; --hy: -18px; }
  .inbox { left: 56px; top: 250px; width: 560px; --rx: 10deg; --ry: 18deg; --rz: -4deg; }
  .inbox .sv-card { padding: 8px 26px; }
  .inbox .sv-row { min-height: 84px; gap: 22px; }
  .inbox .sv-net { width: 38px; height: 38px; }
  .inbox .r-slot { display: flex; align-items: center; gap: 14px; flex: none; width: 160px; justify-content: flex-end; }
  .inbox .sv-mk { width: 32px; height: 32px; }
  .inbox .sv-pill { height: 40px; font-size: 21px; padding: 0 16px; }
  .needs { left: 450px; top: 640px; width: 520px; --rx: 8deg; --ry: 14deg; --rz: -3deg; }
  .needs .sv-card { display: grid; gap: 18px; padding: 26px 28px; }
  .needs .sv-title { font-size: 28px; }
  .needs .sv-row { gap: 20px; min-height: 0; }
  .needs .sv-net { width: 40px; height: 40px; }
  .needs .sv-pill { height: 44px; font-size: 22px; padding: 0 18px; }
  .sv-legal { margin-top: 40px; max-width: 620px; }`,
  ground: `
    <i class="sv-glow is-nova" style="--x:70%;--y:18%;--s:1500px;--e:1;--a:.62;--dx:-40px;--dy:30px"></i>
    <i class="sv-glow sv-glow--hot is-nova" style="--x:52%;--y:38%;--s:620px;--a:.6;--b:90px;--ph:.25;--ds:1.12"></i>
    <i class="sv-glow is-nova" style="--x:0%;--y:104%;--s:1000px;--a:.2;--ph:.5"></i>
    <i class="sv-glow sv-glow--steel" style="--x:0%;--y:30%;--s:900px;--a:.36;--ph:.7;--dx:30px;--dy:20px"></i>
    <div class="sv-vignette"></div>`,
  stage: `
    <div class="sv-mark sv-sig sv-hover is-nova big"><i class="sv-mark__glow"></i>${mark('nova', { dark: true })}</div>
    <div class="sv-plane inbox"><div class="sv-z" data-z="mid" style="width:100%"><div class="sv-float" style="--fy:-14px;--ph:.15">
      <div class="sv-card sv-rows">
        ${[['instagram', 1, .13], ['tiktok', 1, .17], ['linkedin', 0], ['facebook', 1, .21], ['youtube', 0]].map(([n, done, on]) => `<div class="sv-row">${net(n)}<i class="sv-sk${done ? '' : ' sv-sk--1'}" style="--l:${done ? 62 : 80}%"></i><span class="r-slot">${done ? `<span class="sv-step" style="--on:${on}">${mk('nova')}</span><span class="sv-pill sv-pill--ok sv-step" style="--on:${on + .02}">Sent</span>` : ''}</span></div>`).join('')}
      </div></div></div></div>
    <div class="sv-plane needs"><div class="sv-z" data-z="front" style="width:100%"><div class="sv-float" style="--fy:-20px;--fx:6px;--ph:.4">
      <div class="sv-card"><p class="sv-title">Needs you</p><div class="sv-row">${net('linkedin')}<i class="sv-sk sv-sk--1" style="--l:70%"></i><span class="sv-pill sv-pill--you sv-step" style="--on:.26">Always you</span></div></div>
    </div></div></div>`,
  safe: `<div class="sv-top">${wordmark()}</div>
    <p class="who">${lock('nova', true)}</p>
    <h1 class="sv-h">I’ll answer the shipping questions.</h1>
    <p class="lead2">The journalist is yours.</p>
    ${legal}`,
}) })

/* (b) Big number · Juno · 1080 × 1350 · navy, the number counts up, three clips fanned in depth */
P.push({ id: 'number-48k', w: 1080, h: 1350, mp4: true, html: doc({
  title: '48k · Juno · Fernway demo number', cls: 'ap-navy is-juno', format: 'portrait', poster: .6,
  css: `
  .num { margin-top: 84px; margin-left: -10px; }
  .sub { margin-top: 40px; max-width: 700px; font-size: 46px; font-weight: 600; line-height: 1.16; letter-spacing: -0.015em; }
  .foot { margin-top: auto; }
  .sv-legal { margin-top: 24px; max-width: 560px; }
  .clips { left: 290px; top: 730px; width: 780px; height: 600px; --rx: 8deg; --ry: -22deg; --rz: 4deg; }
  .clip { position: absolute; width: 272px; height: 484px; padding: 14px; border-radius: 30px; display: grid; grid-template-rows: 1fr auto; gap: 16px; }
  .clip .vid { position: relative; border-radius: 18px; background: var(--agent-juno-dark-wash); overflow: hidden; }
  .clip .vid .sv-net { position: absolute; left: 16px; top: 16px; width: 40px; height: 40px; }
  .clip .cc { position: absolute; left: 20px; right: 20px; bottom: 22px; display: grid; justify-items: center; gap: 10px; }
  .clip .cc i { display: block; height: 14px; border-radius: 9px; background: var(--ap-white); }
  .clip .bar { height: 10px; margin: 0 6px 6px; border-radius: 9px; background: var(--ap-grey-10); position: relative; overflow: hidden; }
  .clip .bar i { position: absolute; inset: 0; border-radius: 9px; background: var(--agent-juno); }
  .clip .sv-pill { position: absolute; right: 14px; top: 16px; height: 40px; font-size: 21px; padding: 0 15px; }`,
  ground: `
    <i class="sv-glow is-juno" style="--x:80%;--y:70%;--s:1400px;--e:1;--a:.7;--dx:-50px;--dy:-20px"></i>
    <i class="sv-glow sv-glow--hot is-juno" style="--x:76%;--y:66%;--s:560px;--a:.55;--b:90px;--ph:.3"></i>
    <i class="sv-glow sv-glow--steel" style="--x:0%;--y:6%;--s:1200px;--a:.42;--ph:.6"></i>
    <div class="sv-vignette"></div>`,
  stage: `
    <div class="sv-plane clips">
      ${[['youtube', 0, 60, 'back', .5], ['instagram', 250, 30, 'mid', .25], ['tiktok', 500, 0, 'front', 0]].map(([n, x, y, z, ph], i) => `
      <div class="sv-z" data-z="${z}" style="left:${x}px;top:${y}px"><div class="sv-float" style="--fy:${-12 - i * 5}px;--ph:${ph}">
        <div class="sv-card clip"><div class="vid">${net(n)}<div class="cc"><i style="width:86%"></i><i style="width:54%"></i></div>${n === 'tiktok' ? '<span class="sv-pill sv-pill--ok sv-step" style="--on:.28">Sent</span>' : ''}</div><span class="bar"><i class="sv-write" style="--on:${.14 + i * .06}"></i></span></div>
      </div></div>`).join('')}
    </div>`,
  safe: `<div class="sv-top">${wordmark()}<span class="sv-small">Fernway demo workspace</span></div>
    <p class="sv-num num"><b class="sv-countfade" data-count="48" data-suffix="k" style="--on:.04;font-weight:inherit;display:inline-block">48k</b></p>
    <p class="sub">views on TikTok for the repair clip Juno cut from a long video.</p>
    <p class="foot">${lock('juno', true)}</p>
    ${legal}`,
}) })

/* (c) Carousel · How Agorapulse v2 works · cover (team aurora) + inner slide 5 (Nova, two cards in depth) */
P.push({ id: 'how-it-works-cover', w: 1080, h: 1350, mp4: true, html: doc({
  title: 'How Agorapulse v2 works · cover', cls: 'ap-navy', format: 'portrait', poster: .6,
  css: `
  .sv-h { margin-top: 80px; font-size: 116px; max-width: 920px; }
  .sv-lead { margin-top: 28px; max-width: 720px; color: var(--ap-ink-2); font-size: 42px; }
  .desk { left: 250px; top: 590px; width: 700px; --rx: 12deg; --ry: -16deg; --rz: 3deg; }
  .desk .sv-card { display: grid; padding: 26px 30px 12px; }
  .desk .hd { display: flex; align-items: center; justify-content: space-between; padding-bottom: 8px; }
  .desk .sv-title { font-size: 32px; }
  .desk .sv-row { min-height: 88px; gap: 20px; }
  .desk .sv-tile { --ts: 30px; }
  .desk .sv-pill { height: 42px; font-size: 22px; padding: 0 16px; }
  .team { left: 40px; top: 1000px; width: 1100px; --rx: 18deg; --ry: -16deg; --rz: -2deg; }
  .team .sv-team { --size: 112px; --gap: 48px; }
  .sv-legal { margin-top: auto; max-width: 620px; }`,
  ground: `
    <div class="sv-aurora" style="--x:50%;--y:64%;--s:1800px;--r:-12deg;--b:70px">${ORDER.map((a, i) => `<i class="is-${a}" style="--ph:${i / 6}"></i>`).join('')}</div>
    <i class="sv-glow sv-glow--steel" style="--x:6%;--y:2%;--s:1100px;--a:.42;--ph:.5"></i>
    <div class="sv-vignette"></div>`,
  stage: `
    <div class="sv-plane team"><div class="sv-z" style="--z:80px">
      <div class="sv-team">${ORDER.map((a, i) => `<div class="sv-sig sv-hover is-${a}" style="--sig:${.06 + i * .035};--ph:${i / 6};--hy:-10px"><i class="sv-mark__glow"></i>${mark(a, { dark: true })}</div>`).join('')}</div>
    </div></div>
    <div class="sv-plane desk"><div class="sv-z" data-z="back" style="width:100%"><div class="sv-float" style="--fy:-14px;--ph:.2">
      <div class="sv-card"><div class="hd"><p class="sv-title">Needs you</p><span class="sv-pill">3</span></div>
        ${[['nova', .3], ['atlas', .36], ['echo', .42]].map(([a, on]) => `<div class="sv-row">${tileImg(a, false)}<i class="sv-sk sv-sk--1 sv-write" style="--l:${a === 'atlas' ? 58 : 74}%;--on:${on}"></i></div>`).join('')}
      </div></div></div></div>`,
  safe: `<div class="sv-top">${wordmark()}</div>
    <h1 class="sv-h">How Agorapulse v2 works.</h1>
    <p class="sv-lead">Six agents run the routine. You make the calls.</p>
    ${legal}`,
  extra: '<span class="sv-count">1 of 8</span>',
}) })

P.push({ id: 'how-it-works-05', w: 1080, h: 1350, mp4: false, html: doc({
  title: 'How Agorapulse v2 works · 5 of 8', cls: 'ap-navy is-nova', format: 'portrait', poster: .6,
  css: `
  .sv-h { margin-top: 80px; font-size: 112px; }
  .sv-lead { margin-top: 28px; max-width: 820px; color: var(--ap-ink-2); }
  .draft { left: 60px; top: 600px; width: 680px; --rx: 10deg; --ry: 16deg; --rz: -4deg; }
  .draft .sv-card { display: grid; gap: 22px; padding: 32px 34px 40px; }
  .draft .who { display: flex; align-items: center; gap: 18px; }
  .draft .who .sv-tile { --ts: 36px; }
  .draft .sv-title { font-size: 32px; } .draft .sv-meta { font-size: 23px; }
  .draft .sv-sk { flex: none; height: 16px; }
  .draft .sv-pill { margin-left: auto; height: 42px; font-size: 22px; padding: 0 16px; }
  .why { left: 300px; top: 850px; width: 620px; --rx: 8deg; --ry: 12deg; --rz: -2deg; }
  .why .sv-card { display: grid; gap: 24px; padding: 32px 34px; }
  .why .sv-title { font-size: 32px; }
  .why .ln { display: grid; grid-template-columns: 180px 1fr; align-items: center; gap: 18px; font-size: 25px; font-weight: 600; color: var(--ap-grey-80); }
  .why .ln b { color: var(--ap-grey-100); font-weight: 600; }
  .why .conf { height: 16px; border-radius: 9px; background: var(--ap-grey-10); position: relative; overflow: hidden; }
  .why .conf i { position: absolute; inset: 0 14% 0 0; border-radius: 9px; background: var(--agent-nova); }
  .sv-legal { margin-top: auto; max-width: 620px; }`,
  ground: `
    <i class="sv-glow is-nova" style="--x:26%;--y:66%;--s:1300px;--a:.62"></i>
    <i class="sv-glow sv-glow--hot is-nova" style="--x:40%;--y:62%;--s:520px;--a:.5;--b:90px"></i>
    <i class="sv-glow sv-glow--steel" style="--x:0%;--y:0%;--s:1000px;--a:.4"></i>
    <div class="sv-vignette"></div>`,
  stage: `
    <div class="sv-plane draft"><div class="sv-z" data-z="back" style="width:100%"><div class="sv-float" style="--fy:-12px">
      <div class="sv-card"><div class="who">${tileImg('nova', false)}<div><p class="sv-title">Nova</p><p class="sv-meta is-nova">Community</p></div><span class="sv-pill">Draft</span></div>
        <i class="sv-sk sv-sk--1" style="--l:92%"></i><i class="sv-sk" style="--l:84%"></i><i class="sv-sk" style="--l:70%"></i><i class="sv-sk" style="--l:46%"></i></div>
    </div></div></div>
    <div class="sv-plane why"><div class="sv-z" data-z="front" style="width:100%"><div class="sv-float" style="--fy:-18px;--ph:.35">
      <div class="sv-card"><p class="sv-title">Why you’re seeing this</p>
        <p class="ln">Rule<i class="sv-sk" style="--l:88%"></i></p>
        <p class="ln">Confidence<span class="conf"><i></i></span></p>
        <p class="ln">Sources<b>Order #48102 · Shopify</b></p></div>
    </div></div></div>`,
  safe: `<div class="sv-top">${wordmark()}${lock('nova', true)}</div>
    <h1 class="sv-h">Every action says why.</h1>
    <p class="sv-lead">The agent, the Playbook rule, a confidence score and the sources.</p>
    ${legal}`,
  extra: '<span class="sv-count">5 of 8</span>',
}) })

/* (d) Event · launch webinar · 1080 × 1080 · light ground, team aurora in tints, the agenda floating */
const agenda = [['17:00', 'iris', 'The 07:00 brief and the Desk'], ['17:15', 'nova', 'Suggest, Draft and Act on live replies'], ['17:30', null, 'Your questions']]
P.push({ id: 'webinar-square', w: 1080, h: 1080, mp4: true, html: doc({
  title: 'Launch webinar · square', cls: 'sv--light', format: 'square', poster: .6,
  css: `
  .kind { margin-top: 44px; font-size: 30px; font-weight: 600; color: var(--ap-grey-80); }
  .sv-h { margin-top: 12px; font-size: 90px; max-width: 900px; }
  .when { margin-top: 22px; font-size: 34px; font-weight: 700; letter-spacing: -0.01em; }
  .handle { font-size: var(--t-small); font-weight: 600; color: var(--ap-grey-80); }
  .agenda { left: 150px; top: 520px; width: 800px; --rx: 20deg; --ry: -10deg; --rz: 2deg; }
  .agenda .sv-card { padding: 4px 34px; }
  .agenda .sv-row { min-height: 88px; gap: 22px; font-size: 28px; font-weight: 600; }
  .agenda .sv-row + .sv-row { border-top: 2px solid var(--ap-grey-20); }
  .agenda .sv-time { flex: none; width: 3.4em; font-size: 26px; color: var(--ap-grey-80); }
  .agenda .sv-tile { --ts: 30px; }
  .agenda .you { flex: none; width: 48px; display: grid; place-items: center; font-size: 22px; font-weight: 700; }
  .foot { margin-top: auto; display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; }
  .where { max-width: 520px; font-size: 26px; font-weight: 600; line-height: 1.3; color: var(--ap-grey-100); }
  .tiles { display: flex; gap: 10px; } .tiles .sv-tile { --ts: 30px; --k: 1.6; }
  .reg { display: grid; justify-items: end; gap: 16px; font-size: 26px; font-weight: 600; color: var(--ap-grey-100); white-space: nowrap; }
  .sv-legal { margin-top: 20px; color: var(--ap-grey-100); }`,
  ground: `
    <div class="sv-aurora" style="--x:50%;--y:80%;--s:1700px;--r:-8deg;--b:40px">${ORDER.map((a, i) => `<i class="is-${a}" style="--ph:${i / 6}"></i>`).join('')}</div>
    <div class="sv-aurora sv-aurora--hot" style="--x:55%;--y:68%;--s:1100px;--r:-8deg;--b:50px">${ORDER.map((a, i) => `<i class="is-${a}" style="--ph:${((i + 3) % 6) / 6}"></i>`).join('')}</div>`,
  stage: `
    <div class="sv-plane agenda"><div class="sv-z" style="width:100%"><div class="sv-float" style="--fy:-12px">
      <div class="sv-card sv-rows">${agenda.map(([t, a, what], i) => `<div class="sv-row"><span class="sv-time">${t}</span>${a ? tileImg(a, false) : '<span class="you">You</span>'}<span>${what}</span></div>`).join('')}</div>
    </div></div></div>`,
  safe: `<div class="sv-top">${wordmark()}<span class="handle">@agorapulse</span></div>
    <p class="kind">Launch webinar</p>
    <h1 class="sv-h">A Tuesday morning with six agents.</h1>
    <p class="when">Tuesday 14 March 2028 · 17:00 CET</p>
    <div class="foot"><p class="where">Online, 45 minutes. We run the Fernway demo live and take your questions.</p><div class="reg"><span class="tiles">${ORDER.map(a => tileImg(a, false)).join('')}</span>Register: link in the post</div></div>
    ${legal}`,
}) })

/* (e) LinkedIn landscape · 1200 × 627 · handoff, Echo → Atlas pair gradient, three cards stepping down in depth */
P.push({ id: 'handoff-landscape', w: 1200, h: 627, mp4: true, html: doc({
  title: 'Spotted by Echo, drafted by Atlas · landscape', cls: 'ap-navy', format: 'landscape', poster: .6,
  css: `
  .sv-h { margin-top: 40px; max-width: 520px; font-size: 52px; }
  .sv-lead { margin-top: 18px; max-width: 460px; color: var(--ap-ink-2); }
  .sv-legal { margin-top: auto; max-width: 480px; }
  .row { left: 610px; top: 64px; width: 500px; height: 480px; --rx: 8deg; --ry: -14deg; --rz: 0deg; }
  .row .sv-card { width: 250px; display: grid; gap: 14px; padding: 20px; }
  .row .who { display: flex; align-items: center; gap: 12px; }
  .row .sv-tile { --ts: 30px; }
  .row .sv-title { font-size: 22px; } .row .sv-meta { font-size: 17px; }
  .row .sv-sk { flex: none; height: 10px; }
  .row .sv-pill { justify-self: start; height: 34px; font-size: 17px; padding: 0 13px; }
  .wire { position: absolute; left: 0; top: 0; width: 500px; height: 480px; overflow: visible; }`,
  ground: `
    <i class="sv-glow is-echo" style="--x:62%;--y:18%;--s:820px;--a:.62;--dx:30px"></i>
    <i class="sv-glow is-atlas" style="--x:92%;--y:92%;--s:860px;--a:.7;--ph:.5;--dx:-30px"></i>
    <i class="sv-glow sv-glow--steel" style="--x:0%;--y:0%;--s:800px;--a:.4"></i>
    <div class="sv-vignette"></div>`,
  stage: `
    <div class="sv-plane row">
      <svg class="wire" viewBox="0 0 500 480" aria-hidden="true">
        <path d="M120 128 C 120 170 150 186 190 186" stroke="var(--agent-echo)" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M120 128 C 120 170 150 186 190 186" pathLength="100" class="sv-pulse" stroke="var(--agent-echo-dark-ink)" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M300 290 C 300 330 320 350 360 350" stroke="var(--agent-atlas)" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M300 290 C 300 330 320 350 360 350" pathLength="100" class="sv-pulse" stroke="var(--agent-atlas-dark-ink)" stroke-width="5" fill="none" stroke-linecap="round" style="--ph:.25"/>
      </svg>
      <div class="sv-z" data-z="back" style="left:0;top:0"><div class="sv-float" style="--fy:-10px"><div class="sv-card"><div class="who">${tileImg('echo', false)}<div><p class="sv-title">Echo</p><p class="sv-meta is-echo">Spotted</p></div></div><i class="sv-sk sv-sk--1" style="--l:90%"></i><i class="sv-sk" style="--l:64%"></i></div></div></div>
      <div class="sv-z" style="left:180px;top:150px"><div class="sv-float" style="--fy:-12px;--ph:.3"><div class="sv-card"><div class="who">${tileImg('atlas', false)}<div><p class="sv-title">Atlas</p><p class="sv-meta is-atlas">Drafted</p></div></div><i class="sv-sk sv-sk--1" style="--l:84%"></i><i class="sv-sk" style="--l:92%"></i><i class="sv-sk" style="--l:50%"></i></div></div></div>
      <div class="sv-z" data-z="front" style="left:300px;top:320px;--z:120px"><div class="sv-float" style="--fy:-14px;--ph:.6"><div class="sv-card"><div class="who"><span class="sv-pill sv-pill--you">You</span><p class="sv-title">Needs you</p></div><span class="sv-pill sv-pill--ok sv-step" style="--on:.26">Approved</span></div></div></div>
    </div>`,
  safe: `<div class="sv-top">${wordmark()}</div>
    <h1 class="sv-h">Spotted by Echo → drafted by Atlas → approved by Sam.</h1>
    <p class="sv-lead">One trend, three hands, one card. From the Fernway demo workspace.</p>
    ${legal}`,
}) })

/* (f) Profile surface · LinkedIn company cover · 1128 × 191 · navy, team aurora across the live area (x 300 → 1104) */
P.push({ id: 'linkedin-cover', w: 1128, h: 191, mp4: false, html: doc({
  title: 'LinkedIn company cover', cls: 'ap-navy', format: 'cover', poster: .6,
  css: `
  .sv-safe { left: 300px; flex-direction: row; align-items: center; justify-content: space-between; gap: 32px; }
  .txt { display: grid; gap: 8px; }
  .sv-h { font-size: 30px; letter-spacing: -0.02em; line-height: 1.1; }
  .sv-legal { max-width: 340px; }
  .team { left: 700px; top: 66px; width: 420px; --rx: 10deg; --ry: -18deg; }
  .team .sv-team { --size: 44px; --gap: 22px; }
  .team .sv-mark__glow { filter: blur(10px); }`,
  ground: `
    <div class="sv-aurora" style="--x:82%;--y:62%;--s:760px;--r:-6deg;--b:30px">${ORDER.map((a, i) => `<i class="is-${a}" style="--ph:${i / 6}"></i>`).join('')}</div>
    <i class="sv-glow sv-glow--steel" style="--x:30%;--y:0%;--s:500px;--a:.4"></i>
    <div class="sv-vignette"></div>`,
  stage: `
    <div class="sv-plane team"><div class="sv-z"><div class="sv-team">${ORDER.map(a => `<div class="is-${a}"><i class="sv-mark__glow"></i>${mark(a, { dark: true })}</div>`).join('')}</div></div></div>`,
  safe: `<div class="txt">${wordmark()}<p class="sv-h">A team that reports to you.</p>${legal}</div>`,
}) })

/* ---------- Write and render ---------- */
await mkdir(DIR, { recursive: true })
for (const p of P) await writeFile(resolve(DIR, `${p.id}.html`), p.html)
console.log(`${P.length} reference posts → campaign/social/kit/reference/`)

const only = process.argv.slice(2).filter(a => !a.startsWith('--'))
const pick = P.filter(p => !only.length || only.includes(p.id))
let bad = 0
try {
  if (process.argv.includes('--png')) for (const p of pick) {
    await renderPng({ html: resolve(DIR, `${p.id}.html`), out: resolve(PNG, `${p.id}.png`), width: p.w, height: p.h })
    bad += await audit({ html: resolve(DIR, `${p.id}.html`), width: p.w, height: p.h })
  }
  if (process.argv.includes('--mp4')) for (const p of pick.filter(p => p.mp4))
    bad += await recordLoop({ html: resolve(DIR, `${p.id}.html`), out: resolve(PNG, `${p.id}.mp4`), width: p.w, height: p.h })
} finally { await close() }
if (bad) process.exitCode = 1
