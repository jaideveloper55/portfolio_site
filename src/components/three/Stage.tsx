"use client";

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useInView } from "@/lib/hooks";
import { useTheme } from "@/lib/theme";

type Props = {
  children: React.ReactNode;
  className?: string;
  label: string;
  camera?: { position: [number, number, number]; fov?: number };
  shadowY?: number;
};

/**
 * Shared canvas: studio lighting built from Lightformers (no HDR download),
 * soft contact shadow, a cool rim light in dark mode, rendering paused off-screen.
 */
export default function Stage({ children, className, label, camera, shadowY = -1.6 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const dark = useTheme() === "dark";

  return (
    <div ref={ref} className={`min-w-0 [contain:inline-size] ${className ?? ""}`} role="img" aria-label={label}>
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: camera?.position ?? [5, 4, 6], fov: camera?.fov ?? 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ touchAction: "pan-y" }}
      >
        <ambientLight intensity={dark ? 0.35 : 0.55} />
        <directionalLight position={[4, 8, 5]} intensity={dark ? 1.1 : 1.4} />
        <directionalLight position={[-6, 3, -4]} intensity={dark ? 0.7 : 0.35} color="#e8e6ff" />
        <Environment key={dark ? "env-d" : "env-l"} resolution={256} frames={1}>
          <Lightformer form="rect" intensity={dark ? 1.6 : 2.2} position={[0, 5, -6]} scale={[10, 4, 1]} />
          <Lightformer form="rect" intensity={1.2} color="#e8e6ff" position={[-6, 2, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
          <Lightformer form="ring" intensity={1.6} color="#ffffff" position={[5, 3, 4]} scale={3} />
        </Environment>
        <Suspense fallback={null}>{children}</Suspense>
        <ContactShadows
          key={dark ? "shadow-d" : "shadow-l"}
          position={[0, shadowY, 0]}
          opacity={dark ? 0.55 : 0.28}
          scale={12}
          blur={2.6}
          far={5}
          color={dark ? "#000000" : "#16181d"}
          frames={inView ? Infinity : 1}
        />
      </Canvas>
    </div>
  );
}
