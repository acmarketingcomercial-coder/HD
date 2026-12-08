import {HeadPose} from './Head';
import {ArmPose} from './primitives';
export interface LegPose {a1: number; a2: number} // quadril (0=reto p/ baixo, + p/ frente), joelho relativo
export interface CharPose {
  x: number; y: number; s: number; flip: 1 | -1; // (x,y) = ponto no chão entre os pés (coords do mundo)
  hipY: number; // altura do quadril acima do chão (design units)
  lean: number; bob: number; breathe: number;
  head: HeadPose;
  armN: ArmPose; armF: ArmPose;
  legN: LegPose; legF: LegPose;
  footN: number; footF: number; // rotação do pé (graus)
  headDx?: number; headDy?: number;
  opacity?: number;
}
export const defaultHead = (): HeadPose => ({
  yaw: 0.7, rot: 0, lookX: 0.4, lookY: 0, blink: 0, lid: 0, lidTilt: 0, browL: 0, browR: 0, browAng: 0,
  mouth: {w: 30, h: 0, s: 0.1},
});
export const defaultPose = (): CharPose => ({
  x: 0, y: 0, s: 0.8, flip: 1, hipY: 293, lean: 0, bob: 0, breathe: 0, head: defaultHead(),
  armN: {a1: 8, a2: 14, hand: 'relax'}, armF: {a1: -4, a2: 10, hand: 'relax'},
  legN: {a1: 3, a2: 0}, legF: {a1: -3, a2: 0}, footN: 0, footF: 0,
});
