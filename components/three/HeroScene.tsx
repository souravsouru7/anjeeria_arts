"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import { GoldMark } from "./GoldMark";
import { markReady } from "@/lib/intro";
import { Dust } from "./Dust";

/** Tells the opener the GPU has drawn a real frame. */
function ReadySignal() {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 2) markReady("frame");
  });
  return null;
}

function Rig({
  scroll,
  pointer,
  started,
}: {
  scroll: MotionValue<number>;
  pointer: React.RefObject<{ x: number; y: number }>;
  started: boolean;
}) {
  const { camera, viewport, size } = useThree();
  const stage = useRef<THREE.Group>(null);
  const wide = size.width >= 1024;

  useFrame((_, dt) => {
    const sc = scroll.get();
    const damp = 1 - Math.exp(-dt * 4);
    camera.position.z += (8 + sc * 3.2 - camera.position.z) * damp;
    camera.position.x += ((pointer.current?.x ?? 0) * 0.25 - camera.position.x) * damp;
    camera.position.y += (-(pointer.current?.y ?? 0) * 0.15 + sc * 0.8 - camera.position.y) * damp;
    camera.lookAt(0, 0, 0);
  });

  // Desktop: mark sits right of the headline. Mobile: centred, raised, behind copy.
  const x = wide ? Math.min(viewport.width * 0.22, 2.6) : 0;
  const y = wide ? 0.05 : 0.95;
  const s = wide ? 1 : Math.min(0.75, viewport.width / 6.2);

  return (
    <group ref={stage} position={[x, y, 0]} scale={s}>
      <GoldMark pointer={pointer} scroll={scroll} started={started} />
      <Rings />
    </group>
  );
}

function Rings() {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({ color: "#A9864B", transparent: true, opacity: 0.55 }),
    [],
  );
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (a.current) a.current.rotation.z = t * 0.06;
    if (b.current) b.current.rotation.z = -t * 0.045;
  });
  return (
    <group rotation={[1.15, 0.2, 0]}>
      <mesh ref={a} material={mat}>
        <torusGeometry args={[3.1, 0.0045, 6, 256]} />
      </mesh>
      <mesh ref={b} material={mat} rotation={[0.22, 0.35, 0]} scale={1.18}>
        <torusGeometry args={[3.1, 0.003, 6, 256]} />
      </mesh>
    </group>
  );
}

export default function HeroScene({
  scroll,
  active,
  started,
}: {
  scroll: MotionValue<number>;
  active: boolean;
  started: boolean;
}) {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const on = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);

  const lowPower =
    typeof window !== "undefined" && (window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, lowPower ? 1.5 : 1.75]}
      camera={{ position: [0, 0, 8], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 5, 6]} intensity={1.4} color="#fff3dc" />
      <directionalLight position={[-6, -2, -4]} intensity={2.2} color="#E9D5A8" />

      {/* Local studio environment — no HDR download */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#fff6e6" position={[0, 5, 2]} scale={[10, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={2.2} color="#ffe9c2" position={[-5, 1, 1]} scale={[2, 8, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.6} color="#ffffff" position={[5, -1, 2]} scale={[2, 6, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={1.2} color="#D6B779" position={[0, 0, -6]} scale={6} />
      </Environment>

      <Rig scroll={scroll} pointer={pointer} started={started} />
      <ReadySignal />
      <Dust count={lowPower ? 200 : 520} />
    </Canvas>
  );
}
