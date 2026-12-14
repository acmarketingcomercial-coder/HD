import React from 'react';
import {theme} from '../theme';

// Carrinho de supermercado procedural (geometria própria, sem assets externos).
// Metal cromado (corpo/grade) + detalhes vermelhos (quadro/alça), rodas físicas.
// wheelRotation em radianos, proporcional ao deslocamento real do carrinho.
// opacity controla o desvanecimento ao fundo em C2 (f65-74), conforme PRODUCAO.md.

const chromeMaterial = {color: '#C9CDD2', metalness: 0.92, roughness: 0.22};
const chromeDarkMaterial = {color: '#9AA0A6', metalness: 0.9, roughness: 0.3};
const redMaterial = {color: theme.iconRed, metalness: 0.35, roughness: 0.4};
const tireMaterial = {color: '#1C1C1C', metalness: 0.1, roughness: 0.75};

const withOpacity = (mat: {color: string; metalness: number; roughness: number}, opacity: number) => ({
  ...mat,
  transparent: opacity < 1,
  opacity,
  depthWrite: opacity >= 0.98,
});

const BasketGrid: React.FC<{opacity: number}> = ({opacity}) => {
  const bars: React.ReactNode[] = [];
  const barRadius = 0.012;
  const faceZ = [-0.42, 0.42];
  faceZ.forEach((z, fi) => {
    for (let i = 0; i <= 8; i++) {
      const x = -0.5 + (i / 8) * 1.0;
      bars.push(
        <mesh key={`v-${fi}-${i}`} position={[x, 0, z]} castShadow receiveShadow>
          <cylinderGeometry args={[barRadius, barRadius, 0.58, 8]} />
          <meshStandardMaterial {...withOpacity(chromeMaterial, opacity)} />
        </mesh>,
      );
    }
    for (let j = 0; j <= 3; j++) {
      const y = -0.28 + (j / 3) * 0.56;
      bars.push(
        <mesh key={`h-${fi}-${j}`} position={[0, y, z]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
          <cylinderGeometry args={[barRadius, barRadius, 1.0, 8]} />
          <meshStandardMaterial {...withOpacity(chromeDarkMaterial, opacity)} />
        </mesh>,
      );
    }
  });
  const sideX = [-0.5, 0.5];
  sideX.forEach((x, si) => {
    for (let j = 0; j <= 3; j++) {
      const y = -0.28 + (j / 3) * 0.56;
      bars.push(
        <mesh key={`s-${si}-${j}`} position={[x, y, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[barRadius, barRadius, 0.84, 8]} />
          <meshStandardMaterial {...withOpacity(chromeDarkMaterial, opacity)} />
        </mesh>,
      );
    }
  });
  return <group>{bars}</group>;
};

const Wheel: React.FC<{position: [number, number, number]; rotation: number; opacity: number}> = ({
  position,
  rotation,
  opacity,
}) => (
  <group position={position}>
    <mesh rotation={[0, 0, Math.PI / 2 + rotation]} castShadow receiveShadow>
      <cylinderGeometry args={[0.09, 0.09, 0.05, 16]} />
      <meshStandardMaterial {...withOpacity(tireMaterial, opacity)} />
    </mesh>
    <mesh rotation={[0, 0, Math.PI / 2 + rotation]}>
      <cylinderGeometry args={[0.035, 0.035, 0.052, 10]} />
      <meshStandardMaterial {...withOpacity(chromeMaterial, opacity)} />
    </mesh>
  </group>
);

export const CartModel: React.FC<{wheelRotation: number; opacity?: number}> = ({wheelRotation, opacity = 1}) => {
  return (
    <group>
      <group position={[0, 0.55, 0]}>
        <BasketGrid opacity={opacity} />
        <mesh position={[0, -0.29, 0]} receiveShadow>
          <boxGeometry args={[1.0, 0.02, 0.84]} />
          <meshStandardMaterial {...withOpacity(chromeDarkMaterial, opacity)} />
        </mesh>
      </group>

      <mesh position={[0, 0.26, -0.42]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 1.0, 10]} />
        <meshStandardMaterial {...withOpacity(redMaterial, opacity)} />
      </mesh>
      <mesh position={[0, 0.26, 0.38]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 1.0, 10]} />
        <meshStandardMaterial {...withOpacity(redMaterial, opacity)} />
      </mesh>

      {[-0.46, 0.46].map((x) =>
        [-0.36, 0.36].map((z) => (
          <mesh key={`leg-${x}-${z}`} position={[x, 0.1, z]} castShadow>
            <cylinderGeometry args={[0.018, 0.018, 0.34, 8]} />
            <meshStandardMaterial {...withOpacity(redMaterial, opacity)} />
          </mesh>
        )),
      )}

      <Wheel position={[-0.46, -0.08, -0.36]} rotation={wheelRotation} opacity={opacity} />
      <Wheel position={[0.46, -0.08, -0.36]} rotation={wheelRotation} opacity={opacity} />
      <Wheel position={[-0.46, -0.08, 0.36]} rotation={wheelRotation} opacity={opacity} />
      <Wheel position={[0.46, -0.08, 0.36]} rotation={wheelRotation} opacity={opacity} />

      <mesh position={[0, 0.92, 0.46]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 1.02, 10]} />
        <meshStandardMaterial {...withOpacity(redMaterial, opacity)} />
      </mesh>
      <mesh position={[-0.48, 0.74, 0.44]} rotation={[0.35, 0, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
        <meshStandardMaterial {...withOpacity(redMaterial, opacity)} />
      </mesh>
      <mesh position={[0.48, 0.74, 0.44]} rotation={[0.35, 0, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
        <meshStandardMaterial {...withOpacity(redMaterial, opacity)} />
      </mesh>
    </group>
  );
};
