import React from 'react';
import {interpolate} from 'remotion';
import {theme, fonts, COPY} from '../theme';
import {C4} from '../timing';
import {LogoLockup} from './LogoLockup';

const InstagramGlyph: React.FC<{size: number}> = ({size}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.28,
      border: `${Math.max(2, size * 0.08)}px solid ${theme.white}`,
      position: 'relative',
      flexShrink: 0,
    }}
  >
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: size * 0.42,
        height: size * 0.42,
        transform: 'translate(-50%,-50%)',
        borderRadius: '50%',
        border: `${Math.max(2, size * 0.07)}px solid ${theme.white}`,
      }}
    />
    <div
      style={{
        position: 'absolute',
        right: size * 0.14,
        top: size * 0.14,
        width: size * 0.08,
        height: size * 0.08,
        borderRadius: '50%',
        background: theme.white,
      }}
    />
  </div>
);

// C4 — Cartão final (f135-209). Logo já traz o slogan em script embutido;
// a leitura cinética de C3 vira um underline reduzido sob a marca (sem
// duplicar o slogan por automatismo — avaliado no styleframe).
export const FinalCard: React.FC<{frame: number}> = ({frame}) => {
  const layoutT = interpolate(frame, [C4.layoutTransition.start, C4.layoutTransition.end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const handleReveal = interpolate(frame, [C4.handleIn.start, C4.handleIn.end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const logoScale = interpolate(layoutT, [0, 1], [1.12, 1]);
  const underlineWidth = interpolate(layoutT, [0, 1], [0, 420]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 56,
      }}
    >
      <div style={{transform: `scale(${logoScale})`, opacity: layoutT}}>
        <LogoLockup width={760} revealProgress={1} opacity={1} />
      </div>

      <div
        style={{
          width: underlineWidth,
          height: 10,
          background: `linear-gradient(90deg, ${theme.yellow} 0%, ${theme.white} 100%)`,
          opacity: layoutT,
        }}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          opacity: handleReveal,
          clipPath: `inset(0 ${100 - handleReveal * 100}% 0 0)`,
        }}
      >
        <InstagramGlyph size={48} />
        <span
          style={{
            fontFamily: fonts.handle,
            fontWeight: 600,
            fontSize: 42,
            color: theme.white,
            letterSpacing: 0.5,
          }}
        >
          {COPY.instagram}
        </span>
      </div>
    </div>
  );
};
