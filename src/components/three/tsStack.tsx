"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, Line, RoundedBox } from "@react-three/drei";
import { CanvasTexture, MathUtils, SRGBColorSpace, type Group, type Sprite } from "three";
import { techStack, type Tech } from "@/lib/techStack";
import { useTheme } from "@/lib/theme";
import { techSprite } from "./techSprites";

/*
 * Experience section: a TypeScript block at the centre of the stack, with two
 * crossing orbits of the tools it ships with: frontend on one ring, backend
 * and delivery on the other. Hover an icon to slow its ring and see its name.
 */

const RINGS: { slugs: string[]; tilt: [number, number, number]; speed: number }[] = [
  { slugs: ["react", "nextdotjs", "tailwindcss", "reactquery", "javascript"], tilt: [0.42, 0, 0.42], speed: 0.32 },
  { slugs: ["nestjs", "nodedotjs", "postgresql", "prisma", "git", "githubactions"], tilt: [0.42, 0, -0.42], speed: -0.26 },
];
const R = 2.05;
const ICON = 0.56;

let faceTex: CanvasTexture | null = null;
function tsFace() {
  if (faceTex) return faceTex;
  const cv = document.createElement("canvas");
  cv.width = cv.height = 512;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#3178c6";
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = "#ffffff";
  ctx.font = '800 220px ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = "right";
  ctx.fillText("TS", 470, 460);
  faceTex = new CanvasTexture(cv);
  faceTex.colorSpace = SRGBColorSpace;
  faceTex.anisotropy = 8;
  return faceTex;
}

const CIRCLE = Array.from({ length: 97 }, (_, i) => {
  const a = (i / 96) * Math.PI * 2;
  return [Math.cos(a) * R, 0, Math.sin(a) * R] as [number, number, number];
});

function Orbit({ techs, tilt, speed, reduced, dark }: { techs: Tech[]; tilt: [number, number, number]; speed: number; reduced: boolean; dark: boolean }) {
  const spin = useRef<Group>(null);
  const sprites = useRef<(Sprite | null)[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  const textures = useMemo(() => techs.map((t) => techSprite(t, dark)), [techs, dark]);

  useFrame((state, dt) => {
    if (spin.current && !reduced) spin.current.rotation.y += dt * speed * (hover !== null ? 0.12 : 1);
    const intro = reduced ? 1 : MathUtils.smoothstep(state.clock.elapsedTime, 0.3, 1.3);
    sprites.current.forEach((sp, k) => {
      if (!sp) return;
      const s = MathUtils.damp(sp.scale.x, ICON * (hover === k ? 1.25 : 1) * intro + 0.0001, 9, dt);
      sp.scale.set(s, s, 1);
    });
  });

  return (
    <group rotation={tilt}>
      <Line points={CIRCLE} color={dark ? "#f1f1ef" : "#16181d"} lineWidth={1} transparent opacity={dark ? 0.16 : 0.12} />
      <group ref={spin}>
        {techs.map((t, k) => {
          const a = (k / techs.length) * Math.PI * 2;
          return (
            <group key={t.slug} position={[Math.cos(a) * R, 0, Math.sin(a) * R]}>
              <sprite
                ref={(el) => void (sprites.current[k] = el)}
                scale={[0.0001, 0.0001, 1]}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHover(k);
                }}
                onPointerOut={() => setHover(null)}
              >
                <spriteMaterial map={textures[k]} transparent depthWrite={false} toneMapped={false} />
              </sprite>
              {hover === k && (
                <Html position={[0, 0.5, 0]} center zIndexRange={[40, 0]} style={{ pointerEvents: "none" }}>
                  <span className="block whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[0.72rem] font-medium text-on-ink shadow-lg">{t.name}</span>
                </Html>
              )}
            </group>
          );
        })}
      </group>
    </group>
  );
}

export function TsStack({ reduced }: { reduced: boolean }) {
  const dark = useTheme() === "dark";
  const viewport = useThree((s) => s.viewport);
  const fit = Math.min(1.1, viewport.width / 5.1, viewport.height / 4.4);
  const face = useMemo(() => tsFace(), []);
  const cube = useRef<Group>(null);
  const rings = useMemo(
    () => RINGS.map((r) => ({ ...r, techs: r.slugs.map((s) => techStack.find((t) => t.slug === s)).filter((t): t is Tech => !!t) })),
    [],
  );

  useFrame((state) => {
    if (reduced || !cube.current) return;
    const t = state.clock.elapsedTime;
    cube.current.rotation.y = -0.55 + Math.sin(t * 0.6) * 0.28;
    cube.current.rotation.x = 0.18 + Math.sin(t * 0.45) * 0.08;
    cube.current.position.y = Math.sin(t * 1.1) * 0.05;
  });

  return (
    <group scale={fit}>
      <group ref={cube} rotation={[0.18, -0.55, 0]}>
        <RoundedBox args={[1.4, 1.4, 1.4]} radius={0.14} smoothness={6}>
          <meshPhysicalMaterial color="#3b86dd" emissive="#3178c6" emissiveIntensity={0.25} roughness={0.28} clearcoat={1} clearcoatRoughness={0.15} />
        </RoundedBox>
        <mesh position={[0, 0, 0.701]}>
          <planeGeometry args={[1.27, 1.27]} />
          <meshStandardMaterial map={face} emissiveMap={face} emissive="#ffffff" emissiveIntensity={0.15} roughness={0.4} />
        </mesh>
      </group>
      {rings.map((r, i) => (
        <Orbit key={i} techs={r.techs} tilt={r.tilt} speed={r.speed} reduced={reduced} dark={dark} />
      ))}
    </group>
  );
}
