import React from 'react';
import {RoundedBox} from '@react-three/drei';

// Produtos reconhecíveis do conceito (maçã, bananas, pão, garrafa de leite,
// hortifruti), geometria procedural simples — ilustração publicitária, sem
// rótulos/marcas reais, sem SKU.

export type ProductState = {
  kind: 'apple' | 'banana' | 'bread' | 'bottle' | 'lettuce';
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  opacity: number;
};

const Apple: React.FC<{opacity: number}> = ({opacity}) => (
  <group>
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[0.16, 20, 16]} />
      <meshStandardMaterial color="#D3272B" roughness={0.35} metalness={0.05} transparent opacity={opacity} />
    </mesh>
    <mesh position={[0, 0.17, 0]} castShadow>
      <cylinderGeometry args={[0.012, 0.012, 0.08, 6]} />
      <meshStandardMaterial color="#5B3A1E" transparent opacity={opacity} />
    </mesh>
  </group>
);

const Banana: React.FC<{opacity: number}> = ({opacity}) => {
  const segments = 6;
  const items = Array.from({length: segments}, (_, i) => i);
  return (
    <group rotation={[0, 0, -0.3]}>
      {items.map((i) => {
        const t = i / (segments - 1);
        const angle = t * 1.1 - 0.55;
        return (
          <mesh key={i} position={[Math.sin(angle) * 0.3, Math.cos(angle) * 0.1, 0]} rotation={[0, 0, angle]} castShadow receiveShadow>
            <capsuleGeometry args={[0.045, 0.07, 4, 8]} />
            <meshStandardMaterial color="#F3D541" roughness={0.45} transparent opacity={opacity} />
          </mesh>
        );
      })}
    </group>
  );
};

const Bread: React.FC<{opacity: number}> = ({opacity}) => (
  <group>
    <RoundedBox args={[0.36, 0.16, 0.16]} radius={0.06} smoothness={4} castShadow receiveShadow>
      <meshStandardMaterial color="#D9A860" roughness={0.6} transparent opacity={opacity} />
    </RoundedBox>
    <mesh position={[0, 0, 0.085]}>
      <planeGeometry args={[0.32, 0.12]} />
      <meshStandardMaterial color="#EFE3C8" roughness={0.9} transparent opacity={opacity * 0.9} />
    </mesh>
  </group>
);

const Bottle: React.FC<{opacity: number}> = ({opacity}) => (
  <group>
    <mesh castShadow receiveShadow>
      <cylinderGeometry args={[0.09, 0.1, 0.34, 16]} />
      <meshStandardMaterial color="#FAFAF8" roughness={0.2} metalness={0.05} transparent opacity={opacity} />
    </mesh>
    <mesh position={[0, 0.2, 0]} castShadow>
      <cylinderGeometry args={[0.045, 0.06, 0.08, 12]} />
      <meshStandardMaterial color="#FAFAF8" roughness={0.2} transparent opacity={opacity} />
    </mesh>
    <mesh position={[0, 0.25, 0]} castShadow>
      <cylinderGeometry args={[0.048, 0.048, 0.05, 12]} />
      <meshStandardMaterial color="#1C6FB0" roughness={0.4} transparent opacity={opacity} />
    </mesh>
  </group>
);

const Lettuce: React.FC<{opacity: number}> = ({opacity}) => (
  <mesh castShadow receiveShadow scale={[1, 0.72, 1]}>
    <sphereGeometry args={[0.17, 16, 12]} />
    <meshStandardMaterial color="#6FA83A" roughness={0.7} transparent opacity={opacity} />
  </mesh>
);

const PRODUCT_COMPONENTS: Record<ProductState['kind'], React.FC<{opacity: number}>> = {
  apple: Apple,
  banana: Banana,
  bread: Bread,
  bottle: Bottle,
  lettuce: Lettuce,
};

export const ProductsModel: React.FC<{products: ProductState[]}> = ({products}) => (
  <group>
    {products.map((p, i) => {
      const Cmp = PRODUCT_COMPONENTS[p.kind];
      if (p.opacity <= 0.001) return null;
      return (
        <group key={i} position={p.position} rotation={p.rotation} scale={p.scale}>
          <Cmp opacity={p.opacity} />
        </group>
      );
    })}
  </group>
);
