import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Pai} from '../prototype-rejected/Pai';
import {Filho} from '../prototype-rejected/Filho';
import {defaultPose, CharPose} from '../prototype-rejected/types';

const mk = (o: Omit<Partial<CharPose>, 'head'> & {head?: Partial<CharPose['head']>}): CharPose => {
  const d = defaultPose();
  return {...d, ...o, head: {...d.head, ...(o.head ?? {})}} as CharPose;
};
export const CharSheet: React.FC = () => {
  const poses: {name: string; p: CharPose}[] = [
    {name: 'neutro 3/4', p: mk({head: {yaw: 0.7}})},
    {name: 'irritado', p: mk({head: {yaw: 0.5, browAng: 22, browL: -8, browR: -8, lid: 0.25, lidTilt: 8, mouth: {w: 30, h: 28, s: -0.6}}, armN: {a1: 70, a2: -20, hand: 'point'}})},
    {name: 'surpreso', p: mk({head: {yaw: 0.2, browL: 22, browR: 22, mouth: {w: 18, h: 34, s: 0}, lookX: 0}})},
    {name: 'debochado', p: mk({head: {yaw: 0.0, browL: 18, browR: -2, lid: 0.3, lookX: 0.8, mouth: {w: 34, h: 0, s: 0.9}}})},
  ];
  return (
    <AbsoluteFill style={{background: '#8d97c9'}}>
      {poses.map((q, i) => (
        <svg key={'p' + i} style={{position: 'absolute', left: (i % 2) * 540, top: Math.floor(i / 2) * 480, width: 540, height: 480}} viewBox="-300 -950 600 800">
          <rect x={-300} y={-950} width={600} height={800} fill="#8d97c9" />
          <Pai pose={{...q.p, x: 0, y: -120, s: 0.9}} />
          <text x={-280} y={-920} fontSize={28} fill="#fff" fontFamily="sans-serif">{q.name}</text>
        </svg>
      ))}
      {poses.map((q, i) => (
        <svg key={'f' + i} style={{position: 'absolute', left: (i % 2) * 540, top: 960 + Math.floor(i / 2) * 480, width: 540, height: 480}} viewBox="-300 -950 600 800">
          <rect x={-300} y={-950} width={600} height={800} fill="#d9b98c" />
          <Filho pose={{...q.p, x: 0, y: -120, s: 0.9, hipY: 288}} />
        </svg>
      ))}
    </AbsoluteFill>
  );
};
