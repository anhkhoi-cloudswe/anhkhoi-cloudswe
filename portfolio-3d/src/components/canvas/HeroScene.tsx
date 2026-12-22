"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * A field of server blocks. Heights, ripples and the yellow "requests" running
 * along the rows are all computed in the vertex shader, so the whole scene is
 * one draw call and the CPU only updates a few uniforms per frame.
 */

export interface Ping {
  x: number;
  y: number;
}

const COLS = 64;
const ROWS = 40;
const MAX_RIPPLES = 6;

const vertexShader = /* glsl */ `
  attribute vec2 aCell;
  uniform float uTime;
  uniform float uHover;
  uniform vec2 uPointer;
  uniform vec3 uRipples[${MAX_RIPPLES}];
  varying float vHeight;
  varying float vLit;
  varying float vGlow;
  varying float vDepth;
  varying vec3 vNormal2;

  float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }

  void main() {
    float wave = sin(aCell.x * 0.32 + uTime * 0.5) * cos(aCell.y * 0.28 - uTime * 0.38);
    float h = 0.9 + wave * 0.45 + hash(aCell.x * 7.0 + aCell.y * 113.0) * 0.55;
    float lit = 0.0;
    float glow = 0.0;

    float dp = distance(aCell, uPointer);
    h += exp(-dp * dp / 12.0) * 1.7 * uHover;

    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      float age = uTime - uRipples[i].z;
      if (age > 0.0 && age < 5.0) {
        float front = distance(aCell, uRipples[i].xy) - age * 10.0;
        float ring = exp(-front * front / 2.6) * exp(-age * 0.85);
        h += ring * 2.6;
        // Only some blocks answer in yellow, so the white name stays readable.
        lit += ring * 1.25 * step(0.8, hash(aCell.x * 3.7 + aCell.y * 17.3));
        glow += ring;
      }
    }

    // Requests travelling along roughly one row in five.
    float row = hash(aCell.y + 3.0);
    if (row > 0.8 && aCell.y < -5.0) {
      float head = fract(uTime * (0.035 + row * 0.03) + row * 7.0) * ${COLS.toFixed(1)} - ${(COLS / 2).toFixed(1)};
      float behind = head - aCell.x;
      if (behind > -0.5 && behind < 6.0) lit += (1.0 - max(behind, 0.0) / 6.0) * 0.95;
    }

    vec3 p = vec3(position.x * 0.86, position.y * h, position.z * 0.86);
    p.xz += aCell;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vHeight = h;
    // Nothing lights up in the foreground, where the small text sits.
    vLit = clamp(lit, 0.0, 1.0) * (1.0 - smoothstep(-1.0, 2.0, aCell.y));
    vGlow = clamp(glow, 0.0, 1.0);
    vDepth = -mv.z;
    vNormal2 = normal;
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  varying float vHeight;
  varying float vLit;
  varying float vGlow;
  varying float vDepth;
  varying vec3 vNormal2;

  // sRGB values, written straight out so they match the CSS cobalt exactly.
  const vec3 GROUND = vec3(0.078, 0.278, 0.902);
  const vec3 TOP_LOW = vec3(0.086, 0.300, 0.925);
  const vec3 TOP_HIGH = vec3(0.180, 0.405, 0.985);
  const vec3 SIDE_Z = vec3(0.058, 0.225, 0.780);
  const vec3 SIDE_X = vec3(0.046, 0.185, 0.670);
  const vec3 REQUEST = vec3(1.0, 0.840, 0.080);

  void main() {
    vec3 color = mix(TOP_LOW, TOP_HIGH, smoothstep(0.6, 3.2, vHeight));
    if (vNormal2.y < 0.5) color = abs(vNormal2.x) > 0.5 ? SIDE_X : SIDE_Z;
    color = mix(color, TOP_HIGH, vGlow * 0.45);
    vec3 request = vNormal2.y > 0.5 ? REQUEST : REQUEST * 0.72;
    color = mix(color, GROUND, smoothstep(17.0, 36.0, vDepth));
    // Narrow blend: a wide cobalt-to-yellow mix would pass through grey.
    color = mix(color, request, smoothstep(0.34, 0.5, vLit) * (1.0 - smoothstep(26.0, 40.0, vDepth)));
    gl_FragColor = vec4(color, 1.0);
  }
`;

function Field({
  pings,
  animate,
}: {
  pings: RefObject<Ping[]>;
  animate: boolean;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const pointer = useRef<Ping | null>(null);
  const next = useRef(0);
  const lastAuto = useRef(-4);

  const { geometry, uniforms, tools } = useMemo(() => {
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    geometry.translate(0, 0.5, 0);
    const cells = new Float32Array(COLS * ROWS * 2);
    for (let i = 0; i < COLS * ROWS; i++) {
      cells[i * 2] = (i % COLS) - COLS / 2;
      cells[i * 2 + 1] = Math.floor(i / COLS) - ROWS + 13;
    }
    geometry.setAttribute("aCell", new THREE.InstancedBufferAttribute(cells, 2));
    return {
      geometry,
      uniforms: {
        uTime: { value: 0 },
        uHover: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uRipples: {
          value: Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector3(0, 0, -99)),
        },
      },
      tools: {
        ray: new THREE.Raycaster(),
        plane: new THREE.Plane(new THREE.Vector3(0, 1, 0), -1),
        ndc: new THREE.Vector2(),
        hit: new THREE.Vector3(),
      },
    };
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") pointer.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const u = materialRef.current?.uniforms;
    if (!u) return;
    if (!animate) return;
    const dt = Math.min(delta, 0.05);
    u.uTime.value += dt;
    const now = u.uTime.value as number;

    const rect = state.gl.domElement.getBoundingClientRect();
    const project = (p: Ping) => {
      tools.ndc.set(
        ((p.x - rect.left) / rect.width) * 2 - 1,
        -((p.y - rect.top) / rect.height) * 2 + 1,
      );
      tools.ray.setFromCamera(tools.ndc, state.camera);
      return tools.ray.ray.intersectPlane(tools.plane, tools.hit);
    };
    const ripple = (x: number, z: number) => {
      (u.uRipples.value as THREE.Vector3[])[next.current].set(x, z, now);
      next.current = (next.current + 1) % MAX_RIPPLES;
    };

    if (pointer.current && project(pointer.current)) {
      const k = 1 - Math.exp(-dt * 7);
      const target = u.uPointer.value as THREE.Vector2;
      target.x += (tools.hit.x - target.x) * k;
      target.y += (tools.hit.z - target.y) * k;
      u.uHover.value += (1 - u.uHover.value) * k;
    }

    for (const ping of pings.current.splice(0)) {
      if (project(ping)) ripple(tools.hit.x, tools.hit.z);
    }

    // One ripple from behind the portrait on load, then a quiet heartbeat.
    if (now - lastAuto.current > (lastAuto.current < 0 ? 4.5 : 7)) {
      if (lastAuto.current < 0) ripple(0, -4);
      else ripple((Math.random() - 0.5) * 26, -4 - Math.random() * 10);
      lastAuto.current = now;
    }
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, undefined, COLS * ROWS]}
      frustumCulled={false}
    >
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </instancedMesh>
  );
}

function hasWebGL() {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

export default function HeroScene({ pings }: { pings: RefObject<Ping[]> }) {
  const reducedMotion = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [supported] = useState(hasWebGL);

  // No GPU work once the hero has scrolled away.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const animate = visible && !reducedMotion;

  return (
    <div ref={wrapRef} className="hero-canvas">
      {supported && (
        <Canvas
          frameloop={animate ? "always" : "demand"}
          dpr={[1, 1.75]}
          flat
          camera={{ position: [0, 11, 15], fov: 42, near: 1, far: 60 }}
          onCreated={({ camera }) => camera.lookAt(0, 0, -3)}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <Field pings={pings} animate={animate} />
        </Canvas>
      )}
    </div>
  );
}
