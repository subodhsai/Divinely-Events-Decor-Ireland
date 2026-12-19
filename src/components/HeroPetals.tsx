"use client";

/**
 * The one genuinely-3D moment: ~40 instanced petals drifting through the hero.
 * One draw call, no textures, paused whenever the hero is off-screen.
 */

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 30;
const COLORS = ["#fbf6ec", "#f1d9d0", "#ead7b0", "#fffaf2", "#e8c9c0"];

function petalGeometry() {
  const g = new THREE.PlaneGeometry(1, 1.4, 6, 8);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = y / 1.4 + 0.5; // 0..1 along the petal
    const width = Math.pow(Math.sin(Math.PI * (0.06 + 0.88 * t)), 0.75);
    const nx = x * width;
    pos.setX(i, nx);
    pos.setZ(i, 0.55 * nx * nx + 0.18 * (t - 0.5) * (t - 0.5));
  }
  g.computeVertexNormals();
  return g;
}

type P = {
  x: number;
  y: number;
  z: number;
  speed: number;
  sway: number;
  phase: number;
  amp: number;
  spin: THREE.Vector3;
  scale: number;
  rot: THREE.Euler;
};

/** Seeded, so the layout is identical on every mount. Runs once, outside render. */
function makePetals(): P[] {
  let s = 7;
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: COUNT }, () => ({
    x: (r() - 0.5) * 15,
    y: (r() - 0.5) * 9,
    z: -5 + r() * 8,
    speed: 0.16 + r() * 0.3,
    sway: 0.35 + r() * 0.5,
    phase: r() * Math.PI * 2,
    amp: 0.3 + r() * 0.7,
    spin: new THREE.Vector3(0.2 + r() * 0.8, 0.2 + r() * 0.7, 0.1 + r() * 0.5),
    scale: 0.1 + r() * 0.2,
    rot: new THREE.Euler(r() * 6, r() * 6, r() * 6),
  }));
}

function Petals() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geometry = useMemo(() => petalGeometry(), []);
  const color = useMemo(() => new THREE.Color(), []);

  const data = useMemo(() => makePetals(), []);

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    data.forEach((p, i) => {
      p.y -= p.speed * dt;
      if (p.y < -4.6) {
        p.y = 4.6;
        p.x = (Math.random() - 0.5) * 15;
      }
      const e = p.rot;
      e.x += p.spin.x * dt;
      e.y += p.spin.y * dt;
      e.z += p.spin.z * dt;
      dummy.position.set(p.x + Math.sin(t * p.sway + p.phase) * p.amp, p.y, p.z);
      dummy.rotation.copy(e);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={(m) => {
        mesh.current = m;
        if (m) {
          for (let i = 0; i < COUNT; i++) m.setColorAt(i, color.set(COLORS[i % COLORS.length]));
          if (m.instanceColor) m.instanceColor.needsUpdate = true;
        }
      }}
      args={[geometry, undefined, COUNT]}
      frustumCulled={false}
    >
      <meshStandardMaterial side={THREE.DoubleSide} roughness={0.7} metalness={0} transparent opacity={0.86} />
    </instancedMesh>
  );
}

export default function HeroPetals({ active }: { active: boolean }) {
  return (
    <Canvas
      aria-hidden
      className="!pointer-events-none"
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={1.15} color="#fff4e2" />
      <directionalLight position={[3, 4, 5]} intensity={1.6} color="#ffe9c4" />
      <Petals />
    </Canvas>
  );
}
