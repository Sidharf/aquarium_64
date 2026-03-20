'use client';

import { useRef } from 'react';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { aquariumConfig } from '../../data/mock';

interface ShipwreckProps {
  position: [number, number, number];
}

export default function Shipwreck({ position }: ShipwreckProps) {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={position} rotation={[0, 0.3, 0]}>
      {/* Main hull - broken */}
      <mesh position={[0, 0, 0]} rotation={[0.2, 0, 0.1]}>
        <boxGeometry args={[3, 0.8, 1.2]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.shipWood}
          roughness={0.9}
        />
      </mesh>

      {/* Hull front section (broken off angle) */}
      <mesh position={[1.2, -0.3, 0.2]} rotation={[0.4, 0.2, 0.3]}>
        <boxGeometry args={[1.5, 0.6, 1]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.shipWood}
          roughness={0.9}
        />
      </mesh>

      {/* Hull back section */}
      <mesh position={[-1.3, 0.2, -0.1]} rotation={[0.1, -0.1, -0.2]}>
        <boxGeometry args={[1.2, 0.7, 1.1]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.shipWood}
          roughness={0.9}
        />
      </mesh>

      {/* Broken mast */}
      <mesh position={[-0.3, 1, 0]} rotation={[0.3, 0, 0.4]}>
        <cylinderGeometry args={[0.08, 0.12, 2, 8]} />
        <meshStandardMaterial
          color="#3D2914"
          roughness={0.8}
        />
      </mesh>

      {/* Broken mast piece lying down */}
      <mesh position={[0.8, -0.5, 0.5]} rotation={[1.2, 0, 0.5]}>
        <cylinderGeometry args={[0.06, 0.08, 1.2, 8]} />
        <meshStandardMaterial
          color="#3D2914"
          roughness={0.8}
        />
      </mesh>

      {/* Tattered sail remnant */}
      <mesh position={[-0.2, 1.2, 0.3]} rotation={[0.5, 0, 0.3]}>
        <planeGeometry args={[0.8, 1.2]} />
        <meshStandardMaterial
          color="#8B7355"
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Deck planks detail */}
      {[...Array(4)].map((_, i) => (
        <mesh key={i} position={[-1 + i * 0.6, 0.45, 0]}>
          <boxGeometry args={[0.5, 0.05, 1]} />
          <meshStandardMaterial
            color="#4a3520"
            roughness={0.9}
          />
        </mesh>
      ))}

      {/* Cannon port holes */}
      <mesh position={[0, 0.1, 0.55]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.1, 8]} />
        <meshBasicMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[-0.8, 0.05, 0.52]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.1, 8]} />
        <meshBasicMaterial color="#1a1a1a" />
      </mesh>

      {/* Anchor */}
      <mesh position={[1.5, -0.8, 0.3]} rotation={[0, 0, 1]}>
        <torusGeometry args={[0.25, 0.06, 6, 12]} />
        <meshStandardMaterial
          color="#2a2a2a"
          roughness={0.7}
          metalness={0.6}
        />
      </mesh>

      {/* Anchor chain */}
      <mesh position={[1.3, -0.5, 0.3]} rotation={[0, 0, 0.5]}>
        <cylinderGeometry args={[0.02, 0.02, 0.6, 4]} />
        <meshStandardMaterial
          color="#3a3a3a"
          roughness={0.6}
          metalness={0.5}
        />
      </mesh>

      {/* Seabench text on the side */}
      <Text
        position={[-0.2, 0.15, 0.62]}
        rotation={[0.2, 0, 0.1]}
        fontSize={0.25}
        color="black"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Inter-Bold.woff"
      >
        seabench
      </Text>

      {/* Seaweed/algae growth on ship */}
      <mesh position={[-1.4, -0.1, 0.4]}>
        <sphereGeometry args={[0.15, 6, 6]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.plantGreen}
          roughness={1}
        />
      </mesh>
      <mesh position={[0.8, -0.6, -0.3]}>
        <sphereGeometry args={[0.12, 6, 6]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.plantGreen}
          roughness={1}
        />
      </mesh>
      <mesh position={[-0.5, 0.5, -0.5]}>
        <sphereGeometry args={[0.1, 6, 6]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.plantGreen}
          roughness={1}
        />
      </mesh>
    </group>
  );
}
