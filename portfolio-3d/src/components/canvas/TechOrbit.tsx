"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";
import type * as THREE from "three";
import { PROFILE } from "@/data/profile";

function TechNode({
  name,
  color,
  position,
}: {
  name: string;
  color: string;
  position: [number, number, number];
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
      <group position={position}>
        <mesh
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.3 : 1}
        >
          <dodecahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 1.1 : 0.4}
            roughness={0.25}
            metalness={0.75}
          />
        </mesh>
        <Html
          distanceFactor={8}
          position={[0, -0.52, 0]}
          center
          className="pointer-events-none select-none"
        >
          <span
            className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold backdrop-blur-md transition-all ${
              hovered
                ? "border-sky-400 bg-slate-900/95 text-white shadow-lg shadow-sky-500/30"
                : "border-white/15 bg-slate-950/75 text-slate-200"
            }`}
          >
            {name}
          </span>
        </Html>
      </group>
    </Float>
  );
}

function TechCluster() {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    const count = PROFILE.techStack.length;
    const radius = 2.55;
    return PROFILE.techStack.map((tech, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      return { ...tech, position: [x, y, z] as [number, number, number] };
    });
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node) => (
        <TechNode
          key={node.name}
          name={node.name}
          color={node.color}
          position={node.position}
        />
      ))}
    </group>
  );
}

export default function TechOrbit() {
  return (
    <div className="h-[380px] w-full sm:h-[440px]">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 4, 4]} intensity={1.4} />
        <pointLight position={[-4, -4, -2]} intensity={0.9} color="#38bdf8" />
        <TechCluster />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
