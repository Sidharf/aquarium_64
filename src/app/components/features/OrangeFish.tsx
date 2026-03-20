'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { aquariumConfig } from '../../data/mock';

interface OrangeFishProps {
  position: [number, number, number];
}

export default function OrangeFish({ position }: OrangeFishProps) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Movement state - prefers bottom right area
  const velocityRef = useRef(new THREE.Vector3(0.015, 0.008, 0.012));
  const currentPositionRef = useRef(new THREE.Vector3(...position));
  const wigglePhaseRef = useRef(0);

  useFrame((state, delta) => {
    // Random slow swimming in mostly bottom right area
    if (Math.random() < 0.02) {
      // Prefer staying in bottom right
      const targetX = 3 + Math.random() * 3; // 3 to 6
      const targetY = -2 + Math.random() * 2; // -2 to 0
      const targetZ = 0 + Math.random() * 3; // 0 to 3
      
      const target = new THREE.Vector3(targetX, targetY, targetZ);
      const direction = target.sub(currentPositionRef.current).normalize();
      
      velocityRef.current.lerp(direction.multiplyScalar(0.02), 0.1);
    }

    // Update position
    currentPositionRef.current.add(
      velocityRef.current.clone().multiplyScalar(delta)
    );

    // Soft boundary - gently steer back to preferred area
    if (currentPositionRef.current.x < 2) velocityRef.current.x += 0.001;
    if (currentPositionRef.current.x > 7) velocityRef.current.x -= 0.001;
    if (currentPositionRef.current.y < -4) velocityRef.current.y += 0.001;
    if (currentPositionRef.current.y > 1) velocityRef.current.y -= 0.001;
    if (currentPositionRef.current.z < -2) velocityRef.current.z += 0.001;
    if (currentPositionRef.current.z > 4) velocityRef.current.z -= 0.001;

    // Apply position
    if (groupRef.current) {
      groupRef.current.position.copy(currentPositionRef.current);
      
      // Face direction of movement
      const lookTarget = currentPositionRef.current.clone().add(velocityRef.current);
      groupRef.current.lookAt(lookTarget);
      
      // Gentle wiggle
      wigglePhaseRef.current += delta * 5;
      groupRef.current.rotation.z += Math.sin(wigglePhaseRef.current) * 0.03;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Fish body - orange */}
      <mesh>
        <sphereGeometry args={[0.5, 16, 12]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishOrange}
          roughness={0.4}
        />
      </mesh>
      
      {/* Body elongation */}
      <mesh position={[-0.25, 0, 0]} scale={[1.2, 0.85, 0.75]}>
        <sphereGeometry args={[0.4, 16, 12]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishOrange}
          roughness={0.4}
        />
      </mesh>

      {/* White stripes - 3 vertical stripes */}
      {/* Stripe 1 - near head */}
      <mesh position={[0.25, 0, 0]} scale={[0.15, 1.1, 1.05]}>
        <sphereGeometry args={[0.45, 12, 12]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishWhite}
          roughness={0.5}
        />
      </mesh>
      
      {/* Stripe 2 - middle */}
      <mesh position={[-0.15, 0, 0]} scale={[0.15, 1.05, 1]}>
        <sphereGeometry args={[0.42, 12, 12]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishWhite}
          roughness={0.5}
        />
      </mesh>
      
      {/* Stripe 3 - near tail */}
      <mesh position={[-0.55, 0, 0]} scale={[0.12, 0.9, 0.85]}>
        <sphereGeometry args={[0.38, 12, 12]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishWhite}
          roughness={0.5}
        />
      </mesh>

      {/* Black outline on stripes (thin) */}
      <mesh position={[0.25, 0, 0]} scale={[0.18, 1.15, 1.08]}>
        <sphereGeometry args={[0.45, 12, 12]} />
        <meshStandardMaterial
          color="#1a1a1a"
          roughness={0.5}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Tail fin */}
      <mesh position={[-0.8, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.3, 0.5, 8]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishOrange}
          roughness={0.5}
        />
      </mesh>

      {/* Pectoral fins */}
      <mesh position={[0.1, -0.15, 0.35]} rotation={[0.4, 0.6, 0.3]}>
        <coneGeometry args={[0.12, 0.35, 6]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishOrange}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[0.1, -0.15, -0.35]} rotation={[-0.4, -0.6, 0.3]}>
        <coneGeometry args={[0.12, 0.35, 6]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishOrange}
          roughness={0.5}
        />
      </mesh>

      {/* Dorsal fin */}
      <mesh position={[-0.1, 0.45, 0]} rotation={[0, 0, -0.2]}>
        <coneGeometry args={[0.08, 0.35, 4]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishOrange}
          roughness={0.5}
        />
      </mesh>

      {/* Eyes */}
      <mesh position={[0.35, 0.1, 0.2]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[0.38, 0.1, 0.22]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="black" />
      </mesh>
      
      <mesh position={[0.35, 0.1, -0.2]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[0.38, 0.1, -0.22]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="black" />
      </mesh>
    </group>
  );
}
