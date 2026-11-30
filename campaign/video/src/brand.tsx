import React, { CSSProperties, useId, useLayoutEffect, useMemo, useRef } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { MARKS, SCHEMES } from './brand.generated';

export type AgentId = 'nova' | 'atlas' | 'iris' | 'echo' | 'sage' | 'juno';
/** Department order (BRAND.md §6.4): the team is always these six, in this order, never with Claire. */
export const TEAM: AgentId[] = ['nova', 'atlas', 'iris', 'echo', 'sage', 'juno'];
export const DEPT: Record<AgentId, string> = {
  nova: 'Community', atlas: 'Publishing', iris: 'Insights', echo: 'Listening', sage: 'Strategy', juno: 'Video',
};
export const NAME = (id: string) => id[0].toUpperCase() + id.slice(1);

/** "0.38s, 220ms" → [380, 220] */
const msList = (v: string) => v.split(',').map((x) => parseFloat(x) * (x.trim().endsWith('ms') ? 1 : 1000));

/**
 * Inlines a brand SVG (a motion mark or a scheme) and drives its own CSS keyframes from the Remotion frame.
 * The SVG gets `is-playing`; every animated element is paused and its delay shifted by `ms`, so each frame shows
 * exactly the state the CSS describes at that time, whatever order frames render in (no running clock involved).
 * Before 0 it shows the first frame, after its end the end state. `fitMs` speeds a long scheme up so it comes to
 * rest within that time (it never slows one down).
 */
export const Seek: React.FC<{ svg: string; ms: number; fitMs?: number; style?: CSSProperties }> = ({ svg, ms, fitMs, style }) => {
  const ref = useRef<HTMLDivElement>(null);
  const key = useId().replace(/[^a-zA-Z0-9]/g, '');
  const html = useMemo(() => {
    // ids are per file; suffix them so two copies in one frame never share a mask
    let s = svg;
    for (const [, id] of svg.matchAll(/\sid="([^"]+)"/g)) s = s.split(`"${id}"`).join(`"${id}-${key}"`).split(`#${id})`).join(`#${id}-${key})`);
    return s.replace('class="', 'class="is-playing ');
  }, [svg, key]);
  // the animated elements and their own delays, read once from the stylesheet inside the SVG
  const tracks = useRef<{ el: HTMLElement; delays: number[] }[] | null>(null);
  const end = useRef(0);
  useLayoutEffect(() => {
    if (!tracks.current) {
      tracks.current = [];
      for (const el of ref.current!.querySelectorAll<HTMLElement>('*')) {
        const cs = getComputedStyle(el);
        // (a <title> inside an SVG reports an empty name: skip it as well as 'none')
        if (!cs.animationName || cs.animationName === 'none') continue;
        const delays = msList(cs.animationDelay);
        const durs = msList(cs.animationDuration);
        delays.forEach((d, i) => (end.current = Math.max(end.current, d + durs[i % durs.length])));
        tracks.current.push({ el, delays });
      }
    }
    const t = Math.max(-1, ms * (fitMs ? Math.max(1, end.current / fitMs) : 1));
    for (const { el, delays } of tracks.current) {
      el.style.animationPlayState = 'paused';
      el.style.animationDelay = delays.map((d) => `${d - t}ms`).join(', ');
    }
  }, [ms, fitMs, html]);
  return <div ref={ref} className="seek" style={style} dangerouslySetInnerHTML={{ __html: html }} />;
};

/** Milliseconds since frame `at` of the current sequence. */
export const useMs = (at: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return ((frame - at) / fps) * 1000;
};

/** An agent mark (or Claire's glyph) that plays its motion signature once, from frame `at`. */
export const Mark: React.FC<{ id: AgentId | 'claire'; size: number; at?: number; dark?: boolean; style?: CSSProperties }> = ({ id, size, at = 0, dark, style }) => (
  <Seek svg={MARKS[id][dark ? 'dark' : 'light']} ms={useMs(at)} style={{ width: size, height: size, flex: 'none', ...style }} />
);

/** The mark on its wash tile: 40u square, 10u radius, mark 24u centred (BRAND.md §6.4). The wash flips inside .ap-navy. */
export const Tile: React.FC<{ id: AgentId | 'claire'; size: number; at?: number; dark?: boolean; style?: CSSProperties }> = ({ id, size, at, dark, style }) => (
  <div
    style={{
      width: size, height: size, borderRadius: '25%', display: 'grid', placeItems: 'center', flex: 'none',
      background: id === 'claire' ? (dark ? 'var(--ap-night-3)' : 'var(--ap-grey-10)') : `var(--agent-${id}-wash)`, ...style,
    }}
  >
    <Mark id={id} size={size * 0.6} at={at} dark={dark} />
  </div>
);

/** A scheme from shared/scenes, playing its beats from frame `at` and reaching rest within `fitMs`. */
export const Scheme: React.FC<{ name: keyof typeof SCHEMES; at: number; fitMs?: number; width: number }> = ({ name, at, fitMs, width }) => (
  <Seek svg={SCHEMES[name]} ms={useMs(at)} fitMs={fitMs} style={{ width }} />
);
