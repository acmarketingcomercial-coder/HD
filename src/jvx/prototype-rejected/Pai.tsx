import React from 'react';
import {C, INK} from '../palette';
import {Head, HeadCfg} from './Head';
import {Arm, fk, Pt, Tube} from './primitives';
import {CharPose} from './types';

const cfg: HeadCfg = {
  id: 'pai', rx: 98, ry: 112, cy: -115, skin: C.skinPai, skinSh: C.skinPaiSh,
  eyeY: -130, eyeRx: 24, eyeRy: 28, eyePhi: 26, browY: -177, noseY: -97, noseR: 25, mouthY: -45, R: 90, pupil: 9,
  earY: -112, earR: 17, browColor: '#33221a', browThick: 15, browW: 48,
};
const THIGH = 130, CALF = 135;

const Foot: React.FC<{at: Pt; rot: number}> = ({at, rot}) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${-rot})`}>
    <path d="M -20 6 L 74 6 Q 92 6 92 20 Q 92 34 74 34 L -18 34 Q -30 34 -30 20 Q -30 6 -20 6 Z" fill="#ece3cf" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -14 6 Q 0 -10 26 -6 L 66 4 Q 80 8 78 20 L -8 20 Z" fill={C.skinPai} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 4 4 L 38 -2 L 58 6" fill="none" stroke="#c9423b" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const Pai: React.FC<{pose: CharPose}> = ({pose}) => {
  const hipN: Pt = [16, 0], hipF: Pt = [-16, 0];
  const legPts = (hip: Pt, l: {a1: number; a2: number}) => {
    const knee = fk(hip, THIGH, l.a1);
    const ank = fk(knee, CALF, l.a1 + l.a2);
    return {knee, ank};
  };
  const ln = legPts(hipN, pose.legN), lf = legPts(hipF, pose.legF);
  const shN: Pt = [22, -222 + pose.breathe], shF: Pt = [-14, -226 + pose.breathe];
  const leg = (hip: Pt, l: ReturnType<typeof legPts>, foot: number) => (
    <g>
      <Tube pts={[l.knee, l.ank]} w={36} fill={C.skinPai} />
      <Foot at={[l.ank[0], l.ank[1] + 2]} rot={foot} />
      <Tube pts={[hip, l.knee]} w={70} fill={C.bermuda} />
      <path d={`M ${l.knee[0] - 30} ${l.knee[1] + 0} l 60 0`} stroke={C.bermudaSh} strokeWidth={0} />
    </g>
  );
  return (
    <g transform={`translate(${pose.x} ${pose.y}) scale(${pose.s * pose.flip} ${pose.s}) translate(0 ${-pose.hipY + pose.bob})`} opacity={pose.opacity ?? 1}>
      {leg(hipF, lf, pose.footF)}
      <g transform={`rotate(${pose.lean} 0 0)`}><Arm sh={shF} L1={118} L2={112} pose={pose.armF} w={32} skin={C.skinPaiSh} skinSh={C.skinPaiSh} sleeve={C.poloSh} sleeveW={58} handS={0.95} /></g>
      <g transform={`rotate(${pose.lean} 0 0)`}>
        {/* cós da bermuda */}
        <path d="M -90 -4 L 106 -4 L 112 78 L -86 78 Z" fill={C.bermuda} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -86 62 L 112 62" stroke={C.bermudaSh} strokeWidth={4} />
        {/* pescoço */}
        <Tube pts={[[6, -240], [6, -270]]} w={46} fill={C.skinPai} />
      </g>
      {leg(hipN, ln, pose.footN)}
      <g transform={`rotate(${pose.lean} 0 0)`}>
        {/* camisa polo com barriga */}
        <path d="M -78 -238 C -40 -268 62 -268 98 -236 C 142 -196 160 -108 138 -46 C 130 -12 100 16 62 18 L -72 18 C -96 -70 -102 -180 -78 -238 Z" fill={C.polo} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -72 18 C -96 -70 -102 -180 -78 -238 L -56 -232 C -66 -150 -62 -60 -56 18 Z" fill={C.poloSh} opacity={0.55} />
        <path d="M 112 -150 C 150 -110 150 -50 118 -2 C 130 -30 126 -100 112 -150 Z" fill={C.poloSh} opacity={0.35} />
        {/* gola e botões */}
        <path d="M -8 -252 L 14 -214 L 34 -250" fill="#3b7fd9" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 14 -214 L 16 -150" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <circle cx={15.5} cy={-190} r={4} fill="#d7e6fb" stroke={INK} strokeWidth={2.5} />
        <circle cx={16} cy={-166} r={4} fill="#d7e6fb" stroke={INK} strokeWidth={2.5} />
      </g>
      <g transform={`rotate(${pose.lean} 0 0) translate(${6 + (pose.headDx ?? 0)} ${-262 + (pose.headDy ?? 0) + pose.breathe}) scale(1.18)`}>
        <Head
          cfg={cfg}
          pose={pose.head}
          hairFront={
            <g>
              <path d="M -95 -146 C -108 -236 -52 -252 0 -250 C 52 -252 108 -236 95 -146 C 92 -172 80 -188 64 -196 C 52 -183 32 -185 19 -199 C 8 -187 -14 -187 -22 -199 C -38 -185 -60 -183 -66 -196 C -82 -188 -92 -172 -95 -146 Z" fill={C.hairPai} stroke={INK} strokeWidth={6.5} strokeLinejoin="round" />
              <path d="M -95 -146 C -97 -168 -90 -184 -80 -192 C -84 -170 -84 -156 -88 -138 Z" fill={C.hairGray} />
              <path d="M 95 -146 C 97 -168 90 -184 80 -192 C 84 -170 84 -156 88 -138 Z" fill={C.hairGray} />
            </g>
          }
          faceExtras={({px, vis}) => {
            const x = px(0) * 1.02, k = Math.max(0.45, vis(0));
            return (
              <g transform={`translate(${x} -63) scale(${k} 1)`}>
                <path d="M -46 2 Q -24 -26 0 -8 Q 24 -26 46 2 Q 28 16 0 6 Q -28 16 -46 2 Z" fill="#33221a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              </g>
            );
          }}
        />
      </g>
      <g transform={`rotate(${pose.lean} 0 0)`}><Arm sh={shN} L1={118} L2={112} pose={pose.armN} w={32} skin={C.skinPai} skinSh={C.skinPaiSh} sleeve={C.polo} sleeveW={58} /></g>
    </g>
  );
};
