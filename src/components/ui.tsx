import type { AnchorHTMLAttributes } from "react";

type Variant = "solid" | "ghost" | "light" | "outline-light";

const styles: Record<Variant, string> = {
  solid: "bg-ink text-on-ink hover:bg-cobalt hover:text-on-cobalt shadow-[0_1px_0_rgb(255_255_255/0.15)_inset,0_8px_24px_-12px_rgb(var(--shadow-rgb)/0.6)]",
  ghost: "border border-ink/15 bg-surface/60 text-ink hover:border-ink/40 hover:bg-surface backdrop-blur",
  light: "bg-white text-[#16181d] hover:bg-cobalt hover:text-on-cobalt",
  "outline-light": "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
};

export function ButtonLink({
  variant = "solid",
  className = "",
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant }) {
  const external = rest.href?.startsWith("http");
  return (
    <a
      {...rest}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-full px-6 py-2.5 text-center text-[0.95rem] font-semibold leading-tight transition-[background-color,border-color,color,transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export function SectionHeading({
  id,
  kicker,
  title,
  lede,
  tone = "dark",
}: {
  id?: string;
  kicker?: string;
  title: string;
  lede?: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <div data-reveal className="max-w-3xl">
      {kicker && (
        <p
          className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.8rem] font-medium ${
            light ? "border-white/15 bg-white/5 text-white/80" : "border-line bg-surface text-slate"
          }`}
        >
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-cobalt" />
          {kicker}
        </p>
      )}
      <h2
        id={id}
        className={`display text-[clamp(2.1rem,2.8vw+1rem,3.5rem)] font-extrabold ${light ? "text-white" : "text-ink"}`}
        style={{ fontVariationSettings: '"wdth" 84' }}
      >
        {title}
      </h2>
      {lede && <p className={`mt-5 max-w-[58ch] text-lg ${light ? "text-white/65" : "text-slate"}`}>{lede}</p>}
    </div>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={`h-4 w-4 ${className}`}>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
