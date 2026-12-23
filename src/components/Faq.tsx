import { faqs } from "@/lib/content";
import { SectionHeading } from "./ui";

// Native <details>, so every answer is in the HTML for search engines and AI tools, and works without JavaScript.
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative scroll-mt-20 border-t border-line bg-paper py-14 sm:py-24">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-16">
        <SectionHeading id="faq-title" title="Common questions" lede="Short answers for recruiters and clients." />
        <div data-reveal className="border-t border-line">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 transition-colors hover:text-cobalt [&::-webkit-details-marker]:hidden">
                <h3 className="text-[1.05rem] font-semibold leading-snug">{f.q}</h3>
                <svg viewBox="0 0 16 16" fill="none" aria-hidden className="mt-1 h-4 w-4 shrink-0 text-slate transition-transform duration-300 group-open:rotate-45">
                  <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="max-w-[62ch] pb-6 pr-10 text-slate">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
