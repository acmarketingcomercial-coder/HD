import React from 'react';
import {Img, staticFile} from 'remotion';
import type {PoseDef} from './schema';

/** Esqueleto v2: desenha a pose master + overlays (variante escolhida por id). Sem arte importada, não renderiza.
 *  Rotações de overlays usam `pivot` apenas quando declarado. */
export const PoseView: React.FC<{pose: PoseDef; base: string; choice?: Record<string, string>; expression?: string; xf?: Record<string, {rot?: number; dx?: number; dy?: number}>; scale?: number; flip?: boolean}> = ({
  pose, base, choice = {}, expression, xf = {}, scale = 1, flip = false,
}) => {
  const [w, h] = pose.size;
  const mirror = flip ? -1 : 1;
  return (
    <div style={{position: 'absolute', left: -pose.anchor[0] * scale, top: -pose.anchor[1] * scale, width: w * scale, height: h * scale, transform: `scaleX(${mirror})`, transformOrigin: `${pose.anchor[0] * scale}px 0`}}>
      <Img src={staticFile(`${base}/${pose.file}`)} style={{position: 'absolute', width: '100%', height: '100%'}} />
      {pose.expressions && expression && pose.expressions.files[expression] && (
        <Img src={staticFile(`${base}/${pose.expressions.files[expression]}`)}
          style={{position: 'absolute', left: pose.expressions.offset[0] * scale, top: pose.expressions.offset[1] * scale, width: pose.expressions.size[0] * scale, height: pose.expressions.size[1] * scale}} />
      )}
      {[...(pose.overlays ?? [])].sort((a, b) => a.z - b.z).map((o) => {
        const f = o.variants ? o.variants[choice[o.id] ?? Object.keys(o.variants)[0]] : o.file;
        if (!f) return null;
        const t = xf[o.id] ?? {};
        return (
          <Img key={o.id} src={staticFile(`${base}/${f}`)} style={{
            position: 'absolute', left: (o.offset[0] + (t.dx ?? 0)) * scale, top: (o.offset[1] + (t.dy ?? 0)) * scale, width: o.size[0] * scale, height: o.size[1] * scale,
            transformOrigin: o.pivot ? `${o.pivot[0] * scale}px ${o.pivot[1] * scale}px` : 'center', transform: t.rot ? `rotate(${t.rot}deg)` : undefined}} />
        );
      })}
    </div>
  );
};
