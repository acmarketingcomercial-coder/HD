import React from 'react';
import {INK} from '../palette';

export type Pt = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
/** Ponto a partir de origem, comprimento e ângulo (0° = para baixo, + = para frente/+x) */
export const fk = (o: Pt, len: number, deg: number): Pt => [o[0] + len * Math.sin(rad(deg)), o[1] + len * Math.cos(rad(deg))];

/** Tubo contornado (membro): contorno escuro + preenchimento */
export const Tube: React.FC<{pts: Pt[]; w: number; fill: string; ow?: number}> = ({pts, w, fill, ow = 6}) => {
  const d = 'M' + pts.map((p) => p.join(' ')).join(' L');
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={d} stroke={INK} strokeWidth={w + ow * 2} />
      <path d={d} stroke={fill} strokeWidth={w} />
    </g>
  );
};
const lerpPt = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export type HandKind = 'fist' | 'point' | 'open' | 'grip' | 'relax';
export const Hand: React.FC<{at: Pt; deg: number; kind: HandKind; skin: string; sh: string; s?: number}> = ({at, deg, kind, skin, sh, s = 1}) => {
  // desenho em coordenadas locais: +y = direção do antebraço
  const stroke = {stroke: INK, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${-deg}) scale(${s})`}>
      {kind === 'point' && (
        <>
          <rect x={-8} y={26} width={17} height={62} rx={8.5} fill={skin} {...stroke} />
          <rect x={-24} y={0} width={46} height={40} rx={16} fill={skin} {...stroke} />
          <path d="M -24 12 q -14 8 -6 22 q 8 6 14 -6" fill={skin} {...stroke} />
          <path d="M -6 30 h 24 M -6 20 h 24" stroke={sh} strokeWidth={3} fill="none" />
        </>
      )}
      {(kind === 'fist' || kind === 'grip') && (
        <>
          <rect x={-25} y={-2} width={50} height={46} rx={18} fill={skin} {...stroke} />
          <path d="M -12 12 v 26 M 2 12 v 26 M 15 12 v 26" stroke={sh} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          <path d="M -26 8 q -12 10 -2 26 q 10 4 14 -8" fill={skin} {...stroke} />
        </>
      )}
      {kind === 'open' && (
        <>
          <rect x={-24} y={-2} width={48} height={40} rx={14} fill={skin} {...stroke} />
          {[-17, -6, 5, 16].map((x, i) => (
            <rect key={i} x={x - 5} y={30} width={11} height={30 - (i === 0 || i === 3 ? 6 : 0)} rx={5.5} fill={skin} {...stroke} />
          ))}
          <path d="M -24 8 q -22 6 -20 26 q 6 8 16 -4" fill={skin} {...stroke} />
        </>
      )}
      {kind === 'relax' && (
        <>
          <rect x={-22} y={-2} width={44} height={44} rx={18} fill={skin} {...stroke} />
          <path d="M -8 24 q 8 8 16 0" stroke={sh} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </>
      )}
    </g>
  );
};

export interface ArmPose {a1: number; a2: number; hand: HandKind; hdeg?: number}
/** Braço FK: ombro -> cotovelo -> mão. Mangas cobrem parte do braço superior. */
export const Arm: React.FC<{sh: Pt; L1: number; L2: number; pose: ArmPose; w: number; skin: string; skinSh: string; sleeve?: string; sleeveW?: number; sleeveLen?: number; handS?: number}> = ({
  sh, L1, L2, pose, w, skin, skinSh, sleeve, sleeveW = 0, sleeveLen = 0.55, handS = 1,
}) => {
  const el = fk(sh, L1, pose.a1);
  const wr = fk(el, L2, pose.a1 + pose.a2);
  const handDeg = pose.a1 + pose.a2 + (pose.hdeg ?? 0);
  return (
    <g>
      <Tube pts={[el, wr]} w={w} fill={skin} />
      <Tube pts={[sh, el]} w={w + (sleeve ? 0 : 0)} fill={sleeve ? skin : skin} />
      {sleeve && <Tube pts={[sh, lerpPt(sh, el, sleeveLen)]} w={sleeveW} fill={sleeve} />}
      <circle cx={el[0]} cy={el[1]} r={w / 2 - 1} fill={skin} />
      <Hand at={wr} deg={handDeg} kind={pose.hand} skin={skin} sh={skinSh} s={handS} />
    </g>
  );
};

export interface MouthShape {w: number; h: number; s: number} // largura (px), abertura (px), sorriso (-1..1)
export const Mouth: React.FC<{cx: number; cy: number; m: MouthShape; sx?: number; id: string; lip?: string}> = ({cx, cy, m, sx = 1, id, lip = '#7a2a2c'}) => {
  const w = m.w * sx;
  const cornerY = cy - m.s * 12;
  const L: Pt = [cx - w, cornerY], R: Pt = [cx + w, cornerY];
  if (m.h < 2.5) {
    const d = `M ${L[0]} ${L[1]} Q ${cx} ${cy + m.s * 24 - (m.s < 0 ? 0 : 0)} ${R[0]} ${R[1]}`;
    return <path d={d} fill="none" stroke={INK} strokeWidth={6.5} strokeLinecap="round" />;
  }
  const h = m.h;
  const up = `M ${L[0]} ${L[1]} Q ${cx} ${cy - 6 - h * 0.08} ${R[0]} ${R[1]}`;
  const low = ` Q ${cx} ${cy + h * 1.55 + m.s * 10} ${L[0]} ${L[1]} Z`;
  const shape = up + low;
  return (
    <g>
      <clipPath id={id}><path d={shape} /></clipPath>
      <path d={shape} fill={lip} />
      <g clipPath={`url(#${id})`}>
        <rect x={cx - w} y={cy - 14} width={w * 2} height={Math.min(h * 0.55, 20) + 6} fill="#fbf6ec" />
        <ellipse cx={cx} cy={cy + h * 1.15} rx={w * 0.55} ry={h * 0.5} fill="#d9606a" />
      </g>
      <path d={shape} fill="none" stroke={INK} strokeWidth={6.5} strokeLinejoin="round" />
    </g>
  );
};

export const Eye: React.FC<{cx: number; cy: number; rx: number; ry: number; lookX: number; lookY: number; blink: number; lid: number; tilt: number; skin: string; id: string; pupil?: number}> = ({
  cx, cy, rx, ry, lookX, lookY, blink, lid, tilt, skin, id, pupil = 9,
}) => {
  const close = Math.max(blink, lid);
  const lidY = cy - ry + 2 * ry * close;
  const px = cx + lookX * (rx - pupil - 2), py = cy + lookY * (ry - pupil - 2);
  return (
    <g>
      <clipPath id={id}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fffdf6" />
      <g clipPath={`url(#${id})`}>
        <circle cx={px} cy={py} r={pupil} fill={INK} />
        <circle cx={px - pupil * 0.35} cy={py - pupil * 0.35} r={pupil * 0.28} fill="#fff" />
        <g transform={`rotate(${tilt} ${cx} ${cy})`}>
          <rect x={cx - rx - 6} y={cy - ry - 14} width={rx * 2 + 12} height={lidY - (cy - ry - 14)} fill={skin} />
          <line x1={cx - rx - 6} x2={cx + rx + 6} y1={lidY} y2={lidY} stroke={INK} strokeWidth={5} />
        </g>
      </g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={5.5} />
    </g>
  );
};

/** Sobrancelha: centro, largura, ângulo (graus, + gira horário), curvatura */
export const Brow: React.FC<{cx: number; cy: number; w: number; deg: number; thick?: number; color?: string; bend?: number}> = ({cx, cy, w, deg, thick = 13, color = INK, bend = 7}) => (
  <g transform={`translate(${cx} ${cy}) rotate(${deg})`}>
    <path d={`M ${-w / 2} 0 Q 0 ${-bend * 2} ${w / 2} 0`} stroke={color} strokeWidth={thick} fill="none" strokeLinecap="round" />
  </g>
);
