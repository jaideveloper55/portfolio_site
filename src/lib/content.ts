// All copy comes from Jai's résumé. Edit here; components read from this file.

export const profile = {
  name: "Jai Ganesh T",
  shortName: "Jai Ganesh",
  role: "Frontend developer, full-stack capable",
  location: "Chennai, India",
  timezone: "IST (UTC+5:30)",
  email: "jaideveloper2023@gmail.com",
  phone: "+91 74487 48233",
  phoneRaw: "917448748233",
  linkedin: "https://linkedin.com/in/jai5",
  github: "https://github.com/jaideveloper55",
  resume: "/Jai_Ganesh_T_Resume.pdf",
  years: "3+",
};

export type Mode = "hire" | "project";

export const heroCopy: Record<
  Mode,
  { lede: string; primary: { label: string; href: string }; secondary: { label: string; href: string } }
> = {
  hire: {
    lede:
      "3+ years shipping production React and TypeScript. I owned the frontend of a B2B SaaS from first commit to release, then built and ran a live CRM end to end on my own.",
    primary: { label: "Download Resume", href: profile.resume },
    secondary: { label: "See selected work", href: "#work" },
  },
  project: {
    lede:
      "I build the business software you run your day on: CRMs, ERPs with billing and inventory, dashboards, and marketing sites that rank and track every lead. One developer, front to back.",
    primary: { label: "Start a project", href: "#contact" },
    secondary: { label: "What I can build", href: "#services" },
  },
};

export const facts = [
  { value: "3+ yrs", label: "production React & TypeScript" },
  { value: "20+", label: "dashboard screens shipped for a SaaS" },
  { value: "2", label: "full systems built solo, both live" },
];

// Ordered bottom to top: the way a product gets built.
export const layers = [
  {
    key: "data",
    name: "Data",
    detail: "PostgreSQL schemas modelled with Prisma ORM, from leads and fees to inventory and billing.",
  },
  {
    key: "api",
    name: "API",
    detail:
      "NestJS REST APIs with JWT authentication, validation and business logic. Cron jobs that pull Meta Ads and Google Form leads in on their own.",
  },
  {
    key: "interface",
    name: "Interface",
    detail:
      "React, Next.js and Tailwind. Forms-heavy workflows, data tables, filters and dashboards with consistent loading, error and empty states.",
  },
  {
    key: "delivery",
    name: "Delivery",
    detail:
      "GitHub Actions builds and deploys on every push. GTM, GA4 and Meta Pixel record every lead, WhatsApp click and booking.",
  },
] as const;

export type Project = {
  id: "crm" | "virtua" | "royal" | "erp" | "pathmetrics" | "shopify";
  title: string;
  client: string;
  kind: string;
  summary: string;
  built: string[];
  stack: string[];
  link?: { label: string; href: string };
  note?: string;
};

export const projects: Project[] = [
  {
    id: "virtua",
    title: "Virtua Pay",
    client: "Virtua Pay",
    kind: "Shoppable-reels app with merchant and admin portals",
    summary:
      "A shopping app where short videos are the store. Customers watch reels, buy tagged products in a tap, subscribe to repeat orders and earn Virtua Coins. I built the mobile app and the two web portals behind it: one for merchants, one for the super admin.",
    built: [
      "Mobile app: shoppable reels feed, UPI checkout, subscriptions you can pause or skip, watch-and-earn coins, QR scan to pay and order tracking",
      "Merchant portal: store setup, products, reels, orders, memberships, coupons, customers, team, insights and payouts",
      "Super-admin portal: merchant applications, product and reel approvals, payments, payouts, refunds, commissions and audit logs, with role-based access",
      "Landing page with SEO, AEO and GEO: structured data, sitemap, FAQ answers and llms.txt, so Google and AI tools can read it",
    ],
    stack: ["Next.js", "TypeScript", "Ant Design", "TanStack Query", "Prisma", "PostgreSQL", "ECharts"],
    link: { label: "Visit the landing page", href: "https://virtua-pay.vercel.app" },
    note: "Private client codebase, walkthrough on request",
  },
  {
    id: "royal",
    title: "GoChillz by Royal Beverage",
    client: "Royal Beverage, Tamil Nadu",
    kind: "3D brand and distributor site",
    summary:
      "A brand site for GoChillz, a range of nine sparkling sodas bottled in Tamil Nadu. Visitors spin a 3D bottle for every flavour, read what's inside, and send a distributor enquiry in under a minute.",
    built: [
      "Interactive 3D bottle you drag to rotate, switching label and colour across nine flavours",
      "Flavour range with a 3D view, nutrition and ingredients for each bottle",
      "Distributor enquiry form that sends the details straight to WhatsApp",
    ],
    stack: ["Next.js", "React", "three.js", "Tailwind CSS", "Vercel"],
    link: { label: "Visit the live site", href: "https://royal-beverages.vercel.app" },
  },
  {
    id: "erp",
    title: "Water Plant ERP",
    client: "Freelance client, water plant",
    kind: "ERP with billing, POS and inventory",
    summary:
      "A complete ERP for a water plant business. Built and deployed solo, and used every day by the client with real customers.",
    built: [
      "Customer management, billing and point of sale",
      "Inventory tracking and event/function orders",
      "Expense management with a NestJS + PostgreSQL backend",
    ],
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma"],
    link: { label: "Open the live ERP", href: "https://erp.sribalajiaquawater.com" },
  },
  {
    id: "pathmetrics",
    title: "PathMetrics",
    client: "Ticvic Technologies",
    kind: "B2B network-monitoring SaaS",
    summary:
      "I led the frontend from repository setup to MVP and production release, turning complex network-path data into screens operators can read at a glance.",
    built: [
      "20+ data-heavy screens: tables, filters, analytics and monitoring views",
      "TanStack Query server state with consistent loading, error and empty states",
      "Lazy loading, code splitting and dynamic routing in Next.js",
    ],
    stack: ["React", "Next.js", "TypeScript", "TanStack Query", "Axios"],
  },
  {
    id: "crm",
    title: "Abroad Scholars CRM",
    client: "Abroad Scholars, Chennai",
    kind: "Internal CRM and marketing site",
    summary:
      "The team that manages student leads, applications and counsellor performance runs on this. I was the only developer, from database schema to deployed product.",
    built: [
      "Lead pipeline board, IELTS tracking, enrolment and visa/fee tracking",
      "Cron jobs syncing Meta Ads and Google Form leads straight into the pipeline",
      "SEO/AEO marketing site with schema, sitemap and full-funnel tracking",
    ],
    stack: ["React", "NestJS", "PostgreSQL", "Prisma", "GitHub Actions"],
    link: { label: "Visit the marketing site", href: "https://abroad-scholar.vercel.app" },
    note: "CRM demo available on request",
  },
  {
    id: "shopify",
    title: "Shalu General Store",
    client: "UK retail client",
    kind: "Shopify storefront",
    summary:
      "A full Shopify store for a UK shop: theme customisation, product catalogue, third-party integrations and conversion tracking for Meta and Google Ads.",
    built: ["Theme customisation and catalogue setup", "Meta and Google Ads conversion tracking"],
    stack: ["Shopify", "Meta Ads", "Google Ads"],
    link: { label: "Visit the store", href: "https://shalugeneralstore.com" },
  },
];

export const services: { title: string; body: string; proof: string; points?: { term: string; text: string }[] }[] = [
  {
    title: "Business systems",
    body: "CRMs, ERPs, billing and POS, inventory, fee and payment tracking. Built around how your team actually works, with forms that validate before bad data gets in.",
    proof: "Virtua Pay merchant and admin portals, Water Plant ERP, Abroad Scholars CRM",
  },
  {
    title: "Dashboards and SaaS frontends",
    body: "Data-heavy screens with tables, filters and analytics that stay fast as the data grows. Reusable components so new screens ship quickly.",
    proof: "PathMetrics, 20+ screens",
  },
  {
    title: "Websites that bring in leads",
    body: "Fast Next.js marketing sites with GTM, GA4 and Meta Pixel built in, so you know which ad sent which enquiry.",
    proof: "Abroad Scholars site, GoChillz by Royal Beverage",
  },
  {
    title: "Shopify stores",
    body: "Theme customisation, catalogue setup, integrations, and conversion tracking wired to your Meta and Google Ads.",
    proof: "Shalu General Store, UK",
  },
  {
    title: "SEO, AEO and GEO",
    body: "Help people find you on Google, in answer boxes, and in AI tools like ChatGPT and Gemini. I set up the page structure, structured data, sitemap and clear answers that search engines and AI can read and quote.",
    proof: "Virtua Pay landing page, Abroad Scholars site",
    points: [
      { term: "SEO", text: "Search engines: show up when people search on Google." },
      { term: "AEO", text: "Answer engines: be the direct answer to a question." },
      { term: "GEO", text: "Generative engines: get mentioned by AI tools." },
    ],
  },
];

export const process = [
  { title: "Call", body: "A 30-minute call about your business, what slows it down, and what done looks like." },
  { title: "Scope and quote", body: "A written scope with screens, features, timeline and a quote before any work starts." },
  { title: "Build with weekly demos", body: "You see working software every week on a live link, not a status report." },
  { title: "Launch and handover", body: "Deployment, CI/CD, tracking, and a walkthrough so your team can run it." },
];

export const experience = [
  {
    role: "Full Stack Engineer",
    company: "Abroad Scholars",
    place: "Chennai",
    period: "Feb 2026 – Aug 2026",
    points: [
      "Sole developer on an internal CRM, from database schema to deployed product.",
      "Built the React + Tailwind frontend and NestJS + PostgreSQL APIs with authentication and validation.",
      "Set up GitHub Actions CI/CD for frontend and backend on every push.",
      "Automated lead capture from Meta Ads and Google Forms with cron jobs.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Ticvic Technologies",
    place: "Chennai",
    period: "Jun 2023 – Jan 2026",
    points: [
      "Owned the full frontend lifecycle of PathMetrics, a B2B network-monitoring SaaS.",
      "Built 20+ dashboard screens with React, Next.js and TypeScript.",
      "Created the shared component library and patterns used across the product.",
      "Worked in Agile sprints with pull requests and peer code reviews.",
    ],
  },
  {
    role: "BCA, Computer Applications",
    company: "Bharath Institute of Higher Education and Research",
    place: "Chennai",
    period: "2022",
    points: [],
  },
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3", "Responsive design"] },
  { group: "Data and state", items: ["TanStack Query", "Axios", "REST integration", "Caching"] },
  { group: "Backend", items: ["NestJS", "Node.js", "PostgreSQL", "Prisma ORM", "JWT auth", "Cron jobs"] },
  { group: "Growth and SEO", items: ["SEO", "AEO/GEO", "Structured data", "GTM", "GA4", "Meta Pixel", "Shopify"] },
  { group: "Practice", items: ["Git and GitHub", "Code reviews", "GitHub Actions", "CI/CD", "Agile/Scrum"] },
];

export const needs = ["CRM or ERP", "Dashboard", "Website", "Shopify store", "Full-time role", "Something else"] as const;

// Shown in the FAQ section and reused in the structured data and llms.txt.
// Each answer makes sense by itself, because AI tools quote them one at a time.
export const faqs = [
  {
    q: "Who is Jai Ganesh?",
    a: "Jai Ganesh T is a frontend developer with full-stack skills, based in Chennai, India. Jai has 3+ years of production React and TypeScript experience, and has built and launched full business systems solo.",
  },
  {
    q: "What can Jai build for a business?",
    a: "Jai builds CRMs, ERPs with billing and inventory, dashboards, SaaS frontends, marketing websites and Shopify stores. Jai also sets up SEO, AEO and GEO so people can find the site on Google and in AI tools.",
  },
  {
    q: "Is Jai available for full-time roles or freelance projects?",
    a: "Yes, both. Jai Ganesh is open to full-time developer roles and to freelance projects.",
  },
  {
    q: "Which technologies does Jai use?",
    a: "Jai works with React, Next.js, TypeScript and Tailwind CSS on the frontend, and NestJS, Node.js, PostgreSQL and Prisma on the backend. GitHub Actions handles deployment, and GTM, GA4 and Meta Pixel handle tracking.",
  },
  {
    q: "How much does a project cost?",
    a: "The price depends on the screens and features you need. It starts with a 30-minute call, and then Jai sends a written scope with the timeline and a quote before any work begins.",
  },
  {
    q: "What is the difference between SEO, AEO and GEO?",
    a: "SEO (search engine optimization) helps a site show up in Google results. AEO (answer engine optimization) helps it become the direct answer to a question. GEO (generative engine optimization) helps AI tools like ChatGPT and Gemini mention it.",
  },
  {
    q: "Does Jai work with clients outside Chennai?",
    a: "Yes. Jai is based in Chennai and has built a Shopify store for a retail client in the UK. Jai works in Indian Standard Time (UTC+5:30).",
  },
  {
    q: "How do I contact Jai Ganesh?",
    a: `Email ${profile.email}, or call or WhatsApp ${profile.phone}. Jai replies within a day.`,
  },
];
