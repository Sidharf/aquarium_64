'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { aquariumConfig } from '../../data/mock';

interface BlueFishProps {
  position: [number, number, number];
}

export default function BlueFish({ position }: BlueFishProps) {
  const groupRef = useRef<THREE.Group>(null);
  const eyesRef = useRef<THREE.Group>(null);
  const [isExcited, setIsExcited] = useState(false);
  const [excitementEndTime, setExcitementEndTime] = useState(0);
  
  // Movement state
  const velocityRef = useRef(new THREE.Vector3(0.02, 0.01, 0.01));
  const currentPositionRef = useRef(new THREE.Vector3(...position));
  const wigglePhaseRef = useRef(0);

  const handleClick = () => {
    setIsExcited(true);
    setExcitementEndTime(Date.now() + 3000); // 3 seconds of excitement
    
    // Random burst velocity when excited
    velocityRef.current.set(
      (Math.random() - 0.5) * 0.2,
      (Math.random() - 0.5) * 0.2,
      (Math.random() - 0.5) * 0.2
    );
  };

  useFrame((state, delta) => {
    const now = Date.now();
    
    // Check if excitement should end
    if (isExcited && now > excitementEndTime) {
      setIsExcited(false);
      // Return to normal swimming speed
      velocityRef.current.set(
        0.02 + Math.random() * 0.02,
        0.01 + Math.random() * 0.01,
        0.01 + Math.random() * 0.01
      );
    }

    // Update position based on velocity
    const speed = isExcited ? 3 : 1;
    currentPositionRef.current.add(
      velocityRef.current.clone().multiplyScalar(delta * speed)
    );

    // Keep fish within tank bounds
    const bounds = { x: 7, y: 3, z: 3 };
    if (Math.abs(currentPositionRef.current.x) > bounds.x) {
      velocityRef.current.x *= -1;
      currentPositionRef.current.x = Math.sign(currentPositionRef.current.x) * bounds.x;
    }
    if (Math.abs(currentPositionRef.current.y) > bounds.y) {
      velocityRef.current.y *= -1;
      currentPositionRef.current.y = Math.sign(currentPositionRef.current.y) * bounds.y;
    }
    if (Math.abs(currentPositionRef.current.z) > bounds.z) {
      velocityRef.current.z *= -1;
      currentPositionRef.current.z = Math.sign(currentPositionRef.current.z) * bounds.z;
    }

    // Apply position
    if (groupRef.current) {
      groupRef.current.position.copy(currentPositionRef.current);
      
      // Face direction of movement
      const lookTarget = currentPositionRef.current.clone().add(velocityRef.current);
      groupRef.current.lookAt(lookTarget);
      
      // Wiggle body when excited
      wigglePhaseRef.current += delta * (isExcited ? 30 : 5);
      groupRef.current.rotation.z += Math.sin(wigglePhaseRef.current) * (isExcited ? 0.15 : 0.03);
    }

    // Widen eyes when excited
    if (eyesRef.current) {
      const scaleY = isExcited ? 1.3 : 1;
      eyesRef.current.scale.y = THREE.MathUtils.lerp(eyesRef.current.scale.y, scaleY, delta * 5);
    }
  });

  return (
    <group 
      ref={groupRef} 
      position={position}
      onClick={handleClick}
      onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}
    >
      {/* Fish body */}
      <mesh>
        <sphereGeometry args={[0.6, 16, 12]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishBlue}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
      
      {/* Fish body elongation */}
      <mesh position={[-0.3, 0, 0]} scale={[1.2, 0.8, 0.7]}>
        <sphereGeometry args={[0.5, 16, 12]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishBlue}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>

      {/* Tail fin - yellow */}
      <mesh position={[-0.9, 0, 0]} rotation={[0, 0, Math.PI / 4]}>
        <coneGeometry args={[0.35, 0.7, 8]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishYellow}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[-0.9, 0, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <coneGeometry args={[0.35, 0.7, 8]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishYellow}
          roughness={0.5}
        />
      </mesh>

      {/* Side fins - yellow */}
      <mesh position={[0.1, -0.2, 0.4]} rotation={[0.3, 0.5, 0.3]}>
        <coneGeometry args={[0.15, 0.4, 6]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishYellow}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[0.1, -0.2, -0.4]} rotation={[-0.3, -0.5, 0.3]}>
        <coneGeometry args={[0.15, 0.4, 6]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishYellow}
          roughness={0.5}
        />
      </mesh>

      {/* Dorsal fin */}
      <mesh position={[0, 0.5, 0]} rotation={[0, 0, -0.3]}>
        <coneGeometry args={[0.1, 0.4, 4]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.fishBlue}
          roughness={0.5}
        />
      </mesh>

      {/* Eyes */}
      <group ref={eyesRef}>
        <mesh position={[0.4, 0.15, 0.25]}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh position={[0.45, 0.15, 0.3]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshBasicMaterial color="black" />
        </mesh>
        
        <mesh position={[0.4, 0.15, -0.25]}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh position={[0.45, 0.15, -0.3]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshBasicMaterial color="black" />
        </mesh>
      </group>

      {/* Mouth */}
      <mesh position={[0.55, -0.1, 0]}>
        <sphereGeometry args={[0.08, 8, 6]} />
        <meshBasicMaterial color="#1a1a1a" />
      </mesh>
    </group>
  );
}
