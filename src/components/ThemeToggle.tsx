"use client";

import { useEffect, useId } from "react";
import { setTheme, storedTheme, useTheme } from "@/lib/theme";

/** Sun ⇄ moon toggle. Follows the OS setting until the reader picks a theme. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const dark = theme === "dark";
  const maskId = `moon-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!storedTheme()) setTheme(mq.matches ? "dark" : "light", undefined, false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTheme(dark ? "light" : "dark", { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      className={`group grid h-10 w-10 place-items-center rounded-full text-ink transition-colors duration-300 hover:bg-ink/5 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-[1.2rem] w-[1.2rem] overflow-visible" aria-hidden>
        <mask id={maskId}>
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <circle
            r="7"
            fill="black"
            className="transition-[cx,cy] duration-500 ease-out-expo"
            style={{ cx: dark ? 17 : 30, cy: dark ? 7 : 0 }}
          />
        </mask>
        <circle
          cx="12"
          cy="12"
          fill="currentColor"
          mask={`url(#${maskId})`}
          className="transition-[r] duration-500 ease-out-expo"
          style={{ r: dark ? 8.5 : 5 }}
        />
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="origin-center transition-[transform,opacity] duration-500 ease-out-expo"
          style={{ transform: dark ? "rotate(-90deg) scale(0.4)" : "rotate(0deg) scale(1)", opacity: dark ? 0 : 1, transformBox: "fill-box" }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const rad = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1={12 + Math.cos(rad) * 8}
                y1={12 + Math.sin(rad) * 8}
                x2={12 + Math.cos(rad) * 10}
                y2={12 + Math.sin(rad) * 10}
              />
            );
          })}
        </g>
      </svg>
    </button>
  );
}
