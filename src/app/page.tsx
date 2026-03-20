'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

// Feature components
import Waterline from './components/features/Waterline';
import TankFilter from './components/features/TankFilter';
import BlueFish from './components/features/BlueFish';
import Shipwreck from './components/features/Shipwreck';
import OrangeFish from './components/features/OrangeFish';
import Plant from './components/features/Plant';
import Pebbles from './components/features/Pebbles';
import TankContainer from './components/features/TankContainer';

// Main aquarium scene
function AquariumScene() {
  return (
    <group>
      {/* Tank container */}
      <TankContainer />
      
      {/* Waterline - top-center (grid position 4) */}
      <Waterline position={[0, 4, 0]} />
      
      {/* TankFilter - top-left (grid position 8) */}
      <TankFilter position={[-6, 4.5, -2]} />
      
      {/* BlueFish - center (grid position 18) */}
      <BlueFish position={[0, 0, 0]} />
      
      {/* Shipwreck - bottom-left (grid position 23) */}
      <Shipwreck position={[-5, -4, 1]} />
      
      {/* OrangeFish - bottom-right (grid position 26) */}
      <OrangeFish position={[4, -2.5, 2]} />
      
      {/* Plant - bottom-right (grid position 28) */}
      <Plant position={[6, -4, 3]} />
      
      {/* Pebbles - bottom-center (grid position 32) */}
      <Pebbles position={[0, -5.5, 0]} />
      
      {/* Ambient lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#3EC6B6" />
    </group>
  );
}

// Main page component
export default function Home() {
  return (
    <main className="w-full h-screen bg-slate-200 relative overflow-hidden">
      <div className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-lg pointer-events-none select-none">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Interactive 3D Aquarium</h1>
        <p className="text-sm text-slate-600">
          Click the blue fish to excite it!<br />
          Click the filter to toggle on/off.<br />
          Drag the plant to swing it.<br />
          Use mouse to rotate view.
        </p>
      </div>
      
      <Canvas
        camera={{ position: [0, 2, 22], fov: 50 }}
        style={{ width: '100%', height: '100%', background: '#f0f4f8' }}
      >
        <AquariumScene />
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          minDistance={12} 
          maxDistance={35}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </main>
  );
}
