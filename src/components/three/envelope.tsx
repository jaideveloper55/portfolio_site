"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, Line, RoundedBox } from "@react-three/drei";
import { CanvasTexture, DoubleSide, ExtrudeGeometry, MathUtils, SRGBColorSpace, Shape, ShapeGeometry, type Group, type Sprite } from "three";
import { contactIcons } from "@/lib/contactIcons";
import { useTheme } from "@/lib/theme";
import { techSprite } from "./techSprites";

/*
 * Contact section: an envelope that opens on a loop. The flap lifts, a
 * "Hi Jai" letter slides out and back, the flap closes and the envelope hops,
 * as if it has just been sent. Email, WhatsApp, LinkedIn and GitHub orbit it;
 * hover one for its name, click it to open that channel.
 */

const W = 2.4;
const H = 1.6;
const FLAP_H = H * 0.62;
const CYCLE = 7;
const R = 2.15;

const seg = (t: number, a: number, b: number) => MathUtils.smootherstep(t, a, b);

const palette = (dark: boolean) =>
  dark
    ? { paper: "#f6f4ee", flap: "#ebe8df", glow: 0.22, fold: "#a9a49a", lining: "#4b47a8", accent: "#8b88f8", ink: "#16181d", ring: "#f1f1ef" }
    : { paper: "#ffffff", flap: "#f3f1ec", glow: 0.16, fold: "#b9b5ac", lining: "#c9c5fa", accent: "#4f46e5", ink: "#16181d", ring: "#16181d" };

let letterTex: CanvasTexture | null = null;
function letterTexture() {
  if (letterTex) return letterTex;
  const cv = document.createElement("canvas");
  cv.width = 640;
  cv.height = 440;
  const ctx = cv.getContext("2d")!;
  const font = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = "#fbf8f1";
  ctx.fillRect(0, 0, 640, 440);
  ctx.fillStyle = "#16181d";
  ctx.font = `italic 700 64px Georgia, "Times New Roman", serif`;
  ctx.fillText("Hi Jai,", 56, 110);
  ctx.fillStyle = "rgba(22,24,29,0.16)";
  [420, 480, 360].forEach((w, i) => {
    ctx.beginPath();
    ctx.roundRect(56, 160 + i * 52, w, 18, 9);
    ctx.fill();
  });
  ctx.fillStyle = "#4f46e5";
  ctx.beginPath();
  ctx.roundRect(56, 336, 230, 52, 26);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = `600 26px ${font}`;
  ctx.fillText("Let's build it", 84, 371);
  letterTex = new CanvasTexture(cv);
  letterTex.colorSpace = SRGBColorSpace;
  letterTex.anisotropy = 8;
  return letterTex;
}

let sealTex: CanvasTexture | null = null;
function sealTexture() {
  if (sealTex) return sealTex;
  const cv = document.createElement("canvas");
  cv.width = cv.height = 256;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.font = '800 112px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("JG", 128, 136);
  sealTex = new CanvasTexture(cv);
  sealTex.colorSpace = SRGBColorSpace;
  return sealTex;
}

function useShapes() {
  return useMemo(() => {
    const bevel = { bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 };
    // front pocket with the V cut at the top
    const pocket = new Shape();
    pocket.moveTo(-W / 2, -H / 2);
    pocket.lineTo(W / 2, -H / 2);
    pocket.lineTo(W / 2, H / 2 - 0.12);
    pocket.lineTo(0, -0.08);
    pocket.lineTo(-W / 2, H / 2 - 0.12);
    pocket.closePath();
    // flap hangs down from its hinge at y = 0
    const flap = new Shape();
    flap.moveTo(-W / 2, 0);
    flap.lineTo(W / 2, 0);
    flap.lineTo(0.12, -FLAP_H + 0.06);
    flap.quadraticCurveTo(0, -FLAP_H, -0.12, -FLAP_H + 0.06);
    flap.closePath();
    return {
      pocket: new ExtrudeGeometry(pocket, { depth: 0.03, ...bevel }),
      flap: new ExtrudeGeometry(flap, { depth: 0.025, ...bevel }),
      flapLining: (() => {
        const l = new Shape();
        l.moveTo(-W / 2 + 0.1, -0.04);
        l.lineTo(W / 2 - 0.1, -0.04);
        l.lineTo(0, -FLAP_H + 0.16);
        l.closePath();
        return new ShapeGeometry(l);
      })(),
    };
  }, []);
}

const CIRCLE = Array.from({ length: 97 }, (_, i) => {
  const a = (i / 96) * Math.PI * 2;
  return [Math.cos(a) * R, 0, Math.sin(a) * R] as [number, number, number];
});

function Channels({ reduced, dark }: { reduced: boolean; dark: boolean }) {
  const spin = useRef<Group>(null);
  const sprites = useRef<(Sprite | null)[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  const textures = useMemo(() => contactIcons.map((c) => techSprite(c, dark)), [dark]);

  useFrame((state, dt) => {
    if (spin.current && !reduced) spin.current.rotation.y += dt * 0.28 * (hover !== null ? 0.1 : 1);
    const intro = reduced ? 1 : MathUtils.smoothstep(state.clock.elapsedTime, 0.4, 1.4);
    sprites.current.forEach((sp, k) => {
      if (!sp) return;
      const s = MathUtils.damp(sp.scale.x, 0.62 * (hover === k ? 1.22 : 1) * intro + 0.0001, 9, dt);
      sp.scale.set(s, s, 1);
    });
  });

  return (
    <group rotation={[0.32, 0, 0.1]} position={[0, 0.25, 0]}>
      <Line points={CIRCLE} color={palette(dark).ring} lineWidth={1} transparent opacity={dark ? 0.16 : 0.12} />
      <group ref={spin}>
        {contactIcons.map((c, k) => {
          const a = (k / contactIcons.length) * Math.PI * 2 + 0.4;
          return (
            <group key={c.slug} position={[Math.cos(a) * R, 0, Math.sin(a) * R]}>
              <sprite
                ref={(el) => void (sprites.current[k] = el)}
                scale={[0.0001, 0.0001, 1]}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHover(k);
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  setHover(null);
                  document.body.style.cursor = "";
                }}
                onClick={(e) => {
                  if (e.delta > 6) return; // that was a drag, not a click
                  e.stopPropagation();
                  if (c.href.startsWith("mailto:")) window.location.href = c.href;
                  else window.open(c.href, "_blank", "noopener,noreferrer");
                }}
              >
                <spriteMaterial map={textures[k]} transparent depthWrite={false} toneMapped={false} />
              </sprite>
              {hover === k && (
                <Html position={[0, 0.55, 0]} center zIndexRange={[40, 0]} style={{ pointerEvents: "none" }}>
                  <span className="block whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[0.72rem] font-medium text-on-ink shadow-lg">
                    {c.name} ↗
                  </span>
                </Html>
              )}
            </group>
          );
        })}
      </group>
    </group>
  );
}

export function Envelope({ reduced }: { reduced: boolean }) {
  const dark = useTheme() === "dark";
  const c = palette(dark);
  const viewport = useThree((s) => s.viewport);
  const fit = Math.min(1.05, viewport.width / 5.2, viewport.height / 4.1);
  const { pocket, flap, flapLining } = useShapes();
  const letter = useMemo(() => letterTexture(), []);
  const seal = useMemo(() => sealTexture(), []);

  const body = useRef<Group>(null);
  const flapRef = useRef<Group>(null);
  const letterRef = useRef<Group>(null);
  const clock = useRef(0);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    clock.current += dt;
    const t = reduced ? 3.5 : clock.current % CYCLE;

    const open = seg(t, 1, 1.9) * (1 - seg(t, 5.8, 6.6));
    const out = seg(t, 1.9, 3.1) * (1 - seg(t, 4.8, 5.8));
    const hop = reduced ? 0 : Math.sin(Math.PI * MathUtils.clamp((t - 6.6) / 0.4, 0, 1)) * 0.18;

    if (flapRef.current) {
      flapRef.current.rotation.x = -Math.PI * 1.05 * open; // just past upright, so it leans back behind the letter
      // once it is past upright it tucks behind the letter, like a real flap
      flapRef.current.position.z = MathUtils.lerp(0.075, -0.075, seg(open, 0.5, 0.75));
    }
    if (letterRef.current) {
      letterRef.current.position.y = -0.06 + out * 0.98 + (reduced ? 0 : Math.sin(clock.current * 2) * 0.02 * out);
    }
    if (body.current) {
      body.current.position.y = -0.35 + hop;
      body.current.rotation.z = reduced ? 0 : Math.sin(clock.current * 0.7) * 0.03 - hop * 0.15;
      body.current.rotation.y = reduced ? -0.22 : -0.22 + Math.sin(clock.current * 0.45) * 0.12;
    }
  });

  return (
    <group scale={fit}>
      <group ref={body} rotation={[-0.08, -0.22, 0]}>
        {/* back panel with a coloured lining */}
        <RoundedBox args={[W, H, 0.05]} radius={0.04} smoothness={4} position={[0, 0, -0.1]}>
          <meshPhysicalMaterial color={c.paper} emissive={c.paper} emissiveIntensity={c.glow} roughness={0.6} clearcoat={0.2} />
        </RoundedBox>
        <mesh position={[0, 0, -0.072]}>
          <planeGeometry args={[W - 0.08, H - 0.08]} />
          <meshStandardMaterial color={c.lining} roughness={0.8} />
        </mesh>

        {/* the letter, slides between back and pocket */}
        <group ref={letterRef} position={[0, -0.06, -0.035]}>
          <RoundedBox args={[W - 0.28, H - 0.18, 0.015]} radius={0.006} smoothness={2}>
            <meshStandardMaterial color="#fbf8f1" roughness={0.9} />
          </RoundedBox>
          <mesh position={[0, 0, 0.009]}>
            <planeGeometry args={[W - 0.3, H - 0.2]} />
            <meshStandardMaterial map={letter} roughness={0.9} />
          </mesh>
        </group>

        {/* front pocket */}
        <mesh geometry={pocket} position={[0, 0, 0.0]}>
          <meshPhysicalMaterial color={c.paper} emissive={c.paper} emissiveIntensity={c.glow} roughness={0.55} clearcoat={0.3} />
        </mesh>
        {/* the bottom flap's fold lines, like a real envelope */}
        <Line
          points={[
            [-W / 2 + 0.03, -H / 2 + 0.03, 0.044],
            [0, -0.2, 0.044],
            [W / 2 - 0.03, -H / 2 + 0.03, 0.044],
          ]}
          color={c.fold}
          lineWidth={1.2}
          transparent
          opacity={0.7}
        />

        {/* flap, hinged on the top edge, with a JG wax seal */}
        <group ref={flapRef} position={[0, H / 2 - 0.01, 0.075]}>
          <mesh geometry={flap}>
            <meshPhysicalMaterial color={c.flap} emissive={c.flap} emissiveIntensity={c.glow} roughness={0.55} clearcoat={0.3} />
          </mesh>
          {/* lining on the inside of the flap, seen once it opens */}
          <mesh geometry={flapLining} position={[0, 0, -0.016]}>
            <meshStandardMaterial color={c.lining} roughness={0.8} side={DoubleSide} />
          </mesh>
          <group position={[0, -FLAP_H + 0.2, 0.05]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.17, 0.17, 0.04, 40]} />
              <meshPhysicalMaterial color={c.accent} roughness={0.35} clearcoat={0.8} />
            </mesh>
            <mesh position={[0, 0, 0.022]}>
              <planeGeometry args={[0.26, 0.26]} />
              <meshBasicMaterial map={seal} transparent toneMapped={false} />
            </mesh>
          </group>
        </group>
      </group>

      <Channels reduced={reduced} dark={dark} />
    </group>
  );
}
