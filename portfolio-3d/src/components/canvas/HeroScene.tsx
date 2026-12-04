"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const DESKTOP_TOP_LINK = [
  new THREE.Vector3(-3.85, 1.55, -0.8),
  new THREE.Vector3(-2.2, 2.45, -0.8),
  new THREE.Vector3(0, 2.65, -0.8),
  new THREE.Vector3(2.2, 2.35, -0.8),
  new THREE.Vector3(3.85, 1.45, -0.8),
];

const DESKTOP_BOTTOM_LINK = [
  new THREE.Vector3(-3.8, -1.6, -0.8),
  new THREE.Vector3(-1.8, -2.35, -0.8),
  new THREE.Vector3(0.5, -2.5, -0.8),
  new THREE.Vector3(2.5, -2.1, -0.8),
  new THREE.Vector3(3.8, -1.55, -0.8),
];

const MOBILE_TOP_LINK = [
  new THREE.Vector3(-1.35, 3.2, -0.8),
  new THREE.Vector3(-0.45, 3.65, -0.8),
  new THREE.Vector3(0.45, 3.55, -0.8),
  new THREE.Vector3(1.35, 3.15, -0.8),
];

const MOBILE_BOTTOM_LINK = [
  new THREE.Vector3(-1.25, -3.1, -0.8),
  new THREE.Vector3(-0.4, -3.55, -0.8),
  new THREE.Vector3(0.55, -3.5, -0.8),
  new THREE.Vector3(1.3, -3.05, -0.8),
];

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const { size } = useThree();
  const mobile = size.width < 640;

  const particleCount = mobile ? 80 : 150;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    }
    return pos;
  }, [particleCount]);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.elapsedTime * 0.02;
      const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += Math.sin(clock.elapsedTime + i) * 0.002;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={mobile ? 0.03 : 0.05}
        color="#60a5fa"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

function DataLink({
  points,
  offset,
}: {
  points: THREE.Vector3[];
  offset: number;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points),
    [points]
  );
  const linePoints = useMemo(() => curve.getPoints(48), [curve]);

  useFrame(({ clock }) => {
    if (pulseRef.current) {
      const progress = (clock.elapsedTime * 0.075 + offset) % 1;
      pulseRef.current.position.copy(curve.getPointAt(progress));
    }
  });

  return (
    <>
      <Line
        points={linePoints}
        color="#60a5fa"
        lineWidth={1.2}
        transparent
        opacity={0.55}
      />
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshBasicMaterial color="#facc15" />
      </mesh>
    </>
  );
}

function CodeWindow({
  position,
  rotation,
  scale = 1,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.08;
  });

  const codeLines = [
    { x: -0.82, y: 0.23, width: 0.8, color: "#38bdf8" },
    { x: -0.66, y: 0.02, width: 1.15, color: "#93c5fd" },
    { x: -0.66, y: -0.2, width: 0.95, color: "#facc15" },
    { x: -0.5, y: -0.42, width: 0.72, color: "#34d399" },
  ];

  return (
    <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.22}>
      <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
        <RoundedBox args={[2.35, 1.48, 0.16]} radius={0.14} smoothness={4}>
          <meshStandardMaterial
            color="#172554"
            roughness={0.3}
            metalness={0.25}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.085]}>
          <planeGeometry args={[2.2, 1.33]} />
          <meshBasicMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0, 0.53, 0.1]}>
          <planeGeometry args={[2.2, 0.25]} />
          <meshBasicMaterial color="#1e3a8a" />
        </mesh>
        {["#facc15", "#fb7185", "#34d399"].map((color, index) => (
          <mesh
            key={color}
            position={[-0.91 + index * 0.15, 0.53, 0.12]}
          >
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial color={color} />
          </mesh>
        ))}
        {codeLines.map((line, index) => (
          <mesh
            key={index}
            position={[line.x + line.width / 2, line.y, 0.105]}
          >
            <boxGeometry args={[line.width, 0.045, 0.015]} />
            <meshBasicMaterial color={line.color} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function CloudCore({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.14;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.18}>
      <group ref={groupRef} position={position} scale={scale}>
        <mesh position={[-0.28, 0.02, 0]}>
          <sphereGeometry args={[0.38, 24, 24]} />
          <meshStandardMaterial
            color="#2563eb"
            emissive="#1d4ed8"
            emissiveIntensity={0.35}
            roughness={0.24}
            metalness={0.2}
          />
        </mesh>
        <mesh position={[0.1, 0.18, 0.02]}>
          <sphereGeometry args={[0.48, 24, 24]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={0.25}
            roughness={0.25}
            metalness={0.18}
          />
        </mesh>
        <RoundedBox
          args={[1.1, 0.42, 0.58]}
          radius={0.18}
          smoothness={4}
          position={[0, -0.16, 0]}
        >
          <meshStandardMaterial
            color="#1d4ed8"
            emissive="#1e40af"
            emissiveIntensity={0.3}
            roughness={0.22}
            metalness={0.2}
          />
        </RoundedBox>
        <mesh position={[0.74, -0.18, 0.05]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial
            color="#facc15"
            emissive="#f59e0b"
            emissiveIntensity={0.4}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.7, 0.2, 0]}>
          <torusGeometry args={[1.03, 0.025, 12, 64]} />
          <meshStandardMaterial
            color="#facc15"
            emissive="#facc15"
            emissiveIntensity={0.45}
          />
        </mesh>
      </group>
    </Float>
  );
}

function DatabaseStack({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y -= delta * 0.11;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.2}>
      <group ref={groupRef} position={position} scale={scale}>
        <mesh>
          <cylinderGeometry args={[0.48, 0.48, 0.92, 32]} />
          <meshStandardMaterial
            color="#1e40af"
            roughness={0.3}
            metalness={0.35}
          />
        </mesh>
        {[-0.35, 0, 0.35].map((y, index) => (
          <group key={y} position={[0, y, 0]}>
            <mesh>
              <cylinderGeometry args={[0.5, 0.5, 0.075, 32]} />
              <meshStandardMaterial
                color={index === 1 ? "#38bdf8" : "#93c5fd"}
                emissive={index === 1 ? "#0284c7" : "#1d4ed8"}
                emissiveIntensity={0.2}
                roughness={0.24}
                metalness={0.3}
              />
            </mesh>
          </group>
        ))}
        <mesh position={[0.2, 0.04, 0.43]}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshBasicMaterial color="#facc15" />
        </mesh>
      </group>
    </Float>
  );
}

function ServerStack({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.1;
  });

  return (
    <Float speed={1.3} rotationIntensity={0.12} floatIntensity={0.24}>
      <group ref={groupRef} position={position} scale={scale}>
        {[0, 1, 2].map((index) => (
          <group key={index} position={[0, (index - 1) * 0.42, 0]}>
            <RoundedBox
              args={[0.95, 0.34, 0.65]}
              radius={0.08}
              smoothness={3}
            >
              <meshStandardMaterial
                color={index === 1 ? "#2563eb" : "#334155"}
                roughness={0.28}
                metalness={0.32}
              />
            </RoundedBox>
            <mesh position={[-0.23, 0, 0.34]}>
              <boxGeometry args={[0.24, 0.035, 0.02]} />
              <meshBasicMaterial color="#38bdf8" />
            </mesh>
            <mesh position={[0.27, 0, 0.34]}>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshBasicMaterial color="#facc15" />
            </mesh>
          </group>
        ))}
      </group>
    </Float>
  );
}

function Artwork() {
  const { size } = useThree();
  const mobile = size.width < 640;

  return (
    <>
      <ParticleField />
      <DataLink points={mobile ? MOBILE_TOP_LINK : DESKTOP_TOP_LINK} offset={0} />
      <DataLink
        points={mobile ? MOBILE_BOTTOM_LINK : DESKTOP_BOTTOM_LINK}
        offset={0.5}
      />
      {mobile ? (
        <>
          <CodeWindow
            position={[-1.2, 3.15, -0.4]}
            rotation={[0.04, 0.2, -0.12]}
            scale={0.42}
          />
          <CloudCore position={[0.72, 3.5, -0.7]} scale={0.52} />
          <ServerStack
            position={[-0.95, -3.22, -0.5]}
            scale={0.48}
          />
          <DatabaseStack position={[1.05, -3.2, -0.8]} scale={0.48} />
        </>
      ) : (
        <>
          <CodeWindow
            position={[-4.55, 1.65, -0.35]}
            rotation={[0.08, 0.28, -0.12]}
            scale={0.78}
          />
          <CloudCore position={[0, 2.65, -0.7]} scale={0.76} />
          <DatabaseStack position={[4.45, 1.55, -0.5]} scale={0.82} />
          <ServerStack
            position={[-4.35, -2.15, -0.45]}
            scale={0.66}
          />
          <CodeWindow
            position={[4.4, -2.25, -0.6]}
            rotation={[-0.12, -0.25, 0.1]}
            scale={0.58}
          />
        </>
      )}
    </>
  );
}

export default function HeroScene() {
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="h-full w-full [&_canvas]:h-full [&_canvas]:w-full">
      <Canvas
        frameloop={reducedMotion ? "demand" : "always"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8.5], fov: 48 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 6, 6]} intensity={1.4} color="#ffffff" />
        <pointLight position={[-4, 2, 1]} intensity={1.1} color="#38bdf8" />
        <pointLight position={[4, -2, 2]} intensity={0.9} color="#facc15" />
        <Artwork />
      </Canvas>
    </div>
  );
}
