import React from 'react';
import {Img, staticFile} from 'remotion';
import {AC_LOGO_AVAILABLE, AC_LOGO_ALPHA_BOUNDS, AC_LOGO_PUBLIC_PATH, AC_LOGO_SIZE} from '../theme';

const bounds = AC_LOGO_ALPHA_BOUNDS;
const contentW = bounds.x2 - bounds.x1;
const contentH = bounds.y2 - bounds.y1;

// Assinatura AC — exclusivamente no encerramento (C5), discreta.
// PENDÊNCIA CONFIRMADA: arquivo oficial ausente neste clone. Por instrução do
// briefing, NÃO simulamos a assinatura: marcamos a lacuna no preview.
export const AcSignature: React.FC<{width: number; opacity?: number}> = ({width, opacity = 1}) => {
  if (!AC_LOGO_AVAILABLE) {
    const height = width * 0.42;
    return (
      <div
        style={{
          width,
          height,
          opacity,
          border: '2px dashed #9A9A9A',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(0,0,0,0.12)',
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, Arial, sans-serif',
            fontSize: 18,
            fontWeight: 700,
            color: '#D8D8D8',
            textAlign: 'center',
            lineHeight: 1.2,
          }}
        >
          AC — assinatura
          <br />
          pendente (asset ausente)
        </span>
      </div>
    );
  }

  const scale = width / contentW;
  const height = contentH * scale;
  return (
    <div style={{width, height, overflow: 'hidden', position: 'relative', opacity}}>
      <Img
        src={staticFile(AC_LOGO_PUBLIC_PATH)}
        style={{
          position: 'absolute',
          left: -bounds.x1 * scale,
          top: -bounds.y1 * scale,
          width: AC_LOGO_SIZE.width * scale,
          height: AC_LOGO_SIZE.height * scale,
        }}
      />
    </div>
  );
};
