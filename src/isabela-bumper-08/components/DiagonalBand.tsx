import React from 'react';

// Faixa diagonal — dispositivo de continuidade visual (PRODUCAO.md §3/§5).
// sweep: 0 = fora de tela (esquerda), 1 = posição final sobre o quadro.
export const DiagonalBand: React.FC<{
  sweep: number;
  color: string;
  angleDeg?: number;
  bandHeight?: number;
  opacity?: number;
}> = ({sweep, color, angleDeg = 20, bandHeight = 520, opacity = 1}) => {
  const travel = 2400; // de bem fora da tela (esquerda) até cobrir a diagonal
  const translateX = -travel + sweep * travel;
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          left: -600,
          top: 960 - bandHeight / 2,
          width: 2600,
          height: bandHeight,
          background: color,
          transform: `translateX(${translateX}px) rotate(${angleDeg}deg)`,
          opacity,
        }}
      />
    </div>
  );
};
