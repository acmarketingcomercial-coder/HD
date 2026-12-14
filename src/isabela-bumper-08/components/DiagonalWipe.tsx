import React from 'react';

// Wipe diagonal de tela cheia — usado no handoff C5 para revelar nextClientColor.
// progress: 0 = não cobre nada, 1 = cobre o quadro inteiro.
export const DiagonalWipe: React.FC<{progress: number; color: string; angleDeg?: number}> = ({
  progress,
  color,
  angleDeg = 20,
}) => {
  // Ponto de corte desloca da esquerda (fora) para a direita (fora), cobrindo tudo em progress=1.
  const edge = -40 + progress * 160; // em % da largura, ultrapassa os limites para cobrir cantos com a rotação
  const skew = Math.tan((angleDeg * Math.PI) / 180) * 100;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        clipPath: `polygon(0% 100%, 0% 0%, ${edge}% 0%, ${edge - skew}% 100%)`,
        background: color,
      }}
    />
  );
};
