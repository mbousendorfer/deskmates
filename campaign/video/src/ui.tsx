import React, { CSSProperties } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { AgentId, DEPT, Mark, NAME } from './brand';

/* Film frame rules: brand/BRAND.md §9 and §10.5, brandbook/marketing.html#film, templates/film-frame-*.html */

export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
/** --ap-ease: moves, fades, draws. */
export const ease = Easing.bezier(0.23, 1, 0.32, 1);

/** 0 → 1 over one beat (400ms) from frame `at`, on --ap-ease. */
export const useBeat = (at: number, beats = 1) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return interpolate(frame, [at, at + 0.4 * fps * beats], [0, 1], { ...clamp, easing: ease });
};

/** Type enters with a 400ms rise and fade (BRAND.md §9). */
export const Rise: React.FC<{ at: number; px?: number; style?: CSSProperties; children: React.ReactNode }> = ({ at, px = 24, style, children }) => {
  const p = useBeat(at);
  return <div style={{ opacity: p, translate: `0 ${(1 - p) * px}px`, ...style }}>{children}</div>;
};

/** Grounds: white, canvas or navy. */
export const Ground: React.FC<{ g: 'white' | 'canvas' | 'navy'; children: React.ReactNode }> = ({ g, children }) => (
  <AbsoluteFill
    className={g === 'navy' ? 'ap-navy' : undefined}
    style={{
      background: g === 'navy' ? 'var(--ap-night)' : g === 'canvas' ? 'var(--ap-canvas)' : 'var(--ap-white)',
      color: g === 'navy' ? 'var(--ap-ink)' : 'var(--ap-grey-100)',
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Display headline: 96/800, -0.03em, 1.04, balanced. */
export const headline: CSSProperties = { margin: 0, fontSize: 96, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.04, textWrap: 'balance' };
/** Support line: 40/400. */
export const support: CSSProperties = { margin: 0, fontSize: 40, fontWeight: 400, lineHeight: 1.3, letterSpacing: '-0.005em' };

/** Burnt-in caption: 44/600 grey-100 on a white 85% plate, in the bottom 20% (16:9) or above the story zone (9:16). */
export const Caption: React.FC<{ at: number; v?: boolean; children: React.ReactNode }> = ({ at, v, children }) => (
  <Rise
    at={at}
    px={16}
    style={{ position: 'absolute', left: v ? 72 : 96, right: v ? 72 : 96, ...(v ? { top: 1366 } : { bottom: 54 }), display: 'flex', justifyContent: 'center' }}
  >
    <p
      style={{
        margin: 0, maxWidth: v ? 936 : 1400, padding: '14px 28px', borderRadius: 14, background: 'rgba(255, 255, 255, 0.85)',
        fontSize: 44, fontWeight: 600, lineHeight: 1.25, textAlign: 'center', color: 'var(--ap-grey-100)', textWrap: 'balance',
      }}
    >
      {children}
    </p>
  </Rise>
);

/** Lower third: the mark at 48 playing its signature, name 36/700, department 36/600 in the agent's ink. */
export const LowerThird: React.FC<{ id: AgentId; at: number; dark?: boolean; style?: CSSProperties }> = ({ id, at, dark, style }) => (
  <Rise at={at} style={{ position: 'absolute', display: 'flex', alignItems: 'center', gap: 16, fontSize: 36, lineHeight: 1, ...style }}>
    <Mark id={id} size={48} at={at} dark={dark} />
    <b style={{ fontWeight: 700 }}>{NAME(id)}</b>
    <span style={{ fontWeight: 600, color: `var(--agent-${id}-ink)` }}>{DEPT[id]}</span>
  </Rise>
);

/** Says the shot's numbers come from the Fernway demo (BRAND.md §13). */
export const DemoNote: React.FC<{ style?: CSSProperties }> = ({ style }) => (
  <div style={{ position: 'absolute', fontSize: 26, fontWeight: 400, lineHeight: 1.3, color: 'var(--ap-ink-2)', ...style }}>Fernway demo workspace</div>
);

/** The "You" pill: the person who decides, drawn as the schemes draw it. */
export const YouPill: React.FC<{ h: number; style?: CSSProperties }> = ({ h, style }) => (
  <div
    style={{
      position: 'absolute', height: h, padding: `0 ${h * 0.5}px`, borderRadius: 999, display: 'flex', alignItems: 'center',
      background: 'var(--ap-surface-2, var(--ap-white))', border: '2px solid var(--ap-line)', boxSizing: 'border-box',
      fontSize: h * 0.46, fontWeight: 700, color: 'var(--ap-ink)', translate: '-50% 0', ...style,
    }}
  >
    You
  </div>
);

/** Live-text v2 lockup (BRAND.md §5): "agora" orange, "pulse" grey-100, then the v2 pill. */
export const Wordmark: React.FC<{ size: number; style?: CSSProperties }> = ({ size, style }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', fontSize: size, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1, whiteSpace: 'nowrap', ...style }}>
    <span style={{ color: 'var(--ap-orange)' }}>agora</span>
    <span style={{ color: 'var(--ap-grey-100)' }}>pulse</span>
    <span
      style={{
        marginLeft: '0.33em', padding: '0.1em 0.45em', borderRadius: 999, fontSize: '0.58em', fontWeight: 700, letterSpacing: 0,
        lineHeight: 1.2, background: 'var(--ap-grey-10)', color: 'var(--ap-grey-100)',
      }}
    >
      v2
    </span>
  </div>
);
