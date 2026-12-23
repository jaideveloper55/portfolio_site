"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Phones: keeps the remaining projects behind a button so the page stays short.
 * From md up everything is always shown. The projects are in the HTML either way.
 */
export default function MoreProjects({ count, children }: { count: number; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    // The button is gone now, so hand focus to the first project it revealed
    list.current?.focus({ preventScroll: true });
    // Everything below just moved, so scroll-driven motion has to re-measure
    ScrollTrigger.refresh();
  }, [open]);

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex min-h-12 w-full items-center justify-center rounded-full border border-ink/15 bg-surface/60 px-6 text-[0.95rem] font-semibold text-ink transition-colors duration-300 hover:border-ink/40 md:hidden"
        >
          Show {count} more projects
        </button>
      )}
      <div ref={list} tabIndex={-1} role="group" aria-label="More projects" className={`space-y-6 outline-none ${open ? "" : "max-md:hidden"}`}>
        {children}
      </div>
    </>
  );
}
