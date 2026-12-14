import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {theme, NEXT_CLIENT_COLOR_PLACEHOLDER} from '../isabela-bumper-08/theme';
import {C1, C2, C3, C4, C5} from '../isabela-bumper-08/timing';
import {CartScene} from '../isabela-bumper-08/three/CartScene';
import {DiagonalBand} from '../isabela-bumper-08/components/DiagonalBand';
import {LogoLockup} from '../isabela-bumper-08/components/LogoLockup';
import {SloganLines} from '../isabela-bumper-08/components/SloganLines';
import {FinalCard} from '../isabela-bumper-08/components/FinalCard';
import {Handoff} from '../isabela-bumper-08/components/Handoff';
import {IsabelaAudioTrack} from '../isabela-bumper-08/audio/IsabelaAudioTrack';

export type IsabelaBumper08Props = {
  nextClientColor?: string;
};

// ISABELA-BUMPER-08 — ver docs/isabela-bumper-08/PRODUCAO.md (fonte da verdade).
// Preview técnica em etapas de aprovação (Etapa A/B). Não é o master homologado.
export const IsabelaBumper08: React.FC<IsabelaBumper08Props> = ({
  nextClientColor = NEXT_CLIENT_COLOR_PLACEHOLDER,
}) => {
  const frame = useCurrentFrame();

  // C1: faixa diagonal entra (f0-5) e permanece como textura de continuidade
  // sutil de fundo durante a corrida (C1-C2), esmaecendo antes da revelação.
  const bandEntry = interpolate(frame, [C1.bgAndStripeIn.start, C1.bgAndStripeIn.end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bandFadeOut = interpolate(frame, [C2.brake.end, C2.logoReveal.end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const continuityBandOpacity = frame < C2.brake.end ? 0.9 : 0.9 * bandFadeOut;

  // Revelação do lockup central (f65-74): máscara + escala uniforme 0.96->1.
  const logoRevealProgress = interpolate(frame, [C2.logoReveal.start, C2.logoReveal.end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // A logo de fundo cobre C2 (revelação) + C3 (estabelecida, atrás do slogan).
  // Em C4 o próprio FinalCard assume o lockup (evita duplicar a logo).
  const showCart = frame <= C2.logoReveal.end;
  const showLogoBackground = frame >= C2.logoReveal.start && frame < C4.layoutTransition.start;
  const showSlogan = frame >= C3.line1In.start && frame < C4.layoutTransition.start;
  const showFinalCard = frame >= C4.layoutTransition.start && frame < C5.stripeEntersDiagonal.start;
  const showHandoff = frame >= C5.stripeEntersDiagonal.start;

  // Dá "respiro" ao slogan: a logo encolhe e sobe assim que C3 começa,
  // liberando a metade inferior do quadro para as duas linhas de texto.
  const logoShrink = interpolate(frame, [C3.line1In.start - 2, C3.line1In.start + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const logoBgWidth = interpolate(logoShrink, [0, 1], [760, 520]);
  const logoBgTranslateY = interpolate(logoShrink, [0, 1], [0, -430]);

  return (
    <AbsoluteFill style={{backgroundColor: theme.bgRed, overflow: 'hidden'}}>
      {!showHandoff && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(120% 90% at 30% 20%, ${theme.iconRed} 0%, ${theme.bgRed} 65%)`,
          }}
        />
      )}

      {!showHandoff && <DiagonalBand sweep={bandEntry} color={theme.yellow} opacity={continuityBandOpacity} />}

      {showCart && (
        <AbsoluteFill>
          <CartScene frame={frame} />
        </AbsoluteFill>
      )}

      {showLogoBackground && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{transform: `translateY(${logoBgTranslateY}px)`}}>
            <LogoLockup width={logoBgWidth} revealProgress={logoRevealProgress} opacity={1} />
          </div>
        </AbsoluteFill>
      )}

      {showSlogan && <SloganLines frame={frame} />}

      {showFinalCard && <FinalCard frame={frame} />}

      {showHandoff && <Handoff frame={frame} nextClientColor={nextClientColor} />}

      <IsabelaAudioTrack />
    </AbsoluteFill>
  );
};
