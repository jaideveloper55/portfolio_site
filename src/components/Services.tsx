"use client";

import dynamic from "next/dynamic";
import { process, services } from "@/lib/content";
import { useReducedMotion } from "@/lib/hooks";
import { ButtonLink, SectionHeading } from "./ui";
import WhenNear from "./WhenNear";

const ModelSlot = dynamic(() => import("./three/ModelSlot"), { ssr: false });

export default function Services() {
  const reduced = useReducedMotion();
  return (
    <section id="services" aria-labelledby="services-title" className="relative scroll-mt-20 overflow-hidden border-y border-white/5 bg-night py-14 text-white sm:py-24">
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
            <WhenNear className="h-[220px] sm:h-[380px]">
              <ModelSlot
                model="react"
                label="3D React atom with three orbiting electrons"
                className="h-full cursor-grab active:cursor-grabbing"
                reduced={reduced}
                camera={{ position: [0, 0.6, 6.4], fov: 32 }}
              />
            </WhenNear>
          </div>
        </div>

        {/* The grid fades in as one piece: its light background draws the lines between cards, so a card still waiting to appear would show as a grey block */}
        <div data-reveal className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="bg-night p-7 transition-colors duration-500 hover:bg-night-2 sm:p-9 sm:last:odd:col-span-2 sm:last:odd:grid sm:last:odd:grid-cols-2 sm:last:odd:gap-x-18">
              <div>
                <h3 className="display text-[1.3rem] font-bold text-white">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-[48ch] text-white/65">{s.body}</p>
                <p className="mt-6 text-sm text-white/80">
                  <span className="text-white/55">Built before: </span>
                  {s.proof}
                </p>
              </div>
              {s.points && (
                <dl className="mt-7 space-y-4 self-center sm:mt-0">
                  {s.points.map((p) => (
                    <div key={p.term} className="flex gap-4">
                      <dt className="w-12 shrink-0 font-semibold text-white">{p.term}</dt>
                      <dd className="text-white/65">{p.text}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 sm:mt-24">
          <h3 data-reveal className="display text-[clamp(1.5rem,1.2vw+1rem,2rem)] font-bold">
            How a project runs
          </h3>
          <ol className="mt-8 grid gap-7 md:mt-10 md:grid-cols-4 md:gap-6">
            {process.map((step, i) => (
              <li key={step.title} data-reveal className="group relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 md:block">
                <div className="row-span-2 flex items-start gap-3 md:items-center">
                  <span className="display grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-lg font-bold transition-[background-color,border-color,transform] duration-500 ease-spring group-hover:scale-110 group-hover:border-white group-hover:bg-white group-hover:text-night">
                    {i + 1}
                  </span>
                  {i < process.length - 1 && <span className="hidden h-px flex-1 bg-white/15 md:block" />}
                </div>
                <h4 className="text-lg md:mt-5 font-semibold">{step.title}</h4>
                <p className="mt-1 text-white/60 md:mt-2">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href="#contact" variant="solid">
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
