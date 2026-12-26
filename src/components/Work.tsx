import Image, { type StaticImageData } from "next/image";
import abroadScholars from "@/assets/work/abroad-scholars.webp";
import gochillz from "@/assets/work/gochillz.webp";
import shaluStore from "@/assets/work/shalu-general-store.webp";
import virtuaPay from "@/assets/work/virtua-pay.webp";
import { projects, type Project } from "@/lib/content";
import { Chrome, ErpMock, PathMock } from "./mocks";
import MoreProjects from "./MoreProjects";
import { Arrow, SectionHeading } from "./ui";

type Preview = { image: StaticImageData; alt: string; dark?: boolean; caption?: string } | { sketch: React.ReactNode; caption: string };

// Real screenshots of the sites anyone can open. The other two are drawings, and say so, until there are
// screenshots of them without customer data.
const previews: Record<Project["id"], Preview> = {
  virtua: {
    image: virtuaPay,
    alt: "Virtua Pay website: the headline “Watch, Shop, Earn, Repeat” beside a phone playing a shoppable reel of a watch, with Virtua Coins around it.",
    dark: true,
  },
  royal: {
    image: gochillz,
    alt: "GoChillz website: the headline “Pop the cap. Feel the chill.” beside a 3D bottle of Paneer Soda and a row of flavours to pick from.",
    dark: true,
  },
  erp: { sketch: <ErpMock />, caption: "Simplified sketch, not a screenshot" },
  pathmetrics: { sketch: <PathMock />, caption: "Simplified sketch, not a screenshot" },
  crm: {
    image: abroadScholars,
    alt: "Abroad Scholars website: the headline “Apply for 2026 Admissions to Top Global Universities” beside a sample offer of admission.",
    caption: "The marketing site. The CRM itself is private.",
  },
  shopify: {
    image: shaluStore,
    alt: "Shalu General Store: a search bar and menu above a “Shop By Category” grid of drinks, vapes and snacks.",
  },
};

// Phones show this many projects before the "Show more" button
const SHOWN_ON_PHONES = 3;

export default function Work() {
  const row = (p: Project, i: number) => <ProjectRow key={p.id} project={p} featured={i === 0} flip={i % 2 === 1} />;
  const more = projects.slice(SHOWN_ON_PHONES);
  return (
    <section id="work" aria-labelledby="work-title" className="relative scroll-mt-20 bg-paper py-14 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading
          id="work-title"
          kicker="Selected work"
          title="Software people run their day on"
          lede="A shoppable-reels app with merchant and super-admin portals, a 3D brand site for a Tamil Nadu soft-drink maker, two systems I built alone that are live with real users, the SaaS frontend I led to production, and a storefront for a UK client."
        />

        <div className="mt-10 space-y-6 sm:mt-16">
          {projects.slice(0, SHOWN_ON_PHONES).map(row)}
          <MoreProjects count={more.length}>{more.map((p, i) => row(p, i + SHOWN_ON_PHONES))}</MoreProjects>
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project: p, flip = false, featured = false }: { project: Project; flip?: boolean; featured?: boolean }) {
  const preview = previews[p.id];
  return (
    <article
      aria-labelledby={`p-${p.id}`}
      data-reveal
      className={`group grid grid-cols-1 items-center gap-8 rounded-[28px] border border-line bg-surface/70 p-5 transition-[border-color,box-shadow] duration-500 ease-out-expo hover:border-ink/15 hover:shadow-[0_40px_80px_-50px_rgb(var(--shadow-rgb)/0.5)] sm:p-8 lg:gap-14 lg:p-12 ${
        featured ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" : "lg:grid-cols-2"
      }`}
    >
      <div className={flip ? "lg:order-2" : ""}>
        <p className="text-sm text-slate">
          {p.kind} <span className="text-mist">for</span> {p.client}
        </p>
        <h3 id={`p-${p.id}`} className="display mt-3 text-[clamp(1.5rem,1.2vw+1rem,2rem)] font-bold text-ink">
          {p.title}
        </h3>
        <p className="mt-4 max-w-[52ch] text-slate">{p.summary}</p>

        <ul className="mt-6 space-y-2.5">
          {p.built.map((b) => (
            <li key={b} className="flex gap-3 text-[0.97rem] text-ink-2">
              <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0 text-cobalt" aria-hidden>
                <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {b}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {p.stack.map((s) => (
            <li key={s} className="rounded-full border border-line bg-paper px-3 py-1 text-[0.8rem] text-slate transition-colors duration-300 group-hover:border-cobalt/20">
              {s}
            </li>
          ))}
        </ul>

        {(p.link || p.note) && (
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            {p.link && (
              <a
                href={p.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1.5 pb-0.5 font-semibold text-ink hover:text-cobalt"
              >
                {p.link.label}
                <Arrow />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            {p.note && <span className="text-sm text-mist">{p.note}</span>}
          </div>
        )}
      </div>

      {/* A sketch adds nothing to the text beside it, so screen readers skip it; a screenshot has alt text */}
      <figure aria-hidden={"sketch" in preview || undefined} className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>
        <div className="transition-transform duration-700 ease-out-expo group-hover:-translate-y-1.5 group-hover:rotate-[-0.4deg]">
          {"image" in preview ? (
            <Chrome title={p.link?.href.replace("https://", "") ?? p.title} dark={preview.dark}>
              <Image
                src={preview.image}
                alt={preview.alt}
                placeholder="blur"
                sizes="(min-width: 1320px) 610px, (min-width: 1024px) 45vw, calc(100vw - 5rem)"
                className="block h-auto w-full"
              />
            </Chrome>
          ) : (
            preview.sketch
          )}
        </div>
        {preview.caption && <figcaption className="mt-3 text-center text-sm text-mist">{preview.caption}</figcaption>}
      </figure>
    </article>
  );
}
