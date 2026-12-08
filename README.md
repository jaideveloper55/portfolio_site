# Jai Ganesh T: portfolio

Next.js 16 (App Router) · Tailwind CSS v4 · GSAP (ScrollTrigger, SplitText) · three.js via React Three Fiber.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## What's on the page

- **Hero with a 3D layer stack.** On desktop the hero pins and the stack separates as you scroll: Data, API, Interface, Delivery. On phones, and for anyone with reduced motion turned on, the same content shows as a plain list.
- **Hiring / client switch.** "I'm hiring" and "I need something built" change the intro text, the buttons, the nav button and the contact form. You can send a link that opens in the right mode:
  - recruiters: `https://your-domain/?for=hire`
  - clients: `https://your-domain/?for=project`
- **Work:** four projects with HTML/SVG sketches of each interface, so there are no screenshots to keep up to date.
- **Services and process** for freelance clients, **Experience and toolkit** for recruiters.
- **Contact form.** It opens the visitor's email app with the message filled in, so you don't need a backend. There's also a copy-email button, WhatsApp and phone.
- **SEO:** metadata, Open Graph, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`.

All copy lives in `src/lib/content.ts`.

## 3D models from Meshy

The site has three model slots. Until a Meshy model is added, each slot shows a hand-built three.js scene, so the site is complete right away.

| Slot | Section | File |
|---|---|---|
| `workstation` | Experience | `public/models/workstation.glb` |
| `blocks` | Services | `public/models/blocks.glb` |
| `paperPlane` | Contact | `public/models/paper-plane.glb` |

To generate all three, run:

```bash
node scripts/generate-models.mjs           # or: node scripts/generate-models.mjs blocks
```

The script:
1. signs you in to Meshy in your browser the first time;
2. shows Meshy's credit estimate and your balance, then asks before spending;
3. generates each model (geometry, then PBR textures);
4. compresses it for the web (meshopt + WebP textures at 1024px), saves it in `public/models/`, and saves a preview PNG in `meshy_output/`;
5. sets `ready: true` for that model in `src/lib/models.ts`.

Edit the prompts at the top of the script to change a model. To use a GLB you made some other way, put it in `public/models/` under the name above and set `ready: true` yourself. Every model is scaled and centred automatically, and visitors can drag it to rotate.

## Deploy

On Vercel: import the repo, then set `NEXT_PUBLIC_SITE_URL` to your domain (canonical URL, sitemap and schema use it).
