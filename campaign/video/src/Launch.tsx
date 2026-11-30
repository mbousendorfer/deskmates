import React, { useEffect, useState } from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, continueRender, delayRender, interpolate, Sequence, staticFile, useVideoConfig } from 'remotion';
import '../../../shared/tokens.css';
import { AgentShot, ChartShot, EndCard, NumberShot, Opening } from './scenes';

/** Holds the render until Averta (from the ADS CDN, via tokens.css) is ready, so no frame uses a fallback face. */
const useAverta = () => {
  const [handle] = useState(() => delayRender('Loading Averta'));
  useEffect(() => {
    Promise.all([400, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px Averta`)))
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
};

/** upbeat.m4a at 120 bpm: a beat every 15 frames, so every cut below lands on one. Fade in 1 s, out 2 s. */
const Music: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <Audio
      src={staticFile('upbeat.m4a')}
      volume={(f) => 0.85 * interpolate(f, [0, fps, durationInFrames - 2 * fps, durationInFrames - 1], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
    />
  );
};

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useAverta();
  return (
    <AbsoluteFill style={{ fontFamily: 'var(--ap-font)', background: 'var(--ap-white)', WebkitFontSmoothing: 'antialiased' }}>
      <style>{'.seek > svg { display: block; width: 100%; height: auto; }'}</style>
      {children}
      <Music />
    </AbsoluteFill>
  );
};

/** 40 s, 16:9. Script: copy/campaign.md §8. */
export const Launch16x9: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <Frame>
      <Sequence name="1 Tuesday 08:12" from={0} durationInFrames={3 * fps}><Opening /></Sequence>
      <Sequence name="2 Iris" from={3 * fps} durationInFrames={4 * fps}><AgentShot shot="iris" /></Sequence>
      <Sequence name="3 Nova" from={7 * fps} durationInFrames={4 * fps}><AgentShot shot="nova" /></Sequence>
      <Sequence name="4 Echo" from={11 * fps} durationInFrames={4 * fps}><AgentShot shot="echo" /></Sequence>
      <Sequence name="5 Atlas" from={15 * fps} durationInFrames={4 * fps}><AgentShot shot="atlas" /></Sequence>
      <Sequence name="6 Sage" from={19 * fps} durationInFrames={4 * fps}><AgentShot shot="sage" /></Sequence>
      <Sequence name="7 Juno" from={23 * fps} durationInFrames={4 * fps}><AgentShot shot="juno" /></Sequence>
      <Sequence name="8a 46 of 50" from={27 * fps} durationInFrames={2.5 * fps}><NumberShot /></Sequence>
      <Sequence name="8b Nova asks" from={29.5 * fps} durationInFrames={3.5 * fps}><AgentShot shot="ask" /></Sequence>
      <Sequence name="9 The chart" from={33 * fps} durationInFrames={4 * fps}><ChartShot /></Sequence>
      <Sequence name="10 End card" from={37 * fps} durationInFrames={3 * fps}><EndCard /></Sequence>
    </Frame>
  );
};

/** 20 s, 9:16 cut-down, re-laid out (text kept out of the top 250 px and bottom 340 px). */
export const Launch9x16: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <Frame>
      <Sequence name="1 Tuesday 08:12" from={0} durationInFrames={2 * fps}><Opening v /></Sequence>
      <Sequence name="3 Nova" from={2 * fps} durationInFrames={4 * fps}><AgentShot shot="nova" v joined={[]} /></Sequence>
      <Sequence name="5 Atlas" from={6 * fps} durationInFrames={4 * fps}><AgentShot shot="atlas" v joined={['nova']} /></Sequence>
      {/* no number frame in the cut-down: the scheme carries 46 of 50, so Nova's whole question goes in the caption */}
      <Sequence name="8 Nova asks" from={10 * fps} durationInFrames={4 * fps}>
        <AgentShot shot="ask" v joined={['nova', 'atlas']} caption="“You approved 46 of my last 50 complaint replies. Can I take those on my own?”" />
      </Sequence>
      <Sequence name="9 The chart" from={14 * fps} durationInFrames={3 * fps}><ChartShot v /></Sequence>
      <Sequence name="10 End card" from={17 * fps} durationInFrames={3 * fps}><EndCard v /></Sequence>
    </Frame>
  );
};
