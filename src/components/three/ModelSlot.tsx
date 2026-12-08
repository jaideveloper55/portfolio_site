"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, PresentationControls } from "@react-three/drei";
import { MathUtils, type Group } from "three";
import Stage from "./Stage";
import { ReactAtom } from "./tech";
import { Envelope } from "./envelope";
import { TsStack } from "./tsStack";

export type TechModel = "react" | "typescript" | "envelope";

function Model({ name, reduced }: { name: TechModel; reduced: boolean }) {
  if (name === "react") return <ReactAtom reduced={reduced} />;
  if (name === "typescript") return <TsStack reduced={reduced} />;
  return <Envelope reduced={reduced} />;
}

/** Grows a touch and leans toward the pointer while hovered. */
function Hover({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const ref = useRef<Group>(null);
  const [hot, setHot] = useState(false);
  useFrame((state, dt) => {
    const g = ref.current;
    if (!g) return;
    const s = MathUtils.damp(g.scale.x, hot && !reduced ? 1.07 : 1, 6, dt);
    g.scale.setScalar(s);
    if (reduced) return;
    g.rotation.y = MathUtils.damp(g.rotation.y, state.pointer.x * 0.25, 3, dt);
    g.rotation.x = MathUtils.damp(g.rotation.x, -state.pointer.y * 0.12, 3, dt);
  });
  return (
    <group ref={ref} onPointerOver={() => setHot(true)} onPointerOut={() => setHot(false)}>
      {children}
    </group>
  );
}

/** A tech-stack model on its own little stage. Drag to spin it; it springs back. */
export default function ModelSlot({
  model,
  label,
  reduced,
  className,
  camera,
}: {
  model: TechModel;
  label: string;
  reduced: boolean;
  className?: string;
  camera?: { position: [number, number, number]; fov?: number };
}) {
  const content = (
    <Hover reduced={reduced}>
      <Model name={model} reduced={reduced} />
    </Hover>
  );
  return (
    <Stage className={className} label={label} camera={camera ?? { position: [0, 1.2, 6.5], fov: 32 }}>
      <PresentationControls global={false} cursor snap speed={1.4} polar={[-0.25, 0.3]} azimuth={[-1.1, 1.1]}>
        {reduced ? content : <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.55}>{content}</Float>}
      </PresentationControls>
    </Stage>
  );
}
