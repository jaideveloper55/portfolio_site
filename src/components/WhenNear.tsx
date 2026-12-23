"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Renders its children only once this box comes within `margin` of the screen, then keeps them.
 * The 3D scenes sit in here so nobody downloads three.js or starts a canvas they haven't reached.
 * Give the box its size through `className` so nothing jumps when the scene arrives.
 */
export default function WhenNear({ children, className, margin = "500px" }: { children: React.ReactNode; className?: string; margin?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);

  return (
    <div ref={ref} className={className}>
      {near && children}
    </div>
  );
}
