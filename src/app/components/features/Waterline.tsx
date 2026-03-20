'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { aquariumConfig } from '../../data/mock';

interface WaterlineProps {
  position: [number, number, number];
}

export default function Waterline({ position }: WaterlineProps) {
  const waterRef = useRef<THREE.Mesh>(null);
  const bubblesRef = useRef<THREE.InstancedMesh>(null);
  const timeRef = useRef(0);

  // Create bubble positions
  const bubbleData = useMemo(() => {
    const bubbles = [];
    for (let i = 0; i < 30; i++) {
      bubbles.push({
        x: (Math.random() - 0.5) * 15,
        y: Math.random() * 8 - 4,
        z: (Math.random() - 0.5) * 8,
        speed: 0.02 + Math.random() * 0.03,
        size: 0.05 + Math.random() * 0.1,
      });
    }
    return bubbles;
  }, []);

  useFrame((state, delta) => {
    timeRef.current += delta;

    // Animate water surface with gentle wave motion
    if (waterRef.current) {
      const positions = waterRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const z = positions[i + 2];
        // Create wave effect
        positions[i + 1] = Math.sin(x * 0.5 + timeRef.current) * 0.1 + 
                          Math.cos(z * 0.3 + timeRef.current * 0.8) * 0.08;
      }
      waterRef.current.geometry.attributes.position.needsUpdate = true;
      waterRef.current.geometry.computeVertexNormals();
    }

    // Animate bubbles rising
    if (bubblesRef.current) {
      const matrix = new THREE.Matrix4();
      bubbleData.forEach((bubble, i) => {
        // Update bubble position - rise up
        let newY = bubble.y + timeRef.current * bubble.speed;
        // Reset to bottom when reaching top
        if (newY > 4) {
          newY = -5;
        }
        
        matrix.makeTranslation(bubble.x, newY, bubble.z);
        matrix.scale(new THREE.Vector3(bubble.size, bubble.size, bubble.size));
        bubblesRef.current!.setMatrixAt(i, matrix);
      });
      bubblesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  // Water surface geometry with segments for wave animation
  const waterGeometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(18, 9, 32, 16);
    geom.rotateX(-Math.PI / 2);
    return geom;
  }, []);

  return (
    <group position={position}>
      {/* Main water surface */}
      <mesh ref={waterRef} geometry={waterGeometry}>
        <meshPhysicalMaterial
          color={aquariumConfig.colors.water}
          transparent
          opacity={0.7}
          roughness={0.1}
          metalness={0.1}
          transmission={0.6}
          thickness={0.5}
          ior={1.33}
        />
      </mesh>

      {/* Water shimmer effect - second layer */}
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial
          color={aquariumConfig.colors.waterDeep}
          transparent
          opacity={0.4}
          roughness={0.3}
        />
      </mesh>

      {/* Bubbles */}
      <instancedMesh ref={bubblesRef} args={[undefined, undefined, 30]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.6}
          roughness={0}
          metalness={0}
          transmission={0.8}
        />
      </instancedMesh>

      {/* Caustic light effect */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16, 7]} />
        <meshBasicMaterial
          color="#3EC6B6"
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
