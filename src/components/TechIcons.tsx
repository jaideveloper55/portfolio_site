"use client";

import { isInkBrand as isInk, techStack, type Tech } from "@/lib/techStack";

export function TechIcon({ tech, className = "h-5 w-5" }: { tech: Tech; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 ${isInk(tech.hex) ? "text-ink" : ""} ${className}`} fill={isInk(tech.hex) ? "currentColor" : tech.hex}>
      <path d={tech.path} />
    </svg>
  );
}

/** Icon + name pill. */
export function TechPill({ tech, size = "md" }: { tech: Tech; size?: "sm" | "md" }) {
  const sm = size === "sm";
  return (
    <span
      className={`inline-flex items-center rounded-full border border-line bg-surface font-medium text-ink-2 transition-[border-color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-ink/20 ${
        sm ? "gap-1.5 px-2.5 py-1 text-[0.78rem]" : "gap-2 px-3 py-1.5 text-[0.85rem]"
      }`}
    >
      <TechIcon tech={tech} className={sm ? "h-3.5 w-3.5" : "h-4 w-4"} />
      {tech.name}
    </span>
  );
}

/** A row of pills for one layer of the stack. */
export function TechRow({ techs, size = "sm", className = "" }: { techs: Tech[]; size?: "sm" | "md"; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="Tools used">
      {techs.map((t) => (
        <li key={t.slug}>
          <TechPill tech={t} size={size} />
        </li>
      ))}
    </ul>
  );
}

/**
 * Endless, gently scrolling strip of the whole stack. Pauses on hover.
 * With reduced motion it is a plain wrapped list (handled in globals.css).
 */
export function TechMarquee({ className = "" }: { className?: string }) {
  return (
    <div className={`marquee ${className}`}>
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-label={copy === 0 ? "Tech stack" : undefined}
            aria-hidden={copy === 1 || undefined}
            className={`marquee-copy flex shrink-0 gap-2 ${copy === 1 ? "marquee-dupe" : ""}`}
          >
            {techStack.map((t) => (
              <li key={t.slug}>
                <TechPill tech={t} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
