'use client';

import { aquariumConfig } from '../../data/mock';

export default function TankContainer() {
  const { width, height, depth } = aquariumConfig.tank;
  
  return (
    <group>
      {/* Glass tank - back */}
      <mesh position={[0, 0, -depth / 2]}>
        <planeGeometry args={[width, height]} />
        <meshPhysicalMaterial
          color={aquariumConfig.colors.glass}
          transparent
          opacity={0.3}
          roughness={0.1}
          metalness={0.1}
          transmission={0.9}
          thickness={0.5}
        />
      </mesh>
      
      {/* Glass tank - left */}
      <mesh position={[-width / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[depth, height]} />
        <meshPhysicalMaterial
          color={aquariumConfig.colors.glass}
          transparent
          opacity={0.3}
          roughness={0.1}
          metalness={0.1}
          transmission={0.9}
          thickness={0.5}
        />
      </mesh>
      
      {/* Glass tank - right */}
      <mesh position={[width / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[depth, height]} />
        <meshPhysicalMaterial
          color={aquariumConfig.colors.glass}
          transparent
          opacity={0.3}
          roughness={0.1}
          metalness={0.1}
          transmission={0.9}
          thickness={0.5}
        />
      </mesh>
      
      {/* Glass tank - bottom */}
      <mesh position={[0, -height / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth]} />
        <meshPhysicalMaterial
          color={aquariumConfig.colors.glass}
          transparent
          opacity={0.3}
          roughness={0.1}
          metalness={0.1}
          transmission={0.9}
          thickness={0.5}
        />
      </mesh>
      
      {/* Sand bottom */}
      <mesh position={[0, -height / 2 + 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width - 0.2, depth - 0.2]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.sand}
          roughness={0.9}
        />
      </mesh>
    </group>
  );
}
