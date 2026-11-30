"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  OrbitControls,
  Sparkles,
  Stars,
} from "@react-three/drei";
import type * as THREE from "three";

function CyberCore() {
  const outerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.25;
      outerRef.current.rotation.x = Math.sin(t * 0.4) * 0.2;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.28;
      ring2Ref.current.rotation.y = Math.cos(t * 0.4) * 0.25;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <group>
        {/* Inner distorted energy sphere */}
        <mesh>
          <icosahedronGeometry args={[1.15, 4]} />
          <MeshDistortMaterial
            color="#0ea5e9"
            emissive="#0284c7"
            emissiveIntensity={0.85}
            roughness={0.15}
            metalness={0.85}
            distort={0.35}
            speed={2.2}
          />
        </mesh>

        {/* Outer wireframe geodesic shell */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.75, 1]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.6}
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>

        {/* Orbiting data rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.35, 0.022, 16, 100]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={1.2}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <torusGeometry args={[2.7, 0.018, 16, 100]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={1}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <div className="h-full w-full">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#38bdf8" />
        <pointLight position={[-5, -3, -5]} intensity={1.2} color="#a855f7" />
        <pointLight position={[0, 4, 2]} intensity={0.8} color="#f59e0b" />

        <Stars
          radius={50}
          depth={40}
          count={1800}
          factor={3}
          saturation={0.5}
          fade
          speed={0.8}
        />
        <Sparkles
          count={90}
          scale={7}
          size={2.2}
          speed={0.4}
          color="#38bdf8"
        />

        <CyberCore />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}
