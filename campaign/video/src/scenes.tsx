import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { AgentId, DEPT, Mark, NAME, Scheme, TEAM, Tile } from './brand';
import { SCHEMES } from './brand.generated';
import { Caption, DemoNote, Ground, LowerThird, Rise, Wordmark, YouPill, clamp, ease, headline, support, useBeat } from './ui';

/* Script and shot list: copy/campaign.md §8. Frame types: brandbook/marketing.html#film. */

/** --ap-spring: pops (a mark, a tile). */
const spring = Easing.bezier(0.34, 1.56, 0.64, 1);
/** Order the agents report in during the film (not the department order the chart uses). */
const ORDER: AgentId[] = ['iris', 'nova', 'echo', 'atlas', 'sage', 'juno'];

/* ---------- The chart that forms across the film: You on top, six slots in department order ---------- */

type Geo = { cx: number; top: number; pill: number; tile: number; step: number; gap: number };
const GEO_H: Geo = { cx: 456, top: 330, pill: 56, tile: 80, step: 116, gap: 36 };
const GEO_V: Geo = { cx: 540, top: 270, pill: 52, tile: 72, step: 104, gap: 30 };

const MiniChart: React.FC<{ g: Geo; joined: AgentId[]; joining?: AgentId; at: number }> = ({ g, joined, joining, at }) => {
  const frame = useCurrentFrame();
  const barY = g.top + g.pill + g.gap;
  const tileTop = barY + g.gap;
  const xs = TEAM.map((_, i) => g.cx + (i - 2.5) * g.step);
  const pop = interpolate(frame, [at, at + 12], [0, 1], { ...clamp, easing: spring });
  const draw = interpolate(frame, [at + 8, at + 20], [0, 1], { ...clamp, easing: ease });
  const on = (id: AgentId) => joined.includes(id) || joining === id;
  return (
    <>
      <svg width={1920} height={1920} fill="none" strokeLinecap="round" style={{ position: 'absolute', left: 0, top: 0 }}>
        <g stroke="var(--ap-line)" strokeWidth={2}>
          <line x1={g.cx} y1={g.top + g.pill} x2={g.cx} y2={barY} />
          <line x1={xs[0]} y1={barY} x2={xs[5]} y2={barY} />
        </g>
        {xs.map((x, i) => {
          const id = TEAM[i];
          if (!on(id)) return <line key={id} x1={x} y1={barY} x2={x} y2={tileTop} stroke="var(--ap-line)" strokeWidth={2} />;
          // the agent's connector draws from its tile up to the chart
          const d = joining === id ? draw : 1;
          return <line key={id} x1={x} y1={tileTop} x2={x} y2={tileTop - g.gap * d} stroke={`var(--agent-${id})`} strokeWidth={4} />;
        })}
      </svg>
      {xs.map((x, i) => {
        const id = TEAM[i];
        const box = { position: 'absolute', left: x - g.tile / 2, top: tileTop, width: g.tile, height: g.tile } as const;
        if (!on(id)) return <div key={id} style={{ ...box, borderRadius: '25%', border: '2px dashed var(--ap-line)', boxSizing: 'border-box' }} />;
        const s = joining === id ? pop : 1;
        return <Tile key={id} id={id} size={g.tile} at={joining === id ? at : -999} style={{ ...box, scale: `${0.6 + 0.4 * s}`, opacity: Math.min(1, s * 2) }} />;
      })}
      <YouPill h={g.pill} style={{ left: g.cx, top: g.top }} />
    </>
  );
};

/* ---------- 1 · Tuesday, 08:12 (title frame, navy) ---------- */

export const Opening: React.FC<{ v?: boolean }> = ({ v }) => {
  const frame = useCurrentFrame();
  const pill = useBeat(0);
  const rollAt = v ? 24 : 36;
  const roll = interpolate(frame, [rollAt, rollAt + 10], [0, 1], { ...clamp, easing: ease });
  return (
    <Ground g="navy">
      <YouPill h={72} style={{ left: v ? 540 : 960, top: v ? 690 : 290, opacity: pill, scale: `${0.96 + 0.04 * pill}` }} />
      <Rise at={6} style={{ position: 'absolute', left: 0, right: 0, top: v ? 830 : 430, textAlign: 'center' }}>
        <h1 style={headline}>
          Tuesday, 08:1
          <span style={{ display: 'inline-block', height: '1.04em', overflow: 'hidden', verticalAlign: 'top' }}>
            <span style={{ display: 'block', translate: `0 ${-roll * 1.04}em`, fontVariantNumeric: 'tabular-nums' }}>
              <span style={{ display: 'block' }}>1</span>
              <span style={{ display: 'block' }}>2</span>
            </span>
          </span>
          .
        </h1>
      </Rise>
      <Rise at={14} style={{ position: 'absolute', left: 0, right: 0, top: v ? 960 : 560, textAlign: 'center' }}>
        <p style={{ ...support, color: 'var(--ap-ink-2)' }}>Six agents worked overnight.</p>
      </Rise>
    </Ground>
  );
};

/* ---------- 2 to 7, and 8b · lower-third frames: a scheme on its stage, the agent's lower third, a caption ---------- */

type ShotDef = { id: AgentId; scheme: keyof typeof SCHEMES; caption: string; joins: boolean };
export const SHOTS = {
  iris: { id: 'iris', scheme: 'brief', caption: 'Iris wrote the brief at 07:00.', joins: true },
  nova: { id: 'nova', scheme: 'desk-batch', caption: 'Nova handled the night. 4 need you.', joins: true },
  echo: { id: 'echo', scheme: 'handoff', caption: 'Echo caught Peakline’s price cut overnight.', joins: true },
  atlas: { id: 'atlas', scheme: 'plan', caption: 'Atlas planned next week. One approval.', joins: true },
  sage: { id: 'sage', scheme: 'campaign', caption: 'Sage is tracking Trail Week against its goal.', joins: true },
  juno: { id: 'juno', scheme: 'clip', caption: 'Juno cut the live into clips. Each with a reason.', joins: true },
  ask: { id: 'nova', scheme: 'promotion', caption: '“Can I take those on my own?”', joins: false },
} satisfies Record<string, ShotDef>;

/** Where things sit. 16:9: title-safe 96 / 54. 9:16: sides 72, story zones top 250 and bottom 340. */
const STAGE = {
  h: { left: 864, top: 78, w: 960, pad: 36, r: 40, note: { right: 96, top: 830 }, third: { left: 96, top: 800 } },
  v: { left: 72, top: 488, w: 936, pad: 28, r: 36, note: { right: 72, top: 1214 }, third: { left: 72, top: 1290 } },
};

export const AgentShot: React.FC<{ shot: keyof typeof SHOTS; v?: boolean; joined?: AgentId[]; caption?: string }> = ({ shot, v, joined, caption }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const def: ShotDef = SHOTS[shot];
  const S = v ? STAGE.v : STAGE.h;
  const before = joined ?? (def.joins ? ORDER.slice(0, ORDER.indexOf(def.id)) : TEAM);
  const stage = useBeat(0);
  return (
    <Ground g="canvas">
      <MiniChart g={v ? GEO_V : GEO_H} joined={before} joining={def.joins ? def.id : undefined} at={6} />
      <div
        style={{
          position: 'absolute', left: S.left, top: S.top, width: S.w, padding: S.pad, boxSizing: 'border-box', borderRadius: S.r,
          background: 'var(--ap-white)', opacity: stage, translate: `0 ${(1 - stage) * 16}px`,
        }}
      >
        {/* the scheme plays its beats once and comes to rest at least 0.7 s before the cut */}
        <Scheme name={def.scheme} at={4} fitMs={((durationInFrames - 4) / fps) * 1000 - 700} width={S.w - 2 * S.pad} />
      </div>
      <DemoNote style={S.note} />
      <LowerThird id={def.id} at={6} style={S.third} />
      <Caption at={12} v={v}>{caption ?? def.caption}</Caption>
    </Ground>
  );
};

/* ---------- 8a · number frame (navy): one Fernway demo number with its name ---------- */

export const NumberShot: React.FC<{ v?: boolean }> = ({ v }) => (
  <Ground g="navy">
    <div style={{ position: 'absolute', left: v ? 72 : 96, right: v ? 72 : 96, top: v ? 250 : 54, bottom: v ? 340 : 54, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Rise at={0} px={32}>
        <p style={{ margin: 0, fontSize: v ? 340 : 360, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.95, fontVariantNumeric: 'tabular-nums' }}>46</p>
      </Rise>
      <Rise at={6}>
        <p style={{ margin: '24px 0 0', fontSize: v ? 48 : 52, fontWeight: 600, lineHeight: 1.25, maxWidth: 1200, textWrap: 'balance' }}>
          of Nova’s last 50 complaint replies were approved unchanged.
        </p>
      </Rise>
      <Rise
        at={12}
        style={
          v
            ? { marginTop: 64, display: 'flex', flexDirection: 'column', gap: 16 }
            : { position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }
        }
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 16, fontSize: 32, lineHeight: 1 }}>
          <Mark id="nova" size={48} at={12} dark />
          <b style={{ fontWeight: 700 }}>Nova</b>
          <span style={{ fontWeight: 600, color: 'var(--agent-nova-ink)' }}>Community</span>
        </span>
        <span style={{ fontSize: 26, color: 'var(--ap-ink-2)' }}>Fernway demo workspace</span>
      </Rise>
    </div>
  </Ground>
);

/* ---------- 9 · the whole chart (navy) ---------- */

export const ChartShot: React.FC<{ v?: boolean }> = ({ v }) => {
  const frame = useCurrentFrame();
  const draw = (at: number) => interpolate(frame, [at, at + 10], [0, 1], { ...clamp, easing: ease });
  const pill = v ? { cx: 540, top: 420, h: 64 } : { cx: 960, top: 130, h: 72 };
  const pillBottom = pill.top + pill.h;
  const T = v ? 120 : 104;
  const pos = TEAM.map((_, i) => (v ? { x: [240, 540, 840][i % 3], y: i < 3 ? 640 : 950 } : { x: 960 + (i - 2.5) * 230, y: 322 }));
  const bars = v ? [580, 900] : [262];
  const stagger = 3;
  return (
    <Ground g="navy">
      <svg width={1920} height={1920} fill="none" strokeLinecap="round" style={{ position: 'absolute', left: 0, top: 0 }}>
        <g stroke="var(--ap-line)" strokeWidth={2}>
          {bars.map((y, j) => {
            const d = draw(14 + j * 4);
            const x0 = pos[0].x;
            const x1 = v ? pos[2].x : pos[5].x;
            return <line key={y} x1={(x0 + x1) / 2 - ((x1 - x0) / 2) * d} y1={y} x2={(x0 + x1) / 2 + ((x1 - x0) / 2) * d} y2={y} />;
          })}
          {v && [390, 690].map((x) => <line key={x} x1={x} y1={bars[0]} x2={x} y2={bars[0] + (bars[1] - bars[0]) * draw(18)} />)}
          <line x1={pill.cx} y1={bars[0]} x2={pill.cx} y2={bars[0] - (bars[0] - pillBottom) * draw(22)} />
        </g>
        {/* each agent's connector draws up from its tile, in its colour */}
        {pos.map((p, i) => {
          const id = TEAM[i];
          const by = v ? bars[i < 3 ? 0 : 1] : bars[0];
          return <line key={id} x1={p.x} y1={p.y} x2={p.x} y2={p.y - (p.y - by) * draw(8 + i * stagger)} stroke={`var(--agent-${id})`} strokeWidth={4} />;
        })}
      </svg>
      <YouPill h={pill.h} style={{ left: pill.cx, top: pill.top, width: pill.h * 2.2, justifyContent: 'center', padding: 0 }} />
      {/* Claire beside You, never below and never in the team row */}
      <Rise
        at={26}
        px={0}
        style={{ position: 'absolute', left: pill.cx + pill.h * 1.1 + 12, top: pill.top + pill.h / 2, translate: '0 -50%', display: 'flex', alignItems: 'center', gap: v ? 12 : 16 }}
      >
        <svg width={v ? 32 : 48} height={4} style={{ overflow: 'visible' }}>
          <line x1={0} y1={2} x2={v ? 32 : 48} y2={2} stroke="var(--ap-line)" strokeWidth={2} strokeDasharray="2 8" strokeLinecap="round" />
        </svg>
        <Tile id="claire" size={v ? 64 : 72} at={26} dark />
        <span style={{ fontSize: 28, fontWeight: 600, color: 'var(--ap-ink-2)', whiteSpace: 'nowrap' }}>Claire · approves</span>
      </Rise>
      {pos.map((p, i) => {
        const id = TEAM[i];
        const at = 2 + i * stagger;
        const s = interpolate(frame, [at, at + 12], [0, 1], { ...clamp, easing: spring });
        return (
          <div key={id} style={{ position: 'absolute', left: p.x - 150, top: p.y, width: 300, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Tile id={id} size={T} at={at} dark style={{ scale: `${0.6 + 0.4 * s}`, opacity: Math.min(1, s * 2) }} />
            <Rise at={at + 4} px={12} style={{ textAlign: 'center', marginTop: 16, lineHeight: 1.2 }}>
              <div style={{ fontSize: v ? 34 : 32, fontWeight: 700 }}>{NAME(id)}</div>
              <div style={{ fontSize: v ? 28 : 26, fontWeight: 600, color: `var(--agent-${id}-ink)` }}>{DEPT[id]}</div>
            </Rise>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: v ? 72 : 96, right: v ? 72 : 96, top: v ? 1270 : 640, textAlign: 'center' }}>
        {!v && (
          <Rise at={34}>
            <h2 style={headline}>Agorapulse used to be your tool.</h2>
          </Rise>
        )}
        <Rise at={v ? 34 : 50}>
          <h2 style={headline}>Now it’s your team.</h2>
        </Rise>
      </div>
    </Ground>
  );
};

/* ---------- 10 · end card (white): the line, the v2 lockup centred, the URL, the legal line ---------- */

export const EndCard: React.FC<{ v?: boolean }> = ({ v }) => (
  <Ground g="white">
    <div style={{ position: 'absolute', left: v ? 72 : 96, right: v ? 72 : 96, top: v ? 250 : 54, bottom: v ? 340 : 54, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ display: 'flex', gap: 13 }}>
        {TEAM.map((id, i) => (
          <Tile key={id} id={id} size={64} at={2 + i * 2} />
        ))}
      </div>
      <Rise at={6} style={{ marginTop: 56 }}>
        <h1 style={headline}>They report to you.</h1>
      </Rise>
      <Rise at={14} style={{ marginTop: v ? 72 : 80 }}>
        {/* BRAND.md §10.5: the lockup spans 25% of the frame width */}
        <Wordmark size={v ? 44 : 78} />
      </Rise>
      {/* a film is not clickable: the address is how a viewer finds the site and its live demo */}
      <Rise at={18} style={{ marginTop: 32 }}>
        <p style={{ margin: 0, fontSize: v ? 32 : 36, fontWeight: 600 }}>mbousendorfer.github.io/deskmates</p>
      </Rise>
      <Rise at={22} px={0} style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
        <p style={{ margin: 0, fontSize: 22, lineHeight: 1.3, color: 'var(--ap-grey-80)' }}>
          Agorapulse v2 is a 2028 product concept.{v ? <br /> : ' '}Fernway is a fictional demo brand.
        </p>
      </Rise>
    </div>
  </Ground>
);
