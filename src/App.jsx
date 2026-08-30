import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';

function Model3D() {
  const meshRef = useRef();
  const [hovered, setHover] = useState(false);
  const [clicked, setClick] = useState(false);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh
      ref={meshRef}
      scale={clicked ? 1.4 : 1}
      onClick={() => setClick(!clicked)}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
    >
      <torusKnotGeometry args={[1, 0.3, 128, 32]} />
      <meshStandardMaterial color={hovered ? '#ef4444' : '#3b82f6'} />
      {hovered && (
        <Html distanceFactor={8}>
          <div style={{ background: '#1e293b', color: 'white', padding: '6px 12px', borderRadius: '6px', fontSize: '12px' }}>
            {clicked ? 'Detail Organ Terbuka' : 'Klik untuk Memperbesar'}
          </div>
        </Html>
      )}
    </mesh>
  );
}

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#090d16' }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Model3D />
        <OrbitControls />
      </Canvas>
    </div>
  );
}