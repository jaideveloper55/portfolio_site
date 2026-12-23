"use client";

import dynamic from "next/dynamic";
import { useEffect, useId, useState } from "react";
import { needs, profile } from "@/lib/content";
import { useReducedMotion } from "@/lib/hooks";
import { useMode } from "./ModeProvider";
import { Arrow } from "./ui";
import WhenNear from "./WhenNear";

const ModelSlot = dynamic(() => import("./three/ModelSlot"), { ssr: false });

type Need = (typeof needs)[number];

export default function Contact() {
  const { mode } = useMode();
  const reduced = useReducedMotion();
  const uid = useId();
  const [need, setNeed] = useState<Need>("Full-time role");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  // Follow the hiring / project switch until the reader picks something themselves
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- keep default in sync with the global mode
    if (!touched) setNeed(mode === "hire" ? "Full-time role" : "CRM or ERP");
  }, [mode, touched]);

  const isRole = need === "Full-time role";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError("Add your name so I know who I'm replying to.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Add an email address I can reply to, like name@company.com.");
    if (message.trim().length < 10) return setError(isRole ? "Add a line about the role." : "Add a line about what you need built.");
    setError(null);
    const subject = isRole ? `Role for Jai: ${name}` : `Project enquiry (${need}): ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app is open with the message ready. Press send there.");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Email address copied.");
    } catch {
      setStatus(`Copy this address: ${profile.email}`);
    }
    window.setTimeout(() => setStatus(null), 3500);
  }

  const field =
    "mt-2 block w-full rounded-2xl border border-line bg-surface px-4 py-3.5 text-ink placeholder:text-mist transition-colors focus:border-cobalt focus:outline-none focus:ring-4 focus:ring-cobalt/15";

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-20 overflow-hidden bg-paper pb-16 pt-20 sm:pt-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="flex flex-col">
            <h2 id="contact-title" className="wordmark text-[clamp(2rem,2.4vw+1rem,3.25rem)] text-ink">
              {isRole ? "Let's talk about the role." : "Let's build it."}
            </h2>
            <p className="mt-6 max-w-[46ch] text-lg text-slate">
              {isRole
                ? "Tell me about the team and the role. I reply within a day, on IST."
                : "Tell me what slows your business down. I reply within a day with questions or a rough plan."}
            </p>

            <WhenNear className="mt-4 h-[280px] sm:h-[330px]">
              <ModelSlot
                model="envelope"
                label="3D envelope that opens, slides out a letter that says Hi Jai, and closes again, circled by Email, WhatsApp, LinkedIn and GitHub icons you can click"
                className="h-full cursor-grab active:cursor-grabbing"
                reduced={reduced}
                camera={{ position: [0, 0.6, 6.8], fov: 32 }}
              />
            </WhenNear>

            <dl className="mt-auto grid gap-5 border-t border-line pt-7 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <dt className="text-sm text-mist">Email</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <a href={`mailto:${profile.email}`} className="link-underline font-semibold text-ink hover:text-cobalt">
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="shrink-0 rounded-full border border-line px-3 py-1 text-[0.8rem] text-slate transition-colors hover:border-ink/40 hover:text-ink"
                  >
                    Copy
                  </button>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-mist">Phone and WhatsApp</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-3">
                  <a href={`tel:+${profile.phoneRaw}`} className="link-underline font-semibold text-ink hover:text-cobalt">
                    {profile.phone}
                  </a>
                  <a
                    href={`https://wa.me/${profile.phoneRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1 text-[0.8rem] text-slate transition-colors hover:border-ink/40 hover:text-ink"
                  >
                    WhatsApp <Arrow className="h-3 w-3" />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-mist">Based in</dt>
                <dd className="mt-1 font-semibold text-ink">
                  {profile.location} · {profile.timezone}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-mist">Elsewhere</dt>
                <dd className="mt-1 flex gap-4 font-semibold">
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline text-ink hover:text-cobalt">
                    LinkedIn
                  </a>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-underline text-ink hover:text-cobalt">
                    GitHub
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <form
            noValidate
            onSubmit={submit}
            aria-describedby={error ? `${uid}-err` : undefined}
            data-reveal
            className="self-start rounded-[28px] border border-line bg-surface/80 p-6 shadow-[0_30px_80px_-40px_rgb(var(--shadow-rgb)/0.35)] backdrop-blur sm:p-9"
          >
            <fieldset>
              <legend className="text-sm font-semibold text-ink">What can I help with?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {needs.map((n) => {
                  const on = n === need;
                  return (
                    <label
                      key={n}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-[0.9rem] transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cobalt ${
                        on ? "border-ink bg-ink text-on-ink" : "border-line bg-paper text-slate hover:border-ink/40 hover:text-ink"
                      }`}
                    >
                      <input
                        type="radio"
                        name="need"
                        value={n}
                        checked={on}
                        onChange={() => {
                          setNeed(n);
                          setTouched(true);
                        }}
                        className="sr-only"
                      />
                      {n}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-ink">
                Your name
                <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Arjun Kumar" />
              </label>
              <label className="block text-sm font-semibold text-ink">
                Email
                <input
                  className={field}
                  type="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder="arjun@company.com"
                />
              </label>
            </div>

            <label className="mt-5 block text-sm font-semibold text-ink">
              {isRole ? "About the role" : "About the project"}
              <textarea
                className={`${field} min-h-[150px] resize-y`}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isRole
                    ? "Team, stack, location or remote, and what the first three months look like."
                    : "What you want built, who will use it, and any budget or deadline you have in mind."
                }
              />
            </label>

            {error && (
              <p id={`${uid}-err`} role="alert" className="mt-4 rounded-xl bg-amber/15 px-4 py-3 text-[0.92rem] text-ink">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-6 inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-cobalt px-6 py-3.5 text-base font-semibold text-on-cobalt shadow-[0_10px_24px_-12px_rgb(var(--shadow-rgb)/0.45)] transition-[background-color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-cobalt-deep active:scale-[0.98]"
            >
              Write the email
            </button>
            <p className="mt-3 text-center text-[0.82rem] text-mist">Opens your email app with everything filled in.</p>
          </form>
        </div>
      </div>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {status && <p className="pointer-events-auto rounded-full bg-ink px-5 py-3 text-sm text-on-ink shadow-2xl">{status}</p>}
      </div>
    </section>
  );
}
