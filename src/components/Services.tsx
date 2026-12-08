"use client";

import dynamic from "next/dynamic";
import { process, services } from "@/lib/content";
import { useReducedMotion } from "@/lib/hooks";
import { ButtonLink, SectionHeading } from "./ui";

const ModelSlot = dynamic(() => import("./three/ModelSlot"), { ssr: false });

export default function Services() {
  const reduced = useReducedMotion();
  return (
    <section id="services" aria-labelledby="services-title" className="relative scroll-mt-20 overflow-hidden border-y border-white/5 bg-night py-20 text-white sm:py-24">
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <SectionHeading
            id="services-title"
            tone="light"
            kicker="For clients"
            title="What I can build for your business"
            lede="You work with one developer who handles design, frontend, backend, deployment and tracking. No hand-offs, and one person who knows every part of your system."
          />
          <div data-reveal>
            <ModelSlot
              model="react"
              label="3D React atom with three orbiting electrons"
              className="h-[300px] cursor-grab active:cursor-grabbing sm:h-[380px]"
              reduced={reduced}
              camera={{ position: [0, 0.6, 6.4], fov: 32 }}
            />
          </div>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} data-reveal className="bg-night p-7 transition-colors duration-500 hover:bg-night-2 sm:p-9">
              <h3 className="display text-[1.55rem] font-bold text-white" style={{ fontVariationSettings: '"wdth" 90' }}>
                {s.title}
              </h3>
              <p className="mt-3 max-w-[48ch] text-white/65">{s.body}</p>
              <p className="mt-6 text-sm text-white/80">
                <span className="text-white/40">Built before: </span>
                {s.proof}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <h3 data-reveal className="display text-[clamp(1.7rem,1.6vw+1rem,2.4rem)] font-extrabold" style={{ fontVariationSettings: '"wdth" 86' }}>
            How a project runs
          </h3>
          <ol className="mt-10 grid gap-10 md:grid-cols-4 md:gap-6">
            {process.map((step, i) => (
              <li key={step.title} data-reveal className="group relative">
                <div className="flex items-center gap-3">
                  <span className="display grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-lg font-bold transition-[background-color,border-color,transform] duration-500 ease-spring group-hover:scale-110 group-hover:border-white group-hover:bg-white group-hover:text-night">
                    {i + 1}
                  </span>
                  {i < process.length - 1 && <span className="hidden h-px flex-1 bg-white/15 md:block" />}
                </div>
                <h4 className="mt-5 text-lg font-semibold">{step.title}</h4>
                <p className="mt-2 text-white/60">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href="#contact" variant="light">
              Tell me about your project
            </ButtonLink>
            <ButtonLink href={`https://wa.me/917448748233`} variant="outline-light">
              Message on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
