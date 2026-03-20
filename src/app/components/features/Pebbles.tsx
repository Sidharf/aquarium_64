'use client';

import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { aquariumConfig } from '../../data/mock';

interface PebblesProps {
  position: [number, number, number];
}

export default function Pebbles({ position }: PebblesProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Generate pebble data with deterministic pseudo-random
  const pebbles = useMemo(() => {
    const stones = [];
    const rows = 5;
    const cols = 12;
    
    // Simple pseudo-random function for deterministic values
    const prng = (seed: number) => {
      const x = Math.sin(seed * 12.9898) * 43758.5453;
      return x - Math.floor(x);
    };
    
    let seed = 1;
    
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        seed++;
        // Create irregular distribution
        const xOffset = (prng(seed) - 0.5) * 0.5;
        seed++;
        const zOffset = (prng(seed) - 0.5) * 0.5;
        
        const x = (col - cols / 2) * 1.2 + xOffset;
        const z = (row - rows / 2) * 0.8 + zOffset;
        
        // Varied sizes
        seed++;
        const scale = 0.15 + prng(seed) * 0.25;
        
        // Slight height variation for natural look
        const y = scale * 0.3;
        
        // Color variation in tan/earth tones
        seed++;
        const colorVariation = prng(seed) * 0.2;
        const r = 0.77 - colorVariation;
        const g = 0.65 - colorVariation;
        const b = 0.49 - colorVariation * 0.5;
        
        // Random rotation
        seed++;
        const rotX = prng(seed) * Math.PI;
        seed++;
        const rotY = prng(seed) * Math.PI;
        seed++;
        const rotZ = prng(seed) * Math.PI;
        
        stones.push({
          position: [x, y, z] as [number, number, number],
          scale,
          color: new THREE.Color(r, g, b),
          rotation: [rotX, rotY, rotZ] as [number, number, number],
        });
      }
    }
    return stones;
  }, []);

  return (
    <group ref={groupRef} position={position}>
      {/* Layer of pebbles scattered */}
      {pebbles.map((pebble, i) => (
        <mesh
          key={i}
          position={pebble.position}
          rotation={pebble.rotation}
          scale={pebble.scale}
        >
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={pebble.color}
            roughness={0.9}
            metalness={0}
          />
        </mesh>
      ))}
      
      {/* Some larger accent stones - deterministic placement */}
      {[...Array(8)].map((_, i) => (
        <mesh
          key={`large-${i}`}
          position={[
            (Math.sin(i * 1.5) * 7),
            0.15,
            (Math.cos(i * 1.3) * 1.5)
          ]}
          rotation={[
            Math.sin(i) * Math.PI,
            Math.cos(i) * Math.PI,
            Math.sin(i * 0.5) * Math.PI
          ]}
          scale={0.35 + Math.sin(i * 2) * 0.1}
        >
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={aquariumConfig.colors.pebbleTan}
            roughness={0.85}
          />
        </mesh>
      ))}

      {/* Small scattered stones for texture - deterministic */}
      {[...Array(20)].map((_, i) => (
        <mesh
          key={`small-${i}`}
          position={[
            (Math.sin(i * 2.5) * 8),
            0.05,
            (Math.cos(i * 1.7) * 2)
          ]}
          rotation={[
            Math.sin(i * 0.8) * Math.PI,
            Math.cos(i * 1.2) * Math.PI,
            Math.sin(i * 0.3) * Math.PI
          ]}
          scale={0.08 + Math.sin(i * 3) * 0.04}
        >
          <tetrahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={new THREE.Color(
              0.7 + Math.sin(i) * 0.05,
              0.6 + Math.cos(i) * 0.05,
              0.45 + Math.sin(i * 0.7) * 0.05
            )}
            roughness={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}
