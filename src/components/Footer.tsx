import { profile } from "@/lib/content";

// 44px tall so they are easy to tap; the negative margin keeps the footer itself slim
const link = "-my-3 inline-flex min-h-11 items-center hover:text-ink";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-5 py-8 text-sm text-slate sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © 2026 {profile.name}. Built with Next.js, Tailwind CSS, GSAP and three.js.
        </p>
        <ul className="flex gap-5">
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>
              GitHub
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
              LinkedIn
            </a>
          </li>
          <li>
            <a href="#top" className={link}>
              Back to top
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
