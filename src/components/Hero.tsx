"use client";

import dynamic from "next/dynamic";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { facts, heroCopy, layers, profile, type Mode } from "@/lib/content";
import { useMode } from "./ModeProvider";
import { useReducedMotion } from "@/lib/hooks";
import ModeSwitch from "./ModeSwitch";
import WhenNear from "./WhenNear";
import { ButtonLink } from "./ui";
import { TechMarquee, TechRow } from "./TechIcons";
import { techByLayer } from "@/lib/techStack";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Where the hero pins and plays as you scroll: wide enough for two columns and tall enough to show the whole intro.
// Anywhere smaller the page just scrolls, so nothing can end up cut off. Same query as .only-pinned in globals.css.
const PINNED = "(min-width: 64em) and (min-height: 40em) and (prefers-reduced-motion: no-preference)";

const StackScene = dynamic(() => import("./three/StackScene"), { ssr: false });

const usedIn: Record<string, string> = {
  data: "CRM, ERP",
  api: "CRM, ERP",
  interface: "CRM, ERP, PathMetrics",
  delivery: "CRM, marketing site",
};

// What the headline cycles through, tuned to who is reading.
// Every phrase has to read well before "from database to deployed."
const rotating: Record<Mode, string[]> = {
  hire: ["the whole product", "web apps", "CRMs and ERPs", "admin portals"],
  project: ["the whole product", "CRMs", "ERPs with billing", "admin portals", "web apps"],
};

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** One phrase at a time slides up into place; the box eases to each phrase's width. */
function Rotator({ words, reduced }: { words: string[]; reduced: boolean }) {
  const [i, setI] = useState(0);
  const box = useRef<HTMLSpanElement>(null);
  const items = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % words.length), 2600);
    return () => window.clearInterval(id);
  }, [reduced, words.length]);

  useIsoLayoutEffect(() => {
    const el = items.current[i];
    const b = box.current;
    if (!el || !b) return;
    const fit = () => {
      b.style.width = `${el.offsetWidth}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [i]);

  const n = words.length;
  return (
    <span
      ref={box}
      aria-hidden
      className="relative inline-block whitespace-nowrap text-cobalt transition-[width] duration-500 ease-out-expo [clip-path:inset(0_-4px)]"
      style={{ width: `${words[0].length * 0.58}em` }}
    >
      {/* in-flow copy keeps the phrase on the text baseline */}
      <span className="invisible">{words[i]}</span>
      {words.map((w, k) => {
        const state = k === i ? "now" : (k - i + n) % n === n - 1 ? "past" : "next";
        return (
          <span
            key={w}
            ref={(el) => void (items.current[k] = el)}
            className={`absolute left-0 top-0 whitespace-nowrap transition-[transform,opacity] duration-700 ease-out-expo ${
              state === "now" ? "translate-y-0 opacity-100" : state === "past" ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"
            }`}
          >
            {w}
          </span>
        );
      })}
    </span>
  );
}

export default function Hero() {
  const { mode } = useMode();
  const reduced = useReducedMotion();
  const copy = heroCopy[mode];

  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const active = useRef(-1);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // One orchestrated entrance: the name rises letter by letter while everything else settles in.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // On a slow connection the text has been readable for a while by now. Hiding it just to animate it in looks like a flicker.
        const painted = performance.getEntriesByName("first-contentful-paint")[0]?.startTime;
        if (painted !== undefined && performance.now() - painted > 500) return;
        const split = SplitText.create(".hero-name", { type: "chars", mask: "chars" });
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(".hero-fade", { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.06 }, 0.1)
          // the intro text only slides: hiding it would delay the page's largest paint
          .from(".hero-rise", { y: 16, duration: 0.9 }, 0.3)
          .from(split.chars, { yPercent: 110, duration: 1, stagger: 0.03 }, 0.2)
          .from(".hero-stage", { autoAlpha: 0, scale: 0.94, duration: 1.4 }, 0.1);
        return () => split.revert();
      });

      // Desktop: pin the hero and take the stack apart layer by layer.
      mm.add(PINNED, () => {
        const steps = gsap.utils.toArray<HTMLElement>(".layer-step");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: 0.6,
            onUpdate: (self) => {
              const p = self.progress;
              progress.current = p;
              active.current = p < 0.24 ? -1 : Math.min(3, Math.floor((p - 0.24) / 0.19));
            },
          },
        });
        tl.to(".hero-intro", { autoAlpha: 0, y: -40, duration: 0.12, ease: "none" }, 0.1);
        tl.to(".scroll-hint", { autoAlpha: 0, duration: 0.05 }, 0.02);
        steps.forEach((el, i) => {
          const at = 0.24 + i * 0.19;
          tl.fromTo(el, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: "power2.out" }, at);
          if (i < steps.length - 1) tl.to(el, { autoAlpha: 0, y: -40, duration: 0.06, ease: "power2.in" }, at + 0.15);
        });
        tl.to({}, { duration: 0.01 }, 0.99);
        return () => {
          progress.current = 0;
          active.current = -1;
        };
      });
    },
    { scope: root },
  );

  // Crossfade the lede when the reader switches mode
  const shownMode = useRef(mode);
  useGSAP(
    () => {
      if (shownMode.current === mode) return; // nothing to crossfade on first load
      shownMode.current = mode;
      if (reduced) return;
      gsap.fromTo(".hero-lede", { autoAlpha: 0.2, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" });
    },
    { dependencies: [mode], scope: root },
  );

  return (
    <section ref={root} id="top" aria-label="Introduction" className="relative overflow-hidden bg-paper">
      <div className="relative mx-auto grid min-h-dvh max-w-[1320px] grid-cols-1 items-center gap-4 px-5 pb-10 pt-24 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-10 lg:pb-6 lg:pt-20">
        {/* Left column: intro, then (desktop) the four layer steps occupy the same space.
            `short:` tightens the spacing on low laptop screens so the stats row stays on screen. */}
        <div className="relative lg:min-h-[540px] lg:self-stretch lg:py-8 short:min-h-0 short:py-0">
          <div className="hero-intro relative z-10 flex h-full flex-col justify-center">
            <p className="hero-fade inline-flex items-center gap-2 self-start whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1 text-[0.8rem] text-slate">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
              </span>
              <span className="sm:hidden">Open to roles and freelance work</span>
              <span className="hidden sm:inline">Open to full-time roles and freelance projects</span>
            </p>

            <h1 className="sr-only">
              {profile.name}, {profile.role}, in {profile.location}. I build the whole product, from database to deployed.
            </h1>
            <p aria-hidden className="hero-fade mt-7 text-[1.05rem] font-medium text-slate short:hidden">
              Hi, I&apos;m
            </p>
            <p
              aria-hidden
              className="hero-name wordmark mt-1 whitespace-nowrap text-[clamp(2.6rem,3.4vw+1rem,4.25rem)] text-ink short:mt-4 short:text-[3rem]"
            >
              Jai Ganesh
            </p>
            {/* One line, with a smaller size where the column is narrow. On phones the city gets its own line. */}
            <p aria-hidden className="hero-fade mt-2 text-[0.95rem] font-medium text-slate sm:text-[1.05rem] lg:text-[0.95rem] xl:text-[1.05rem] short:mt-1">
              {profile.role}
              <span className="max-sm:hidden"> · </span>
              <span className="max-sm:block">{profile.location}</span>
            </p>
            <p aria-hidden className="hero-fade display mt-3 text-[clamp(1.2rem,0.9vw+0.9rem,1.75rem)] font-semibold leading-[1.3] text-ink-2 short:mt-2">
              I build <Rotator key={mode} words={rotating[mode]} reduced={reduced} />
              <br />
              from database to deployed.
            </p>

            <div className="hero-fade mt-7 short:mt-4">
              <ModeSwitch />
            </div>

            <p className="hero-rise mt-4 max-w-[50ch] text-[1rem] leading-relaxed text-slate sm:text-[1.05rem] short:mt-3 short:text-[1rem]" aria-live="polite">
              <span className="hero-lede block">{copy.lede}</span>
            </p>

            <div className="hero-fade mt-6 flex flex-wrap gap-3 short:mt-4">
              <ButtonLink href={copy.primary.href} variant="solid" download={copy.primary.href.endsWith(".pdf") || undefined}>
                {copy.primary.label}
              </ButtonLink>
              <ButtonLink href={copy.secondary.href} variant="ghost">
                {copy.secondary.label}
              </ButtonLink>
            </div>

            <dl className="hero-fade mt-8 grid max-w-lg grid-cols-3 divide-x divide-line border-t border-line pt-4 short:mt-4 short:pt-3">
              {facts.map((f) => (
                <div key={f.label} className="px-4 first:pl-0">
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="display text-[1.4rem] font-bold text-ink sm:text-[1.6rem]">{f.value}</dd>
                  <dd className="mt-1 text-[0.78rem] leading-snug text-slate">{f.label}</dd>
                </div>
              ))}
            </dl>

            {/* Phones and tablets: the whole stack as a scrolling strip */}
            <div className="hero-fade mt-8 lg:hidden">
              <p className="mb-3 text-sm text-mist">Tools I ship with</p>
              <TechMarquee />
            </div>
          </div>

          {/* Desktop pinned steps */}
          <ol className="only-pinned pointer-events-none absolute inset-0 z-0" aria-label="How I build a product">
            {layers.map((l, i) => (
              <li key={l.key} className="layer-step invisible absolute inset-0 flex flex-col justify-center opacity-0">
                <p className="text-sm font-medium text-cobalt">
                  Layer {i + 1} of {layers.length}
                </p>
                <h2 className="display mt-2 text-[clamp(2.2rem,2.2vw+1.2rem,3.4rem)] font-bold text-ink">
                  {l.name}
                </h2>
                <p className="mt-4 max-w-[44ch] text-[1.05rem] text-slate">{l.detail}</p>
                <TechRow techs={techByLayer(l.key)} size="md" className="mt-5" />
                <p className="mt-5 text-sm text-mist">Used in: {usedIn[l.key]}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Right column: 3D stack with each layer's tools orbiting it. Runs into the side padding so the orbits have room. */}
        <div className="hero-stage relative h-[46vh] min-h-[340px] lg:-ml-4 lg:-mr-8 lg:h-[min(80vh,740px)]">
          <WhenNear className="absolute inset-0" margin="0px">
            <StackScene className="absolute inset-0" progress={progress} active={active} reduced={reduced} />
          </WhenNear>
        </div>
      </div>

      {/* Centred on the page, or under the stack on narrower laptops, where the stats row reaches the middle */}
      <div className="scroll-hint only-pinned pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 text-center text-[0.8rem] text-mist max-xl:left-[74%]">
        Scroll to take it apart
        <span className="mx-auto mt-2 block h-7 w-px overflow-hidden bg-line">
          <span className="block h-1/2 w-px animate-[drip_1.8s_ease-in-out_infinite] bg-cobalt" />
        </span>
      </div>

      {/* Wherever the hero doesn't pin: the same story as a plain list */}
      <div className="only-static mx-auto max-w-[1320px] px-5 pb-16 sm:px-8">
        <h2 className="display text-[1.75rem] font-bold text-ink">How I build</h2>
        <ol className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {layers.map((l, i) => (
            <li key={l.key} className="bg-surface p-5">
              <p className="text-sm text-cobalt">Layer {i + 1}</p>
              <h3 className="display mt-1 text-[1.4rem] font-bold text-ink">{l.name}</h3>
              <p className="mt-2 text-[0.95rem] text-slate">{l.detail}</p>
              <TechRow techs={techByLayer(l.key)} className="mt-4" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
