"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { experience, profile, skills } from "@/lib/content";
import { useReducedMotion } from "@/lib/hooks";
import { ButtonLink, SectionHeading } from "./ui";
import WhenNear from "./WhenNear";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ModelSlot = dynamic(() => import("./three/ModelSlot"), { ssr: false });

export default function Experience() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);

  // The timeline rule fills as you read down it; each dot lights up the moment the line reaches it,
  // a soft light keeps running down the filled part, and the role you're reading gently pulses.
  useGSAP(
    () => {
      const list = root.current?.querySelector<HTMLElement>(".tl-list");
      const wrap = root.current?.querySelector<HTMLElement>(".tl-comet-wrap");
      const items = gsap.utils.toArray<HTMLElement>(".tl-item");
      if (!list) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let lastOn = -1;
        gsap.fromTo(
          ".tl-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 60%", scrub: 0.4 },
            onUpdate() {
              const p = this.progress();
              wrap?.style.setProperty("--p", p.toFixed(4));
              const lineH = list.offsetHeight - 16; // the rule is inset 8px top and bottom
              let on = -1;
              items.forEach((li, i) => {
                const reached = p * lineH >= li.offsetTop + 6;
                li.classList.toggle("tl-on", reached);
                if (reached) on = i;
              });
              if (on !== lastOn) {
                items.forEach((li, i) => li.classList.toggle("tl-current", i === on));
                lastOn = on;
              }
            },
          },
        );
        return () => items.forEach((li) => li.classList.remove("tl-on", "tl-current"));
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        items.forEach((li) => li.classList.add("tl-on"));
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="experience" aria-labelledby="exp-title" className="relative scroll-mt-20 bg-paper py-14 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
          <SectionHeading
            id="exp-title"
            kicker="For recruiters"
            title="Experience"
            lede="Nearly three years in a product team, then sole developer on a live business system. Comfortable owning a codebase, and comfortable in sprints with code review."
          />
          <div data-reveal>
            <WhenNear className="h-[240px] sm:h-[380px]">
              <ModelSlot
                model="typescript"
                label="3D TypeScript block circled by two orbits of tools: React, Next.js, Tailwind CSS, TanStack Query and JavaScript on one; NestJS, Node.js, PostgreSQL, Prisma, Git and GitHub Actions on the other"
                className="h-full cursor-grab active:cursor-grabbing"
                reduced={reduced}
                camera={{ position: [0, 0.3, 7], fov: 32 }}
              />
            </WhenNear>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <ol className="tl-list relative">
            <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line" />
            <span aria-hidden className="tl-fill absolute bottom-2 left-[6.5px] top-2 w-[2px] origin-top rounded-full bg-cobalt" />
            <span aria-hidden className="tl-comet-wrap pointer-events-none absolute bottom-2 left-[-0.5px] top-2 w-4">
              <span className="tl-comet" />
            </span>
            {experience.map((e) => (
              <li key={e.company} data-reveal className="tl-item relative pb-12 pl-10 last:pb-0">
                <span aria-hidden className="tl-dot absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2" />
                <p className="text-sm text-slate">
                  <time>{e.period}</time>
                  <span className="text-mist"> in </span>
                  {e.place}
                </p>
                <h3 className="display mt-2 text-[1.3rem] font-bold text-ink">
                  {e.role}
                </h3>
                <p className="font-medium text-ink-2">{e.company}</p>
                {e.points.length > 0 && (
                  <ul className="mt-4 space-y-2 text-slate">
                    {e.points.map((pt) => (
                      <li key={pt} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-mist">
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>

          <aside data-reveal aria-labelledby="skills-title" className="self-start rounded-[28px] border border-line bg-surface p-5 sm:p-9 lg:sticky lg:top-24">
            <h3 id="skills-title" className="display text-[1.3rem] font-bold text-ink">
              Toolkit
            </h3>
            <dl className="mt-6 space-y-6">
              {skills.map((s) => (
                <div key={s.group}>
                  <dt className="text-sm font-semibold text-ink">{s.group}</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {s.items.map((it) => (
                      <span key={it} className="rounded-full border border-transparent bg-paper px-3 py-1 text-[0.82rem] text-slate transition-[border-color,color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-cobalt/30 hover:text-cobalt">
                        {it}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-7">
              <ButtonLink href={profile.resume} download variant="solid">
                <svg viewBox="0 0 16 16" fill="none" aria-hidden className="h-4 w-4 shrink-0">
                  <path d="M8 2.5v7.5m0 0L5 7m3 3l3-3M3 12.5h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="whitespace-nowrap">
                  <span className="sm:hidden">Resume</span>
                  <span className="hidden sm:inline">Download Resume</span> (PDF)
                </span>
              </ButtonLink>
              <ButtonLink href={profile.linkedin} variant="ghost">
                LinkedIn
              </ButtonLink>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
