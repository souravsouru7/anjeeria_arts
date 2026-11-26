"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * A sculptural 3D interpretation of the ANJEERA "A + swoosh" mark.
 * Shapes are authored in the 483×292 pixel space of the logo mark,
 * then centred/flipped into world units (1 unit = 100px).
 */
const P = (x: number, y: number) => new THREE.Vector2((x - 243) / 100, -(y - 148) / 100);

function leftBlade() {
  const s = new THREE.Shape();
  const a = P(222, 4);
  s.moveTo(a.x, a.y);
  s.lineTo(P(264, 112).x, P(264, 112).y);
  s.lineTo(P(238, 129).x, P(238, 129).y);
  s.lineTo(P(215, 98).x, P(215, 98).y);
  const c1 = P(150, 190), e1 = P(40, 280);
  s.quadraticCurveTo(c1.x, c1.y, e1.x, e1.y);
  s.lineTo(P(4, 290).x, P(4, 290).y);
  const c2 = P(120, 150);
  s.quadraticCurveTo(c2.x, c2.y, a.x, a.y);
  return s;
}

function rightLeg() {
  const s = new THREE.Shape();
  const pts = [P(270, 156), P(300, 145), P(412, 290), P(344, 290)];
  s.moveTo(pts[0].x, pts[0].y);
  pts.slice(1).forEach((p) => s.lineTo(p.x, p.y));
  s.closePath();
  return s;
}

function swoosh() {
  const s = new THREE.Shape();
  const start = P(56, 292);
  s.moveTo(start.x, start.y);
  // lower edge sweeping up to the fine tip on the right
  let c1 = P(160, 220), c2 = P(270, 150), tip = P(482, 120);
  s.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, tip.x, tip.y);
  // upper edge back down, thicker through the middle
  c1 = P(330, 92);
  c2 = P(170, 150);
  const end = P(28, 292);
  s.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, end.x, end.y);
  s.closePath();
  return s;
}

const extrude: THREE.ExtrudeGeometryOptions = {
  depth: 0.34,
  bevelEnabled: true,
  bevelThickness: 0.05,
  bevelSize: 0.035,
  bevelSegments: 6,
  curveSegments: 48,
};

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

type Piece = {
  geo: THREE.ExtrudeGeometry;
  from: { p: [number, number, number]; r: [number, number, number] };
  delay: number;
};

export function GoldMark({
  pointer,
  scroll,
  started,
}: {
  pointer: React.RefObject<{ x: number; y: number }>;
  scroll: { get: () => number };
  /** Intro assembly waits for the opener to hand off. */
  started: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);

  const pieces = useMemo<Piece[]>(() => {
    const make = (shape: THREE.Shape) => {
      const g = new THREE.ExtrudeGeometry(shape, extrude);
      g.translate(0, 0, -0.17);
      return g;
    };
    return [
      { geo: make(leftBlade()), from: { p: [-1.6, 2.4, -2], r: [0.6, -0.9, 0.4] }, delay: 0.15 },
      { geo: make(rightLeg()), from: { p: [1.8, -1.6, -1.5], r: [-0.5, 0.8, -0.3] }, delay: 0.3 },
      { geo: make(swoosh()), from: { p: [-3.2, -0.6, 1.2], r: [0.2, 0.6, -0.9] }, delay: 0.55 },
    ];
  }, []);

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#D6B779"),
        metalness: 1,
        roughness: 0.26,
        clearcoat: 0.35,
        clearcoatRoughness: 0.2,
        envMapIntensity: 1.25,
      }),
    [],
  );

  const t0 = useRef<number | null>(null);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (started && t0.current === null) t0.current = t;
    const local = t0.current === null ? -1 : t - t0.current;

    pieces.forEach((pc, i) => {
      const m = meshes.current[i];
      if (!m) return;
      const k = easeOutExpo(Math.max(0, (local - pc.delay) / 2.1));
      const inv = 1 - k;
      m.position.set(pc.from.p[0] * inv, pc.from.p[1] * inv, pc.from.p[2] * inv);
      m.rotation.set(pc.from.r[0] * inv, pc.from.r[1] * inv, pc.from.r[2] * inv);
      m.scale.setScalar(t0.current === null ? 0 : 0.6 + 0.4 * k);
    });

    const g = group.current;
    if (!g) return;
    const px = pointer.current?.x ?? 0;
    const py = pointer.current?.y ?? 0;
    const sc = scroll.get();
    const targetY = Math.sin(t * 0.35) * 0.22 + px * 0.38 + sc * 0.9;
    const targetX = -py * 0.22 + Math.sin(t * 0.5) * 0.04 + sc * 0.35;
    const damp = 1 - Math.exp(-dt * 3.2);
    g.rotation.y += (targetY - g.rotation.y) * damp;
    g.rotation.x += (targetX - g.rotation.x) * damp;
    g.position.y = Math.sin(t * 0.8) * 0.06;
  });

  return (
    <group ref={group}>
      {pieces.map((pc, i) => (
        <mesh
          key={i}
          ref={(el) => {
            meshes.current[i] = el;
          }}
          geometry={pc.geo}
          material={material}
          castShadow
        />
      ))}
    </group>
  );
}
