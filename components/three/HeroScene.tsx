"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type { Group, Points as ThreePoints } from "three";

function Particles({ color, count = 900 }: { color: string; count?: number }) {
  const ref = useRef<ThreePoints>(null);
  const positions = useMemo(() => {
    // Deterministic pseudo-random distribution on a spherical shell.
    const arr = new Float32Array(count * 3);
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < count; i++) {
      const r = 3.2 + rand() * 2.6;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} color={color} transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Core({ color }: { color: string }) {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.12;
    // Ease toward the pointer for a subtle, interactive tilt.
    g.rotation.x += (state.pointer.y * 0.3 - g.rotation.x) * 0.04;
    g.rotation.z += (-state.pointer.x * 0.2 - g.rotation.z) * 0.04;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.6}>
      <group ref={group} position={[1.1, 1.05, -0.5]} scale={0.82}>
        <mesh>
          <icosahedronGeometry args={[1.9, 1]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.35} />
        </mesh>
        <mesh scale={0.62}>
          <icosahedronGeometry args={[1.9, 0]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene({ color, paused }: { color: string; paused: boolean }) {
  return (
    <Canvas
      frameloop={paused ? "never" : "always"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      aria-hidden
    >
      <Core color={color} />
      <Particles color={color} />
    </Canvas>
  );
}
