import React from 'react';
import {spring, useVideoConfig} from 'remotion';
import {theme, fonts, COPY} from '../theme';
import {C3} from '../timing';

const Line: React.FC<{
  frame: number;
  startFrame: number;
  text: string;
  bandColor: string;
  textColor: string;
  top: number;
}> = ({frame, startFrame, text, bandColor, textColor, top}) => {
  const {fps} = useVideoConfig();
  const progress = spring({
    fps,
    frame: frame - startFrame,
    config: {damping: 13, mass: 0.6, stiffness: 140}, // leve overshoot (~3%) e settle rápido
  });
  const clamped = Math.max(0, Math.min(1.03, progress));
  const translateX = (1 - clamped) * -260;
  const opacity = frame < startFrame ? 0 : Math.min(1, clamped);

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 90,
        right: 90,
        opacity,
        transform: `translateX(${translateX}px)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 18,
          height: 64,
          background: bandColor,
        }}
      />
      <div
        style={{
          position: 'relative',
          fontFamily: fonts.slogan,
          fontWeight: 800,
          fontStyle: 'italic',
          fontSize: 104,
          letterSpacing: 2,
          color: textColor,
          lineHeight: 1,
          padding: '6px 24px',
        }}
      >
        {text}
      </div>
    </div>
  );
};

// C3 — Slogan tipográfico (duas linhas literais, COPY.md). Logo já estabelecida
// ao fundo (sem alteração do arquivo), composição centrada.
export const SloganLines: React.FC<{frame: number}> = ({frame}) => (
  <>
    <Line
      frame={frame}
      startFrame={C3.line1In.start}
      text={COPY.sloganLine1}
      bandColor={theme.yellow}
      textColor={theme.darkOutline}
      top={760}
    />
    <Line
      frame={frame}
      startFrame={C3.line2In.start}
      text={COPY.sloganLine2}
      bandColor={theme.white}
      textColor={theme.iconRed}
      top={920}
    />
  </>
);
