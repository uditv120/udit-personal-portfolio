"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const { viewport } = useThree();

  const [positions, colors] = useMemo(() => {
    const count = 2200;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Distribute in a large sphere
      const r = 18 * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Violet-to-cyan gradient color based on position
      const t = (pos[i * 3 + 1] + 18) / 36;
      col[i * 3] = 0.486 - t * 0.25;     // R: violet to cyan
      col[i * 3 + 1] = 0.231 + t * 0.48; // G
      col[i * 3 + 2] = 0.929 - t * 0.1;  // B
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.04;
    ref.current.rotation.y = state.clock.elapsedTime * 0.06;
    // Subtle breathing scale
    const s = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    ref.current.scale.setScalar(s);
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={viewport.width < 4 ? 0.06 : 0.05}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.85}
      />
    </Points>
  );
}

function InnerGlobe() {
  const ref = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(3.5, 3);
    return geo;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.08;
    ref.current.rotation.y = state.clock.elapsedTime * 0.12;
  });

  return (
    <mesh ref={ref} geometry={geometry}>
      <meshBasicMaterial
        color="#7c3aed"
        wireframe
        transparent
        opacity={0.12}
      />
    </mesh>
  );
}

function OuterRing() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = Math.PI / 2.5 + Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    ref.current.rotation.z = state.clock.elapsedTime * 0.15;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[5, 0.015, 8, 180]} />
      <meshBasicMaterial color="#06b6d4" transparent opacity={0.4} />
    </mesh>
  );
}

function OuterRing2() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.PI / 3 + Math.sin(state.clock.elapsedTime * 0.25) * 0.15;
    ref.current.rotation.z = -state.clock.elapsedTime * 0.1;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[6.5, 0.01, 8, 180]} />
      <meshBasicMaterial color="#a78bfa" transparent opacity={0.25} />
    </mesh>
  );
}

export default function HeroCanvas() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <ParticleField />
        <InnerGlobe />
        <OuterRing />
        <OuterRing2 />
      </Canvas>
    </div>
  );
}
