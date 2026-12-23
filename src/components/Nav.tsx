"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";
import { useMode } from "./ModeProvider";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const { mode } = useMode();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  // Highlight the section in the middle of the screen
  useEffect(() => {
    // the FAQ has no menu link; watching it clears the highlight while it's being read
    const ids = [...links.map((l) => l.href.slice(1)), "faq"];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const top = document.getElementById("top");
    if (top) io.observe(top);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const cta = mode === "hire" ? { label: "Email me", href: `mailto:${profile.email}` } : { label: "Start a project", href: "#contact" };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink"
      >
        Skip to content
      </a>
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-14 max-w-[1320px] items-center justify-between rounded-full pl-3 pr-2 transition-all duration-500 ease-out-expo ${
          scrolled || open ? "border border-line/80 bg-paper/95 shadow-[0_8px_30px_-12px_rgb(15_26_46/0.25)] backdrop-blur-xl" : "border border-transparent"
        }`}
      >
        <a href="#top" className="group flex shrink-0 items-center gap-2.5 rounded-full pr-2" aria-label="Jai Ganesh T, back to top">
          <span className="wordmark grid h-9 w-9 place-items-center rounded-full bg-ink text-[0.95rem] text-on-ink transition-transform duration-500 ease-spring group-hover:rotate-[-8deg] group-hover:scale-105" style={{ letterSpacing: "-0.04em" }}>
            JG
          </span>
          <span className="hidden text-[0.95rem] font-semibold text-ink sm:block">Jai Ganesh T</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={current === l.href.slice(1) ? "true" : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.92rem] transition-colors duration-300 hover:bg-ink/5 hover:text-ink ${
                  current === l.href.slice(1) ? "bg-ink/[0.06] text-ink" : "text-slate"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5">
          <ThemeToggle />
          <a
            href={cta.href}
            className="hidden h-10 items-center rounded-full bg-ink px-5 text-[0.9rem] font-semibold text-on-ink transition-[background-color,color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-cobalt hover:text-on-cobalt sm:inline-flex"
          >
            {cta.label}
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-ink/5 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 block h-[1.5px] w-5 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 block h-[1.5px] w-5 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-auto mt-2 max-w-[1320px] rounded-3xl border border-line bg-paper/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
      >
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="display block rounded-2xl px-4 py-3 text-2xl font-bold text-ink hover:bg-ink/5">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={cta.href}
          onClick={() => setOpen(false)}
          className="mt-2 flex h-12 items-center justify-center rounded-full bg-ink font-semibold text-on-ink"
        >
          {cta.label}
        </a>
      </div>
    </header>
  );
}
