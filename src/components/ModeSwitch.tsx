"use client";

import { useEffect, useRef, useState } from "react";
import { useMode } from "./ModeProvider";
import type { Mode } from "@/lib/content";

// `short` is shown on very narrow phones so both options stay on one line
const options: { value: Mode; label: string; short: string }[] = [
  { value: "hire", label: "I'm a recruiter", short: "Recruiter" },
  { value: "project", label: "I need something built", short: "Need something built" },
];

/** Segmented control: tailors the pitch for recruiters or clients. */
export default function ModeSwitch() {
  const { mode, setMode } = useMode();
  const idx = options.findIndex((o) => o.value === mode);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    const el = btns.current[idx];
    if (!el) return;
    const measure = () => setPill({ left: el.offsetLeft, width: el.offsetWidth });
    measure();
    const ro = new ResizeObserver(measure);
    btns.current.forEach((b) => b && ro.observe(b));
    return () => ro.disconnect();
  }, [idx]);

  return (
    <div
      role="radiogroup"
      aria-label="What brings you here?"
      className="relative inline-flex max-w-full rounded-full border border-line bg-surface p-1 shadow-[0_1px_2px_rgb(var(--shadow-rgb)/0.06)]"
      onKeyDown={(e) => {
        if (["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) {
          e.preventDefault();
          const nextIdx = (idx + 1) % options.length;
          setMode(options[nextIdx].value);
          btns.current[nextIdx]?.focus();
        }
      }}
    >
      {pill && (
        <span
          aria-hidden
          className="absolute inset-y-1 rounded-full bg-ink transition-[left,width] duration-500 ease-out-expo"
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {options.map((o, i) => {
        const on = o.value === mode;
        return (
          <button
            key={o.value}
            ref={(el) => void (btns.current[i] = el)}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => setMode(o.value)}
            className={`relative z-10 h-10 whitespace-nowrap rounded-full px-3 text-[0.875rem] font-medium transition-colors duration-300 min-[400px]:px-4 min-[400px]:text-[0.92rem] sm:px-5 ${
              on ? (pill ? "text-on-ink" : "bg-ink text-on-ink") : "text-slate hover:text-ink"
            }`}
          >
            <span className="min-[400px]:hidden">{o.short}</span>
            <span className="hidden min-[400px]:inline">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
