# Jai Ganesh T: portfolio

Live at https://jaiganesh-t.vercel.app

Next.js 16 (App Router) · Tailwind CSS v4 · GSAP (ScrollTrigger, SplitText) · three.js via React Three Fiber.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## What's on the page

- **Hero with a 3D layer stack.** On laptops and desktops the hero pins and the stack separates as you scroll: Data, API, Interface, Delivery. On phones, tablets and very short windows, and for anyone with reduced motion turned on, the same content shows as a plain list.
- **Recruiter / client switch.** "I'm a recruiter" and "I need something built" change the intro text, the buttons, the nav button and the contact form. You can send a link that opens in the right mode:
  - recruiters: `https://jaiganesh-t.vercel.app/?for=hire`
  - clients: `https://jaiganesh-t.vercel.app/?for=project`
- **Dark theme by default.** The button in the menu bar switches to light, and the site remembers the choice.
- **Work:** six projects. Four show a real screenshot of the public site. Water Plant ERP and PathMetrics show a sketch, with a caption that says so.
- **Services and process** for freelance clients, **Experience and toolkit** for recruiters, and an **FAQ**.
- **Contact form.** It opens the visitor's email app with the message filled in, so you don't need a backend. If no email app opens, they can send the same message on WhatsApp or copy it. There's also a copy-email button, WhatsApp and phone.
- **SEO:** metadata, Open Graph, JSON-LD (person, services, projects, FAQ), `sitemap.xml`, `robots.txt` and `llms.txt`.

All copy lives in `src/lib/content.ts`.

## Project screenshots

They live in `src/assets/work/` as 1600 × 1000 WebP files, and Next.js makes the smaller sizes for phones.

- **To update one,** replace the file and keep its name. If the picture shows something different, update its `alt` text in `src/components/Work.tsx`.
- **To replace a sketch with a screenshot,** add the file, import it in `src/components/Work.tsx`, and change that project's entry in `previews` from `sketch` to `image`. Check there is no real customer data in it first.

## Unused: Meshy 3D models

Every 3D scene on the site is built by hand in `src/components/three/`. `scripts/generate-models.mjs`, `src/lib/models.ts` and `public/models/` are left over from an earlier plan to use models made with Meshy. Nothing on the site loads them, so running the script spends Meshy credits without changing the page.

## Deploy

On Vercel: import the repo, then set `NEXT_PUBLIC_SITE_URL` to your domain (canonical URL, sitemap and schema use it).
