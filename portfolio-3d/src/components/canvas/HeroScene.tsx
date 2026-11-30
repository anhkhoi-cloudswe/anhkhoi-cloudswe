"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  OrbitControls,
  RoundedBox,
} from "@react-three/drei";
import type * as THREE from "three";

function CloudCluster() {
  const clusterRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (clusterRef.current) {
      clusterRef.current.rotation.y += delta * 0.18;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.25;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.8}>
      <group ref={clusterRef} position={[0, 0.1, 0]}>
        {/* Central Cobalt Cloud Core */}
        <RoundedBox args={[1.5, 1.5, 1.5]} radius={0.28} smoothness={4}>
          <meshStandardMaterial
            color="#1d4ed8"
            roughness={0.2}
            metalness={0.25}
          />
        </RoundedBox>

        {/* Orbiting AWS-Amber Data Ring */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[2.0, 0.045, 20, 96]} />
          <meshStandardMaterial
            color="#facc15"
            roughness={0.25}
            metalness={0.2}
          />
        </mesh>

        {/* Orbiting Cyan Microservices Ring */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 3, -0.3, 0]}>
          <torusGeometry args={[2.35, 0.035, 20, 96]} />
          <meshStandardMaterial
            color="#38bdf8"
            roughness={0.25}
            metalness={0.2}
          />
        </mesh>

        {/* Satellite Nodes */}
        <mesh position={[2.0, 0.4, 0]}>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshStandardMaterial color="#facc15" roughness={0.2} />
        </mesh>
        <mesh position={[-2.0, -0.4, 0.5]}>
          <sphereGeometry args={[0.18, 24, 24]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.2} />
        </mesh>
      </group>

      <ContactShadows
        position={[0, -2.2, 0]}
        opacity={0.22}
        scale={9}
        blur={2.4}
        far={4}
        color="#1e3a8a"
      />
    </Float>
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
        <ambientLight intensity={1.15} />
        <directionalLight position={[5, 8, 5]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-5, 3, -3]} intensity={0.7} color="#bfdbfe" />

        <CloudCluster />

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
