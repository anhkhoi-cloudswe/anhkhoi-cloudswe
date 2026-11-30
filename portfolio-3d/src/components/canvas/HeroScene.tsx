"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  MeshDistortMaterial,
  OrbitControls,
  RoundedBox,
} from "@react-three/drei";
import type * as THREE from "three";

function StudioObjects() {
  const torusRef = useRef<THREE.Mesh>(null);
  const boxRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.35;
      torusRef.current.rotation.y += delta * 0.25;
    }
    if (boxRef.current) {
      boxRef.current.rotation.y = Math.sin(t * 0.5) * 0.4;
      boxRef.current.rotation.z = Math.cos(t * 0.4) * 0.2;
    }
  });

  return (
    <group>
      {/* Center Electric Cobalt 3D Cloud Core */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[0, 0.2, 0]}>
          <icosahedronGeometry args={[1.15, 3]} />
          <MeshDistortMaterial
            color="#1d4ed8"
            roughness={0.2}
            metalness={0.15}
            distort={0.28}
            speed={2}
          />
        </mesh>
      </Float>

      {/* Sunshine Yellow Tactile Sphere */}
      <Float speed={2.5} rotationIntensity={0.4} floatIntensity={1.3}>
        <mesh position={[2.1, -0.7, 0.6]}>
          <sphereGeometry args={[0.52, 32, 32]} />
          <meshStandardMaterial color="#facc15" roughness={0.3} metalness={0.1} />
        </mesh>
      </Float>

      {/* Coral Pink Rounded Block */}
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.1}>
        <RoundedBox
          ref={boxRef}
          args={[0.85, 0.85, 0.85]}
          radius={0.18}
          smoothness={4}
          position={[-2.1, 0.8, 0.3]}
        >
          <meshStandardMaterial color="#f472b6" roughness={0.25} metalness={0.1} />
        </RoundedBox>
      </Float>

      {/* Mint / Cyan Torus */}
      <Float speed={2.2} rotationIntensity={0.7} floatIntensity={0.9}>
        <mesh ref={torusRef} position={[-1.7, -1.1, 0.8]}>
          <torusGeometry args={[0.45, 0.16, 24, 48]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.2} metalness={0.15} />
        </mesh>
      </Float>

      <ContactShadows
        position={[0, -2.1, 0]}
        opacity={0.25}
        scale={10}
        blur={2.4}
        far={4}
        color="#1e3a8a"
      />
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="h-full w-full">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.2, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[5, 8, 5]} intensity={1.6} color="#ffffff" />
        <directionalLight position={[-5, 3, -3]} intensity={0.7} color="#bfdbfe" />

        <StudioObjects />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
