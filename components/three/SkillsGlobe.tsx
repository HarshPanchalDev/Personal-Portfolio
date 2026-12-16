"use client";

import { useCallback, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import { Vector3, type Camera, type Group } from "three";
import { TechIcon } from "@/components/ui/TechIcon";

const RADIUS = 2.55;

type Point = [number, number, number];

/** Evenly distribute n points on a sphere (Fibonacci lattice). */
function fibonacciSphere(n: number, r: number): Point[] {
  const pts: Point[] = [];
  const offset = 2 / n;
  const increment = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = i * offset - 1 + offset / 2;
    const rad = Math.sqrt(1 - y * y);
    const phi = i * increment;
    pts.push([Math.cos(phi) * rad * r, y * r, Math.sin(phi) * rad * r]);
  }
  return pts;
}

type FrameState = { camera: Camera; size: { width: number; height: number } };

/** Runs a callback on every rendered frame (inside the Canvas). */
function FrameHook({ onFrame }: { onFrame: (state: FrameState) => void }) {
  useFrame((state) => onFrame(state));
  return null;
}

/** A tilted orbit ring with a small "satellite" travelling along it. */
function Orbit({ color, radius, tilt, speed }: { color: string; radius: number; tilt: [number, number, number]; speed: number }) {
  const sat = useRef<Group>(null);
  useFrame((_, delta) => {
    if (sat.current) sat.current.rotation.z += delta * speed;
  });
  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.012, 8, 128]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} />
      </mesh>
      <group ref={sat}>
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} />
        </mesh>
      </group>
    </group>
  );
}

/** Central 3D model: a glossy morphing crystal, wire cage and orbiting rings. */
function Core({ color }: { color: string }) {
  const ref = useRef<Group>(null);
  const crystal = useRef<Group>(null);
  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.15;
    if (crystal.current) {
      crystal.current.rotation.x += delta * 0.25;
      crystal.current.rotation.y += delta * 0.35;
      // Gentle "breathing" pulse.
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.6) * 0.04;
      crystal.current.scale.setScalar(s);
    }
  });
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 6]} intensity={1.6} />
      <pointLight position={[-3, -2, 3]} intensity={18} color={color} />

      <group ref={ref}>
        <mesh>
          <sphereGeometry args={[RADIUS * 0.92, 24, 16]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.06} />
        </mesh>
        <Orbit color={color} radius={1.55} tilt={[Math.PI / 2.4, 0, 0]} speed={0.9} />
        <Orbit color={color} radius={1.85} tilt={[Math.PI / 3, Math.PI / 4, 0]} speed={-0.6} />
        <Orbit color={color} radius={1.3} tilt={[-Math.PI / 3, -Math.PI / 5, 0]} speed={1.3} />
      </group>

      <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
        <group ref={crystal}>
          <mesh>
            <icosahedronGeometry args={[0.85, 4]} />
            <MeshDistortMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.25}
              metalness={0.6}
              roughness={0.15}
              distort={0.35}
              speed={2}
            />
          </mesh>
          <mesh scale={1.22}>
            <icosahedronGeometry args={[0.85, 1]} />
            <meshBasicMaterial color={color} wireframe transparent opacity={0.4} />
          </mesh>
        </group>
      </Float>
    </>
  );
}

export default function SkillsGlobe({
  skills,
  color,
  paused,
  interactive,
  compact = false,
}: {
  skills: string[];
  color: string;
  paused: boolean;
  interactive: boolean;
  /** Small screens: pull the camera back so edge tags are not clipped. */
  compact?: boolean;
}) {
  const cameraZ = compact ? 8.6 : 7;
  const positions = useMemo(() => fibonacciSphere(skills.length, RADIUS), [skills.length]);
  const tags = useRef<(HTMLLIElement | null)[]>([]);
  const v = useMemo(() => new Vector3(), []);

  /**
   * Projects each tag's 3D position to screen space every frame and writes the
   * result straight to its DOM chip (no React re-renders, no extra React roots).
   * Tags facing the viewer are larger, sharper and on top.
   */
  const projectTags = useCallback(
    ({ camera, size }: FrameState) => {
      for (let i = 0; i < positions.length; i++) {
        const el = tags.current[i];
        if (!el) continue;
        v.set(positions[i][0], positions[i][1], positions[i][2]);
        const d = v.distanceTo(camera.position);
        v.project(camera);
        const x = (v.x * 0.5 + 0.5) * size.width;
        const y = (-v.y * 0.5 + 0.5) * size.height;
        const t = Math.min(1, Math.max(0, 1 - (d - (cameraZ - RADIUS)) / (2 * RADIUS)));
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(0.72 + t * 0.38).toFixed(3)})`;
        el.style.opacity = (0.18 + t * 0.82).toFixed(3);
        el.style.zIndex = String(Math.round(t * 100));
        el.style.filter = t < 0.35 ? "blur(1px)" : "none";
      }
    },
    [positions, cameraZ, v],
  );

  return (
    <div className="relative size-full">
      <Canvas
        frameloop={paused ? "never" : "always"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, cameraZ], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        // Keep native vertical scrolling on touch devices.
        style={{ touchAction: interactive ? "none" : "pan-y" }}
      >
        <Core color={color} />
        <FrameHook onFrame={projectTags} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={interactive}
          rotateSpeed={0.55}
          autoRotate
          autoRotateSpeed={1.1}
          enableDamping
        />
      </Canvas>

      {/* Tag layer: regular DOM in the same React tree, positioned by TagProjector. */}
      <ul aria-hidden className="pointer-events-none absolute inset-0">
        {skills.map((s, i) => (
          <li
            key={s}
            ref={(el) => {
              tags.current[i] = el;
            }}
            style={{ opacity: 0 }}
            className="absolute left-0 top-0 flex items-center gap-2 whitespace-nowrap rounded-full border border-border-strong bg-card/90 px-3 py-1.5 text-[0.8rem] font-medium text-foreground shadow-card backdrop-blur will-change-transform"
          >
            <TechIcon name={s} className="size-4 text-accent" />
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
