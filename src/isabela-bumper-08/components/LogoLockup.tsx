import React from 'react';
import {Img, staticFile} from 'remotion';
import {ISABELA_LOGO_ALPHA_BOUNDS, ISABELA_LOGO_PATH, ISABELA_LOGO_SIZE} from '../theme';

const bounds = ISABELA_LOGO_ALPHA_BOUNDS;
const contentW = bounds.x2 - bounds.x1;
const contentH = bounds.y2 - bounds.y1;

// Lockup não destrutivo: recorte visual baseado no conteúdo alfa real da logo
// oficial (não na tela quadrada 1080x1080 inteira), sem redesenhar/recolorir.
// revealProgress: 0..1 controla wipe (clip-path) + escala uniforme 0.96->1.
export const LogoLockup: React.FC<{
  width: number;
  revealProgress?: number;
  opacity?: number;
}> = ({width, revealProgress = 1, opacity = 1}) => {
  const scale = width / contentW;
  const height = contentH * scale;
  const clipPercent = Math.max(0, Math.min(1, revealProgress)) * 100;
  const uniformScale = 0.96 + 0.04 * Math.max(0, Math.min(1, revealProgress));

  return (
    <div
      style={{
        width,
        height,
        overflow: 'hidden',
        position: 'relative',
        opacity,
        transform: `scale(${uniformScale})`,
        clipPath: `inset(0 ${100 - clipPercent}% 0 0)`,
      }}
    >
      <Img
        src={staticFile(ISABELA_LOGO_PATH)}
        style={{
          position: 'absolute',
          left: -bounds.x1 * scale,
          top: -bounds.y1 * scale,
          width: ISABELA_LOGO_SIZE.width * scale,
          height: ISABELA_LOGO_SIZE.height * scale,
        }}
      />
    </div>
  );
};
