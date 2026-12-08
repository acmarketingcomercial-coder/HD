import React from 'react';
import {INK} from '../palette';
import {Brow, Eye, Mouth, MouthShape} from './primitives';

export interface HeadPose {
  yaw: number; // -1 (de costas para trás) .. 1 (virado p/ frente +x); 0 = frontal
  rot: number; // inclinação (graus)
  lookX: number; lookY: number; // -1..1
  blink: number; lid: number; lidTilt: number; // lid: pálpebra caída 0..1
  browL: number; browR: number; // elevação px (+ sobe)
  browAng: number; // graus: + = bravo (cantos internos descem)
  mouth: MouthShape;
}
export interface HeadCfg {
  id: string; rx: number; ry: number; cy: number; skin: string; skinSh: string;
  eyeY: number; eyeRx: number; eyeRy: number; eyePhi: number; browY: number;
  noseY: number; noseR: number; mouthY: number; R: number; pupil: number;
  earY: number; earR: number; browColor: string; browThick: number; browW: number;
}
const rad = (d: number) => (d * Math.PI) / 180;

/** Cabeça com projeção cilíndrica simples: feições em ângulo phi, rotação yaw. */
export const Head: React.FC<{cfg: HeadCfg; pose: HeadPose; hairBack?: React.ReactNode; hairFront?: React.ReactNode; faceExtras?: (p: {px: (phi: number) => number; vis: (phi: number) => number; th: number}) => React.ReactNode; noseColor?: string}> = ({
  cfg, pose, hairBack, hairFront, faceExtras, noseColor,
}) => {
  const th = pose.yaw * 36; // graus
  const px = (phi: number) => cfg.R * Math.sin(rad(phi + th));
  const vis = (phi: number) => Math.cos(rad(phi + th));
  const {rx, ry, cy} = cfg;
  const chin = pose.yaw * rx * 0.2;
  const skull = `M ${-rx} ${cy - ry * 0.1} C ${-rx} ${cy - ry * 1.18} ${rx} ${cy - ry * 1.18} ${rx} ${cy - ry * 0.1} C ${rx} ${cy + ry * 0.5} ${rx * 0.5 + chin} ${cy + ry} ${chin} ${cy + ry} C ${-rx * 0.55 + chin} ${cy + ry} ${-rx} ${cy + ry * 0.5} ${-rx} ${cy - ry * 0.1} Z`;
  const eyes = [-1, 1].map((sgn) => {
    const phi = sgn * cfg.eyePhi;
    const v = vis(phi);
    return {sgn, x: px(phi), v};
  });
  const noseX = px(0) * 1.18 + pose.yaw * 8;
  const mouthX = px(0) * 1.02;
  const mouthSx = Math.max(0.4, vis(0));
  const dark = cfg.skinSh;
  return (
    <g transform={`rotate(${pose.rot} 0 0)`}>
      {hairBack}
      {/* orelhas (aparecem do lado conforme yaw) */}
      {[-1, 1].map((sgn) => {
        const phi = sgn * 92;
        const v = vis(phi);
        if (v < 0.08) return null;
        const x = px(phi) + sgn * 8;
        return (
          <g key={sgn}>
            <ellipse cx={x} cy={cfg.earY} rx={cfg.earR * (0.45 + 0.55 * v)} ry={cfg.earR * 1.35} fill={cfg.skin} stroke={INK} strokeWidth={6} />
            <path d={`M ${x - 3 * sgn} ${cfg.earY - 8} q ${6 * sgn} 8 0 18`} stroke={dark} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <path d={skull} fill={cfg.skin} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {/* sombra em bloco lateral */}
      <clipPath id={cfg.id + 'sk'}><path d={skull} /></clipPath>
      <g clipPath={`url(#${cfg.id}sk)`}>
        <path d={`M ${-rx - 4} ${cy + ry * 0.2} C ${-rx * 0.4} ${cy + ry * 0.9}, ${rx * 0.2} ${cy + ry * 1.0}, ${rx * 0.8} ${cy + ry * 0.7} L ${rx} ${cy + ry + 6} L ${-rx - 6} ${cy + ry + 6} Z`} fill={dark} opacity={0.35} />
      </g>
      {/* olhos */}
      {eyes.map((e) => (
        <Eye key={e.sgn} id={cfg.id + 'e' + e.sgn} cx={e.x} cy={cfg.eyeY} rx={cfg.eyeRx * (0.55 + 0.45 * Math.max(0.2, e.v))} ry={cfg.eyeRy}
          lookX={pose.lookX} lookY={pose.lookY} blink={pose.blink} lid={pose.lid} tilt={e.sgn * pose.lidTilt} skin={cfg.skin} pupil={cfg.pupil} />
      ))}
      {/* sobrancelhas: ângulo positivo = bravo (interno desce) */}
      {eyes.map((e) => (
        <Brow key={e.sgn} cx={e.x} cy={cfg.browY - (e.sgn < 0 ? pose.browL : pose.browR)} w={cfg.browW * (0.6 + 0.4 * Math.max(0.2, e.v))}
          deg={e.sgn * pose.browAng * -1} thick={cfg.browThick} color={cfg.browColor} />
      ))}
      {/* nariz */}
      <g>
        <path d={`M ${noseX - 14} ${cfg.noseY - 30} Q ${noseX + 10 + pose.yaw * 12} ${cfg.noseY - 4} ${noseX + 6 + pose.yaw * 6} ${cfg.noseY + 4}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.0} />
        <ellipse cx={noseX} cy={cfg.noseY} rx={cfg.noseR * (0.8 + 0.2 * vis(0))} ry={cfg.noseR * 0.88} fill={noseColor ?? cfg.skin} stroke={INK} strokeWidth={6} />
        <path d={`M ${noseX - cfg.noseR * 0.2} ${cfg.noseY + cfg.noseR * 0.35} q 6 6 14 0`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
      {faceExtras?.({px, vis, th})}
      <Mouth id={cfg.id + 'm'} cx={mouthX} cy={cfg.mouthY} m={pose.mouth} sx={mouthSx} />
      {hairFront}
    </g>
  );
};
