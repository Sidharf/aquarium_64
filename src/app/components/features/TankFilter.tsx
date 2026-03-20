'use client';

import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { aquariumConfig } from '../../data/mock';

interface TankFilterProps {
  position: [number, number, number];
}

export default function TankFilter({ position }: TankFilterProps) {
  const groupRef = useRef<THREE.Group>(null);
  const scumRef = useRef<THREE.Mesh>(null);
  const [isOn, setIsOn] = useState(true);
  const [scumLevel, setScumLevel] = useState(0);
  const lastToggleRef = useRef(Date.now());

  // Scum geometry covering the glass
  const scumGeometry = useMemo(() => {
    return new THREE.PlaneGeometry(18, 10, 1, 1);
  }, []);

  useFrame((state, delta) => {
    // Handle scum accumulation
    const now = Date.now();
    const timeSinceToggle = (now - lastToggleRef.current) / 1000;

    if (!isOn) {
      // Scum accumulates over 10 seconds when filter is off
      const targetScum = Math.min(timeSinceToggle / 10, 1);
      setScumLevel(prev => Math.max(prev, targetScum));
    } else {
      // Scum reduces when filter is on
      const targetScum = Math.max(1 - timeSinceToggle / 5, 0);
      setScumLevel(prev => Math.min(prev, targetScum));
    }

    // Animate filter vibration when on
    if (isOn && groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 20) * 0.005;
    }
  });

  const handleClick = () => {
    setIsOn(!isOn);
    lastToggleRef.current = Date.now();
  };

  return (
    <group>
      {/* Green scum on glass (visible when filter is off) */}
      <mesh 
        ref={scumRef}
        position={[0, 0, -4.9]} 
        visible={scumLevel > 0.05}
      >
        <planeGeometry args={[18, 10]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.scumGreen}
          transparent
          opacity={scumLevel * 0.6}
          roughness={0.9}
        />
      </mesh>

      {/* Filter unit */}
      <group 
        ref={groupRef} 
        position={position}
        onClick={handleClick}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'default'}
      >
        {/* Main filter body (in water) */}
        <mesh position={[0, -1.5, 0]}>
          <boxGeometry args={[1.5, 4, 1.5]} />
          <meshStandardMaterial
            color={aquariumConfig.colors.filterMetal}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>

        {/* Filter intake tubes */}
        <mesh position={[-0.3, -3, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 1, 8]} />
          <meshStandardMaterial
            color={aquariumConfig.colors.filterMetal}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
        <mesh position={[0.3, -3, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 1, 8]} />
          <meshStandardMaterial
            color={aquariumConfig.colors.filterMetal}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>

        {/* Filter top cap (above water) */}
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.4, 16]} />
          <meshStandardMaterial
            color={aquariumConfig.colors.filterMetal}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>

        {/* Switch button */}
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.15, 16]} />
          <meshStandardMaterial
            color={isOn ? '#4CD3A1' : '#FF6B6B'}
            roughness={0.4}
            metalness={0.2}
            emissive={isOn ? '#2a8a6a' : '#cc5555'}
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Switch indicator light */}
        <mesh position={[0.5, 0.5, 0.4]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshBasicMaterial
            color={isOn ? '#00FF00' : '#FF0000'}
          />
        </mesh>

        {/* Status text */}
        <Text
          position={[0, 1.5, 0]}
          fontSize={0.3}
          color="#333"
          anchorX="center"
          anchorY="middle"
        >
          {isOn ? 'ON' : 'OFF'}
        </Text>

        {/* Click hint */}
        <Text
          position={[0, -5, 2]}
          fontSize={0.25}
          color="#666"
          anchorX="center"
          anchorY="middle"
        >
          Click to toggle
        </Text>
      </group>
    </group>
  );
}
