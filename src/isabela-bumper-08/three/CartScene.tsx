import React, {useRef} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {PerspectiveCamera} from '@react-three/drei';
import {interpolate, Easing} from 'remotion';
import type {PerspectiveCamera as PerspectiveCameraType} from 'three';
import {CartModel} from './CartModel';
import {ProductsModel, type ProductState} from './ProductsModel';
import {C1, C2} from '../timing';

const WHEEL_RADIUS = 0.09;

const BASKET_SLOTS: Array<[number, number, number]> = [
  [-0.28, 0.72, -0.08],
  [0.0, 0.78, -0.15],
  [0.28, 0.72, -0.08],
  [-0.18, 0.7, 0.14],
  [0.18, 0.7, 0.14],
  [0.0, 0.66, 0.0],
];

const PRODUCT_KINDS: ProductState['kind'][] = ['apple', 'banana', 'bread', 'bottle', 'lettuce', 'apple'];

// Entradas escalonadas dentro de C2.productsIn (f30-42), em arcos com inércia.
const ENTRY_START_FRAMES = [30, 32, 34, 36, 37, 39];
const ENTRY_DURATION = 11;

function computeProducts(frame: number, fadeOpacity: number): ProductState[] {
  return PRODUCT_KINDS.map((kind, i) => {
    const startFrame = ENTRY_START_FRAMES[i];
    const slot = BASKET_SLOTS[i];
    const entryProgress = interpolate(frame, [startFrame, startFrame + ENTRY_DURATION], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    // Arco de entrada: vem de cima e de trás da cesta, com leve variação lateral por item.
    const fromX = slot[0] * 0.6 + (i % 2 === 0 ? -0.35 : 0.35);
    const fromY = slot[1] + 0.85;
    const fromZ = slot[2] - 0.55;
    const x = interpolate(entryProgress, [0, 1], [fromX, slot[0]]);
    const y =
      interpolate(entryProgress, [0, 1], [fromY, slot[1]]) +
      Math.sin(entryProgress * Math.PI) * 0.12; // arco
    const z = interpolate(entryProgress, [0, 1], [fromZ, slot[2]]);
    const tumble = interpolate(entryProgress, [0, 1], [2.4, 0], {extrapolateRight: 'clamp'});
    const opacity = interpolate(frame, [startFrame - 2, startFrame], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) * fadeOpacity;
    const scale = 0.85 + entryProgress * 0.15;

    return {
      kind,
      position: [x, y, z],
      rotation: [tumble * 0.6, tumble, tumble * 0.4],
      scale,
      opacity,
    };
  });
}

export const CartScene: React.FC<{frame: number}> = ({frame}) => {
  // Posição X do carrinho: entra pela esquerda (f3-20), estabiliza (f20-29),
  // leve avanço residual até a freada (f57-65), recua ao fundo na revelação (f65-74).
  const enterX = interpolate(frame, [C1.cartEntry.start, C1.cartEntry.end], [-1.9, -0.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const creepX = interpolate(frame, [C1.cartEntry.end, C2.brake.start], [-0.15, 0.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const brakeX = interpolate(frame, [C2.brake.start, C2.brake.end], [0.05, 0.1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const cartX = frame < C1.cartEntry.end ? enterX : frame < C2.brake.start ? creepX : brakeX;

  // Recuo ao fundo durante a revelação da logo (f65-74): sai da hierarquia.
  const recedeZ = interpolate(frame, [C2.logoReveal.start, C2.logoReveal.end], [0, -2.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });
  const fadeOpacity = interpolate(frame, [C2.logoReveal.start, C2.logoReveal.end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const recedeScale = interpolate(frame, [C2.logoReveal.start, C2.logoReveal.end], [1, 0.75], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Rotação das rodas proporcional ao deslocamento real (sem motor/aceleração artificial).
  const wheelRotation = -(cartX / WHEEL_RADIUS) * 0.6;

  // Câmera lateral 3/4 baixo acompanhando em C1; recua para estabelecer a
  // cesta em C2. Distância calculada para o FOV horizontal estreito do
  // formato vertical 9:16 (fov é vertical; horizontal = 2*atan(tan(fov/2)*aspect)).
  const camX = interpolate(frame, [0, C1.cartEntry.end], [cartX - 1.3, cartX + 0.3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camY = interpolate(frame, [0, 29], [-0.05, 0.35], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const camZ = interpolate(frame, [0, 29, 74], [3.0, 3.3, 3.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const targetX = cartX;
  const targetY = 0.05;
  const targetZ = recedeZ;

  const products = computeProducts(frame, fadeOpacity);

  if (frame > C2.logoReveal.end) return null;

  return (
    <ThreeCanvas width={1080} height={1920}>
      <CameraRig position={[camX, camY, camZ]} target={[targetX, targetY, targetZ]} fov={52} />
      <ambientLight intensity={0.55} color="#FFF3DD" />
      <directionalLight position={[2.2, 2.6, 2.4]} intensity={2.2} color="#FFE6B0" castShadow />
      <directionalLight position={[-1.8, 1.2, -1.2]} intensity={0.9} color="#FEE202" />
      <group position={[cartX, -0.35, recedeZ]} scale={recedeScale}>
        <CartModel wheelRotation={wheelRotation} opacity={fadeOpacity} />
        <ProductsModel products={products} />
      </group>
    </ThreeCanvas>
  );
};

const CameraRig: React.FC<{position: [number, number, number]; target: [number, number, number]; fov: number}> = ({
  position,
  target,
  fov,
}) => {
  const ref = useRef<PerspectiveCameraType>(null);
  return (
    <PerspectiveCamera
      makeDefault
      ref={ref}
      position={position}
      fov={fov}
      onUpdate={(self) => self.lookAt(target[0], target[1], target[2])}
    />
  );
};
