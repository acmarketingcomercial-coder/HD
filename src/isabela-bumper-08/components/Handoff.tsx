import React from 'react';
import {interpolate} from 'remotion';
import {theme, NEXT_CLIENT_COLOR_PLACEHOLDER} from '../theme';
import {C5} from '../timing';
import {DiagonalWipe} from './DiagonalWipe';
import {AcSignature} from './AcSignature';

// C5 — Handoff (f210-239). Uma única faixa diagonal funciona como borda em
// movimento: abre espaço (f210-216), depois varre a tela (f217-233) revelando
// nextClientColor atrás de si; a cor parametrizada preenche o quadro no final.
// Implementação: dois wipes sobrepostos (nextClientColor atrás, amarelo um
// pouco à frente) — a faixa visível é a fatia entre as duas bordas.
const BAND_WIDTH_FRACTION = 0.05;

export const Handoff: React.FC<{frame: number; nextClientColor?: string}> = ({
  frame,
  nextClientColor = NEXT_CLIENT_COLOR_PLACEHOLDER,
}) => {
  const edge = interpolate(
    frame,
    [C5.stripeEntersDiagonal.start, C5.stripeEntersDiagonal.end, C5.stripeSweepReveal.end],
    [-0.08, 0.1, 1.05],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const bandEdge = Math.min(1.05, edge + BAND_WIDTH_FRACTION);

  const acOpacity = interpolate(
    frame,
    [
      C5.stripeEntersDiagonal.start,
      C5.stripeEntersDiagonal.start + 6,
      C5.stripeEntersDiagonal.start + 18,
      C5.stripeEntersDiagonal.start + 23,
    ],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  const fillSolid = frame >= C5.nextColorFill.start;

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', right: 110, bottom: 340, opacity: acOpacity}}>
        <AcSignature width={220} />
      </div>
      {!fillSolid && <DiagonalWipe progress={bandEdge} color={theme.yellow} angleDeg={20} />}
      {!fillSolid && <DiagonalWipe progress={edge} color={nextClientColor} angleDeg={20} />}
      {fillSolid && <div style={{position: 'absolute', inset: 0, background: nextClientColor}} />}
    </div>
  );
};
