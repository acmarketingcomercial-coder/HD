import React from 'react';
import {C, INK} from '../palette';
import {Head, HeadCfg} from './Head';
import {Arm, fk, Pt, Tube} from './primitives';
import {CharPose} from './types';

const cfg: HeadCfg = {
  id: 'filho', rx: 88, ry: 104, cy: -108, skin: C.skinFilho, skinSh: C.skinFilhoSh,
  eyeY: -122, eyeRx: 20, eyeRy: 24, eyePhi: 26, browY: -170, noseY: -92, noseR: 17, mouthY: -42, R: 82, pupil: 8,
  earY: -106, earR: 15, browColor: '#3f2a1b', browThick: 12, browW: 44,
};
const THIGH = 126, CALF = 128;

const Shoe: React.FC<{at: Pt; rot: number}> = ({at, rot}) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${-rot})`}>
    <path d="M -22 -6 L 18 -8 Q 40 -4 70 8 Q 90 14 90 28 L -24 30 Q -32 30 -32 18 Z" fill="#f4f1ea" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -30 22 L 90 22 L 90 30 L -30 30 Z" fill="#c9c3b6" />
    <path d="M 18 -6 L 34 8 M 28 -3 L 44 11" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <path d="M -18 -2 L -28 22" stroke="#e3523b" strokeWidth={6} strokeLinecap="round" />
  </g>
);

export const Filho: React.FC<{pose: CharPose}> = ({pose}) => {
  const hipN: Pt = [12, 0], hipF: Pt = [-12, 0];
  const legPts = (hip: Pt, l: {a1: number; a2: number}) => {
    const knee = fk(hip, THIGH, l.a1);
    const ank = fk(knee, CALF, l.a1 + l.a2);
    return {knee, ank};
  };
  const ln = legPts(hipN, pose.legN), lf = legPts(hipF, pose.legF);
  const shN: Pt = [14, -204 + pose.breathe], shF: Pt = [-12, -208 + pose.breathe];
  const leg = (hip: Pt, l: ReturnType<typeof legPts>, foot: number, far: boolean) => (
    <g>
      <Tube pts={[hip, l.knee, l.ank]} w={46} fill={far ? C.jeansSh : C.jeans} />
      <Shoe at={[l.ank[0], l.ank[1] + 2]} rot={foot} />
    </g>
  );
  const rot = `rotate(${pose.lean} 0 0)`;
  return (
    <g transform={`translate(${pose.x} ${pose.y}) scale(${pose.s * pose.flip} ${pose.s}) translate(0 ${-pose.hipY + pose.bob})`} opacity={pose.opacity ?? 1}>
      {leg(hipF, lf, pose.footF, true)}
      <g transform={rot}><Arm sh={shF} L1={108} L2={104} pose={pose.armF} w={26} skin={C.skinFilhoSh} skinSh={C.skinFilhoSh} sleeve={C.teeSh} sleeveW={46} sleeveLen={0.45} handS={0.88} /></g>
      <g transform={rot}><Tube pts={[[2, -222], [2, -250]]} w={34} fill={C.skinFilho} /></g>
      {leg(hipN, ln, pose.footN, false)}
      <g transform={rot}>
        <path d="M -56 -214 C -24 -240 44 -240 66 -214 C 86 -160 80 -70 72 14 L -58 14 C -72 -50 -74 -160 -56 -214 Z" fill={C.tee} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -58 14 C -72 -50 -74 -160 -56 -214 L -36 -208 C -46 -140 -44 -50 -40 14 Z" fill={C.teeSh} opacity={0.5} />
        <path d="M -16 -232 Q 8 -206 32 -232" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <path d="M -4 -120 q 14 -6 24 4 q -6 10 -24 -4 z" fill={C.teeSh} opacity={0.8} />
      </g>
      <g transform={`${rot} translate(${4 + (pose.headDx ?? 0)} ${-244 + (pose.headDy ?? 0) + pose.breathe}) scale(1.2)`}>
        <Head
          cfg={cfg}
          pose={pose.head}
          hairBack={
            <path d="M -86 -120 C -100 -190 -60 -228 0 -226 C 60 -228 100 -190 86 -120 L 70 -150 L -70 -150 Z" fill={C.hairFilhoSh} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          }
          hairFront={
            <g>
              <path d="M -90 -126 C -108 -196 -66 -246 -22 -240 L -34 -266 L -6 -248 L 4 -274 L 20 -246 L 42 -268 L 46 -238 C 90 -226 112 -176 90 -126 C 84 -150 76 -160 64 -166 L 50 -150 L 36 -176 L 20 -160 L 4 -184 L -10 -158 L -28 -178 L -40 -154 L -58 -166 C -76 -160 -86 -146 -90 -126 Z" fill={C.hairFilho} stroke={INK} strokeWidth={6.5} strokeLinejoin="round" />
              <path d="M -50 -214 q 18 -16 40 -10" stroke={C.hairFilhoSh} strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>
          }
          faceExtras={({px, vis}) => {
            const k = Math.max(0.5, vis(0));
            return (
              <g>
                {[-1, 1].map((sg) => {
                  const x = px(sg * cfg.eyePhi);
                  const v = Math.max(0.55, vis(sg * cfg.eyePhi));
                  return (
                    <g key={sg}>
                      <ellipse cx={x} cy={cfg.eyeY} rx={34 * (0.6 + 0.4 * v)} ry={36} fill="#cfe8ff" fillOpacity={0.28} stroke={INK} strokeWidth={6.5} />
                      <path d={`M ${x - 16 * v} ${cfg.eyeY - 24} l 14 -4`} stroke="#fff" strokeWidth={4.5} strokeLinecap="round" opacity={0.85} />
                    </g>
                  );
                })}
                <path d={`M ${px(-cfg.eyePhi) + 30 * k} ${cfg.eyeY - 4} Q ${(px(-cfg.eyePhi) + px(cfg.eyePhi)) / 2} ${cfg.eyeY - 14} ${px(cfg.eyePhi) - 30 * k} ${cfg.eyeY - 4}`} stroke={INK} strokeWidth={5.5} fill="none" strokeLinecap="round" />
                <path d={`M ${px(-cfg.eyePhi) - 30 * k} ${cfg.eyeY - 2} L ${px(-90) } ${cfg.eyeY - 2}`} stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={vis(-90) > 0.1 ? 1 : 0} />
              </g>
            );
          }}
        />
      </g>
      <g transform={rot}><Arm sh={shN} L1={108} L2={104} pose={pose.armN} w={26} skin={C.skinFilho} skinSh={C.skinFilhoSh} sleeve={C.tee} sleeveW={46} sleeveLen={0.45} /></g>
    </g>
  );
};
