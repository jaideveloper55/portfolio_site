"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CatmullRomCurve3, Vector3, type Group, type Mesh } from "three";
import { useTheme } from "@/lib/theme";

/* ═════════════════════════ React: the atom ═════════════════════════
   Services section. Nucleus + three orbits with electrons racing round:
   the interface layer most of the client work is built in. */
export function ReactAtom({ reduced }: { reduced: boolean }) {
  const dark = useTheme() === "dark";
  const ring = dark ? "#61dafb" : "#22b8dc";
  const root = useRef<Group>(null);
  const electrons = useRef<(Mesh | null)[]>([]);

  const A = 1.65;
  const B = 0.62;
  const curve = useMemo(() => {
    const pts = Array.from({ length: 96 }, (_, i) => {
      const t = (i / 96) * Math.PI * 2;
      return new Vector3(Math.cos(t) * A, Math.sin(t) * B, 0);
    });
    return new CatmullRomCurve3(pts, true);
  }, []);
  const tilts = [0, Math.PI / 3, -Math.PI / 3];

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (root.current && !reduced) root.current.rotation.y += dt * 0.25;
    electrons.current.forEach((m, i) => {
      if (!m) return;
      const a = (reduced ? 0 : t * (1.1 + i * 0.18)) + (i * Math.PI * 2) / 3;
      m.position.set(Math.cos(a) * A, Math.sin(a) * B, 0);
    });
  });

  return (
    <group ref={root} rotation={[0.25, 0, 0]} scale={0.95}>
      {/* nucleus */}
      <mesh>
        <sphereGeometry args={[0.3, 48, 48]} />
        <meshPhysicalMaterial color={ring} emissive={ring} emissiveIntensity={dark ? 0.55 : 0.25} roughness={0.2} clearcoat={1} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.46, 32, 32]} />
        <meshBasicMaterial color={ring} transparent opacity={dark ? 0.12 : 0.08} depthWrite={false} />
      </mesh>

      {tilts.map((z, i) => (
        <group key={i} rotation={[0, 0, z]}>
          <mesh>
            <tubeGeometry args={[curve, 160, 0.045, 14, true]} />
            <meshPhysicalMaterial color={ring} roughness={0.25} metalness={0.1} clearcoat={1} emissive={ring} emissiveIntensity={dark ? 0.25 : 0.05} />
          </mesh>
          <mesh ref={(el) => void (electrons.current[i] = el)}>
            <sphereGeometry args={[0.1, 24, 24]} />
            <meshBasicMaterial color={dark ? "#ffffff" : "#4f46e5"} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
