"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/content";
import { contactIcons } from "@/lib/contactIcons";

const whatsapp = contactIcons.find((c) => c.slug === "whatsapp")!;

// Round button fixed to the bottom-right corner. Tap it to see the number with WhatsApp and Call options.
export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Steps aside at the contact section, which already links to WhatsApp. Left on, it covers the form on phones
  // and the footer's "Back to top" on laptops.
  useEffect(() => {
    const el = document.getElementById("contact");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), { rootMargin: "0px 0px -15% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const waHref = `https://wa.me/${profile.phoneRaw}?text=${encodeURIComponent("Hi Jai, I saw your portfolio.")}`;

  return (
    <div
      ref={ref}
      className={`fixed bottom-5 right-5 z-[55] flex flex-col items-end gap-3 transition-[opacity,visibility] duration-300 sm:bottom-7 sm:right-7 ${
        atContact && !open ? "invisible opacity-0" : ""
      }`}
    >
      <div
        id="floating-contact-menu"
        className={`w-[min(17rem,calc(100vw-2.5rem))] origin-bottom-right rounded-2xl border border-line bg-surface p-3 shadow-[0_30px_60px_-25px_rgb(var(--shadow-rgb)/0.55)] transition-[opacity,transform] duration-300 ease-out-expo ${
          open ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <p className="px-1 text-xs text-mist">Talk to Jai directly</p>
        <p className="px-1 pt-0.5 text-lg font-bold tracking-tight text-ink">{profile.phone}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#0d8549] px-3 py-2.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] active:scale-95"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              <path d={whatsapp.path} />
            </svg>
            WhatsApp
          </a>
          <a
            href={`tel:+${profile.phoneRaw}`}
            tabIndex={open ? 0 : -1}
            className="flex items-center justify-center gap-2 rounded-xl bg-ink px-3 py-2.5 text-sm font-semibold text-on-ink transition-transform duration-200 hover:scale-[1.03] active:scale-95"
          >
            <PhoneIcon className="h-4 w-4" />
            Call
          </a>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="floating-contact-menu"
        aria-label={open ? "Close contact options" : `Contact Jai: ${profile.phone}`}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#0d8549] text-white shadow-[0_18px_40px_-12px_rgba(13,133,73,0.6)] transition-transform duration-300 ease-out-expo hover:scale-105 active:scale-95"
      >
        {!open && <span className="absolute inset-0 animate-ping rounded-full [animation-iteration-count:3] bg-[#0d8549] opacity-30 motion-reduce:hidden" aria-hidden />}
        <span className={`relative transition-transform duration-300 ${open ? "rotate-90" : ""}`} aria-hidden>
          {open ? (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
              <path d={whatsapp.path} />
            </svg>
          )}
        </span>
      </button>
    </div>
  );
}

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}
