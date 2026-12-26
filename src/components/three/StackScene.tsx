"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, Line, RoundedBox } from "@react-three/drei";
import { Color, MathUtils, type Group, type Mesh, type MeshPhysicalMaterial, type Sprite, type SpriteMaterial } from "three";
import type { Line2 } from "three-stdlib";
import { techByLayer } from "@/lib/techStack";
import { useTheme } from "@/lib/theme";
import Stage from "./Stage";
import { layerTexture } from "./textures";
import { techSprite } from "./techSprites";

type Ref = React.RefObject<number>;

const SLABS = [
  { kind: "data", color: "#2a2d35", dark: "#3a3d46", h: 0.34 },
  { kind: "api", color: "#4f46e5", dark: "#6d68f0", h: 0.28 },
  { kind: "interface", color: "#ffffff", dark: "#ecebe8", h: 0.24 },
  { kind: "delivery", color: "#e4e2fc", dark: "#b4b2fa", h: 0.12, glass: true },
] as const;

// Rings widen toward the top of the stack, like a gentle cone
const ringRadius = (index: number) => 2.3 + index * 0.13;
const circle = (r: number) =>
  Array.from({ length: 97 }, (_, i) => {
    const a = (i / 96) * Math.PI * 2;
    return [Math.cos(a) * r, 0, Math.sin(a) * r] as [number, number, number];
  });

/**
 * The tools used at one layer of the stack, orbiting that layer like app icons.
 * During the scroll story the current layer's ring grows and the others fade back.
 */
function LayerRing({ index, progress, active, reduced }: { index: number; progress: Ref; active: Ref; reduced: boolean }) {
  const kind = SLABS[index].kind;
  const dark = useTheme() === "dark";
  const techs = useMemo(() => techByLayer(kind), [kind]);
  const textures = useMemo(() => techs.map((t) => techSprite(t, dark)), [techs, dark]);
  const ring = useRef<Group>(null);
  const line = useRef<Line2>(null);
  const sprites = useRef<(Sprite | null)[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  const R = ringRadius(index);
  const points = useMemo(() => circle(R), [R]);
  const dir = index % 2 ? -1 : 1;
  const speed = 0.16 + index * 0.035;

  useFrame((state, dt) => {
    const a = active.current ?? -1;
    const on = a === index;
    const dim = a >= 0 && !on;
    if (ring.current) {
      if (!reduced) ring.current.rotation.y += dt * speed * dir * (hover !== null ? 0.12 : 1);
      // while the stack is closed the rings fan out so their icons never pile up; they settle onto their layer as it opens
      const explode = MathUtils.smoothstep(reduced ? 1 : progress.current ?? 0, 0.02, 0.3);
      ring.current.position.y = (index - 1.5) * 0.34 * (1 - explode);
    }
    // icons pop in one ring after another on load
    const intro = reduced ? 1 : MathUtils.smoothstep(state.clock.elapsedTime, 0.7 + index * 0.18, 1.7 + index * 0.18);
    sprites.current.forEach((sp, k) => {
      if (!sp) return;
      const target = (on ? 0.66 : 0.5) * (hover === k ? 1.18 : 1) * intro + 0.0001;
      const sc = MathUtils.damp(sp.scale.x, target, 8, dt);
      sp.scale.set(sc, sc, 1);
      const m = sp.material as SpriteMaterial;
      m.opacity = MathUtils.damp(m.opacity, dim ? 0.16 : 1, 6, dt);
    });
    const lm = line.current?.material;
    if (lm) lm.opacity = MathUtils.damp(lm.opacity, (on ? 0.45 : dim ? 0.04 : 0.14) * intro, 6, dt);
  });

  return (
    <group ref={ring} rotation={[0, index * 0.9, 0]}>
      <Line ref={line} points={points} color={ringColor(dark)} lineWidth={1} transparent opacity={0} depthWrite={false} />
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
              <Html position={[0, 0.48, 0]} center zIndexRange={[40, 0]} style={{ pointerEvents: "none" }}>
                <span className="block whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[0.72rem] font-medium text-on-ink shadow-lg">
                  {t.name}
                </span>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

const ringColor = (dark: boolean) => (dark ? "#a5a3fb" : "#4f46e5");

function Slab({
  index,
  progress,
  active,
  reduced,
}: {
  index: number;
  progress: Ref;
  active: Ref;
  reduced: boolean;
}) {
  const s = SLABS[index];
  const dark = useTheme() === "dark";
  const color = dark ? s.dark : s.color;
  const group = useRef<Group>(null);
  const body = useRef<Mesh>(null);
  const tex = useMemo(() => layerTexture(s.kind), [s.kind]);
  const glow = useMemo(() => new Color(dark ? "#8b88f8" : "#4f46e5"), [dark]);
  const W = 3;

  useFrame((state, dt) => {
    if (!group.current) return;
    const p = reduced ? 1 : MathUtils.clamp(progress.current ?? 0, 0, 1);
    // explode: compact stack → separated layers
    const explode = MathUtils.smoothstep(p, 0.02, 0.3);
    const gap = MathUtils.lerp(0.38, 0.98, explode);
    const targetY = (index - 1.5) * gap;
    const t = state.clock.elapsedTime;
    const bob = reduced ? 0 : Math.sin(t * 1.1 + index * 0.9) * 0.035 * explode;
    group.current.position.y = MathUtils.damp(group.current.position.y, targetY + bob, 6, dt);

    // the layer being described slides out a little and glows
    const isActive = (active.current ?? -1) === index;
    group.current.position.x = MathUtils.damp(group.current.position.x, isActive ? 0.35 : 0, 5, dt);
    const mat = body.current?.material as MeshPhysicalMaterial | undefined;
    if (mat) {
      mat.emissive = glow;
      mat.emissiveIntensity = MathUtils.damp(mat.emissiveIntensity, isActive ? (dark ? 0.35 : 0.22) : 0, 6, dt);
    }
  });

  return (
    <group ref={group} position={[0, (index - 1.5) * 0.38, 0]}>
      <RoundedBox ref={body} args={[W, s.h, W]} radius={Math.min(0.06, s.h / 2.2)} smoothness={5}>
        {"glass" in s && s.glass ? (
          <meshPhysicalMaterial color={color} roughness={0.08} metalness={0} clearcoat={1} transparent opacity={dark ? 0.4 : 0.55} />
        ) : (
          <meshPhysicalMaterial color={color} roughness={0.35} metalness={0.05} clearcoat={0.6} clearcoatRoughness={0.25} />
        )}
      </RoundedBox>
      <mesh position={[0, s.h / 2 + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[W - 0.22, W - 0.22]} />
        <meshStandardMaterial map={tex} transparent={s.kind === "delivery"} roughness={0.5} />
      </mesh>
      <LayerRing index={index} progress={progress} active={active} reduced={reduced} />
    </group>
  );
}

function Stack({ progress, active, reduced }: { progress: Ref; active: Ref; reduced: boolean }) {
  const root = useRef<Group>(null);
  // At its widest (top layer slid out, icons enlarged) the stack spans about 7.2 units. Narrower canvases
  // shrink the whole stack to fit, so icons aren't cut off at the edges.
  const fit = useThree((s) => Math.min(1, s.viewport.width / 7.2));

  useFrame((state, dt) => {
    if (!root.current) return;
    const p = reduced ? 1 : progress.current ?? 0;
    const t = state.clock.elapsedTime;
    const idle = reduced ? 0 : Math.sin(t * 0.35) * 0.08;
    const targetY = -0.62 + p * 0.5 + state.pointer.x * (reduced ? 0 : 0.18) + idle;
    root.current.rotation.y = MathUtils.damp(root.current.rotation.y, targetY, 3, dt);
    root.current.rotation.x = MathUtils.damp(root.current.rotation.x, -state.pointer.y * (reduced ? 0 : 0.06), 3, dt);
  });

  return (
    <group ref={root} rotation={[0, -0.62, 0]} position={[0, 0.05, 0]} scale={fit}>
      {SLABS.map((_, i) => (
        <Slab key={i} index={i} progress={progress} active={active} reduced={reduced} />
      ))}
    </group>
  );
}

export default function StackScene(props: { progress: Ref; active: Ref; reduced: boolean; className?: string }) {
  return (
    <Stage
      className={props.className}
      label="A 3D stack of four layers (data, API, interface and delivery), each circled by the tools used to build it. The layers separate as you scroll."
      camera={{ position: [8.3, 5.9, 8.3], fov: 30 }}
      shadowY={-2.25}
    >
      <Stack progress={props.progress} active={props.active} reduced={props.reduced} />
    </Stage>
  );
}
