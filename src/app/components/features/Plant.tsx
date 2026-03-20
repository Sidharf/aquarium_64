'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { aquariumConfig } from '../../data/mock';

interface PlantProps {
  position: [number, number, number];
}

export default function Plant({ position }: PlantProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [swayAngle, setSwayAngle] = useState(0);
  const [releaseVelocity, setReleaseVelocity] = useState(0);
  const dragStartXRef = useRef(0);
  const currentAngleRef = useRef(0);
  const naturalSwayRef = useRef(0);

  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    setIsDragging(true);
    dragStartXRef.current = e.clientX || 0;
  };

  const handlePointerMove = (e: any) => {
    if (!isDragging) return;
    e.stopPropagation();
    
    const clientX = e.clientX || 0;
    const deltaX = clientX - dragStartXRef.current;
    
    // Convert drag to angle (limit to reasonable range)
    const newAngle = Math.max(-0.8, Math.min(0.8, deltaX * 0.01));
    currentAngleRef.current = newAngle;
    setSwayAngle(newAngle);
  };

  const handlePointerUp = (e: any) => {
    if (!isDragging) return;
    e.stopPropagation();
    
    setIsDragging(false);
    // Calculate release velocity for elastic swing back
    const velocity = -currentAngleRef.current * 3; // Swing back opposite direction
    setReleaseVelocity(velocity);
  };

  useFrame((state, delta) => {
    naturalSwayRef.current += delta;

    if (!isDragging) {
      // Apply elastic physics when released
      if (Math.abs(releaseVelocity) > 0.01 || Math.abs(currentAngleRef.current) > 0.01) {
        // Spring physics
        const springStrength = 5;
        const damping = 0.95;
        
        const acceleration = -springStrength * currentAngleRef.current;
        const newVelocity = releaseVelocity * damping + acceleration * delta;
        
        currentAngleRef.current += newVelocity * delta;
        setReleaseVelocity(newVelocity);
        setSwayAngle(currentAngleRef.current);
      } else {
        // Natural gentle sway with water movement
        const naturalSway = Math.sin(naturalSwayRef.current * 0.8) * 0.08 + 
                          Math.sin(naturalSwayRef.current * 0.5) * 0.05;
        currentAngleRef.current = naturalSway;
        setSwayAngle(naturalSway);
      }
    }

    // Apply rotation
    if (groupRef.current) {
      groupRef.current.rotation.z = swayAngle;
    }
  });

  // Generate leaf positions
  const leaves = [
    { y: 0.5, scale: 0.6, angle: 0.3 },
    { y: 1.2, scale: 0.8, angle: -0.4 },
    { y: 2, scale: 1, angle: 0.2 },
    { y: 2.8, scale: 0.9, angle: -0.3 },
    { y: 3.5, scale: 0.7, angle: 0.5 },
    { y: 0.8, scale: 0.5, angle: -0.6 },
    { y: 1.8, scale: 0.7, angle: 0.4 },
    { y: 2.5, scale: 0.6, angle: -0.5 },
  ];

  return (
    <group 
      ref={groupRef} 
      position={position}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerOver={() => document.body.style.cursor = 'grab'}
      onPointerOut={() => document.body.style.cursor = 'default'}
    >
      {/* Main stem */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.06, 0.1, 3, 8]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.plantGreen}
          roughness={0.7}
        />
      </mesh>

      {/* Base/stock in pebbles */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.25, 8, 6]} />
        <meshStandardMaterial
          color="#1B5E20"
          roughness={0.9}
        />
      </mesh>

      {/* Leaves */}
      {leaves.map((leaf, i) => (
        <mesh 
          key={i}
          position={[Math.sin(leaf.angle) * leaf.y * 0.3, leaf.y, Math.cos(leaf.angle) * 0.2]} 
          rotation={[0, 0, leaf.angle]}
          scale={leaf.scale}
        >
          <sphereGeometry args={[0.4, 8, 6]} />
          <meshStandardMaterial
            color={aquariumConfig.colors.plantGreen}
            roughness={0.6}
          />
        </mesh>
      ))}

      {/* Additional small leaves - deterministic */}
      {[...Array(6)].map((_, i) => (
        <mesh
          key={`small-${i}`}
          position={[
            (Math.sin(i * 2.1) * 0.75),
            0.3 + Math.sin(i * 1.5) * 1.25 + 1.25,
            (Math.cos(i * 1.9) * 0.25)
          ]}
          rotation={[0, Math.sin(i) * Math.PI, Math.sin(i * 0.7) * 0.5]}
          scale={0.3 + Math.sin(i * 2) * 0.15}
        >
          <sphereGeometry args={[0.25, 6, 4]} />
          <meshStandardMaterial
            color={aquariumConfig.colors.plantGreen}
            roughness={0.7}
          />
        </mesh>
      ))}

      {/* Root tendrils */}
      <mesh position={[-0.1, -0.1, 0]} rotation={[0, 0, -0.5]}>
        <cylinderGeometry args={[0.03, 0.02, 0.4, 4]} />
        <meshStandardMaterial
          color="#1B5E20"
          roughness={0.8}
        />
      </mesh>
      <mesh position={[0.1, -0.1, 0.1]} rotation={[0, 0.3, 0.4]}>
        <cylinderGeometry args={[0.03, 0.02, 0.35, 4]} />
        <meshStandardMaterial
          color="#1B5E20"
          roughness={0.8}
        />
      </mesh>
      <mesh position={[0, -0.1, -0.1]} rotation={[0.3, 0, -0.3]}>
        <cylinderGeometry args={[0.03, 0.02, 0.3, 4]} />
        <meshStandardMaterial
          color="#1B5E20"
          roughness={0.8}
        />
      </mesh>
    </group>
  );
}
