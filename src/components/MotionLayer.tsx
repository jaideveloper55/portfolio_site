"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Page-wide motion, mounted once after every section so the hero's pin is
 * measured first:
 *  - [data-reveal] elements rise and fade in as they scroll into view
 *  - a thin reading-progress bar along the top
 * Everything is skipped under prefers-reduced-motion.
 */
export default function MotionLayer() {
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      // Fade with opacity only, never autoAlpha: that also sets visibility: hidden, which takes everything
      // below the fold away from Ctrl+F, the Tab key and screen readers until it is scrolled to.
      gsap.set(els, { opacity: 0, y: 36 });
      const show = (batch: Element[]) => {
        // After a jump, one batch holds everything passed on the way. Show those at once,
        // so the part on screen doesn't wait for its turn behind them.
        const passed = batch.filter((el) => el.getBoundingClientRect().bottom < 0);
        const seen = batch.filter((el) => !passed.includes(el));
        if (passed.length) gsap.set(passed, { opacity: 1, y: 0, overwrite: true });
        if (seen.length) gsap.to(seen, { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.09, overwrite: true });
      };
      // Reveal on the way in, and also for anything a fast jump (nav link, deep link) skipped past,
      // so nothing is left hidden when the reader scrolls back up.
      ScrollTrigger.batch(els, { start: "top 90%", once: true, onEnter: show, onLeave: show, onEnterBack: show });
      const unhideSkipped = () => {
        const skipped = els.filter((el) => el.getBoundingClientRect().bottom < 0 && Number(gsap.getProperty(el, "opacity")) === 0);
        if (skipped.length) gsap.set(skipped, { opacity: 1, y: 0 });
      };
      ScrollTrigger.addEventListener("refresh", unhideSkipped);
      ScrollTrigger.addEventListener("scrollEnd", unhideSkipped);

      gsap.fromTo(
        bar.current,
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
      );

      return () => {
        ScrollTrigger.removeEventListener("refresh", unhideSkipped);
        ScrollTrigger.removeEventListener("scrollEnd", unhideSkipped);
      };
    });

    // fonts change line lengths, so re-measure once they're in
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  });

  return (
    <div
      ref={bar}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-cobalt motion-reduce:hidden"
    />
  );
}
