// Utilitários de animação determinísticos (sem Math.random/Date.now)
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeIn = (t: number) => t * t * t;
export const overshoot = (t: number, k = 1.70158) => 1 + (k + 1) * Math.pow(t - 1, 3) + k * Math.pow(t - 1, 2); // easeOutBack
export type Ease = (t: number) => number;
export type KF = [number, number] | [number, number, Ease];

/** Keyframes [frame, valor, easing-do-trecho-que-CHEGA-aqui]. Mantém valor antes/depois. */
export const kf = (f: number, keys: KF[]): number => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f1, v1, e] = keys[i] as [number, number, Ease | undefined];
    const [f0, v0] = keys[i - 1];
    if (f <= f1) {
      const t = f1 === f0 ? 1 : (f - f0) / (f1 - f0);
      return lerp(v0, v1, (e ?? easeInOut)(t));
    }
  }
  return keys[keys.length - 1][1];
};
export const step = (f: number, keys: [number, number][]): number => {
  let v = keys[0][1];
  for (const [f0, val] of keys) if (f >= f0) v = val;
  return v;
};
export const S = (sec: number) => Math.round(sec * 24); // segundos -> quadros (24 fps)
/** pseudo-ruído determinístico a partir de inteiro */
export const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
/** piscar: sequência determinística; retorna 0..1 de fechamento */
export const blinkAt = (f: number, starts: number[]) => {
  for (const s of starts) {
    const d = f - s;
    if (d >= 0 && d < 5) return [0.5, 1, 1, 0.6, 0.2][d];
  }
  return 0;
};
