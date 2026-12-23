// The site's public address, used in canonical links, the sitemap, structured data and llms.txt.
// Set NEXT_PUBLIC_SITE_URL to the real domain. On Vercel the production domain is used if it isn't set.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000")
).replace(/\/+$/, "");

export const siteTitle = "Jai Ganesh T | React and Next.js Developer in Chennai";
export const siteDescription =
  "Jai Ganesh T is a React, Next.js and NestJS developer in Chennai who builds CRMs, ERPs, dashboards and SEO-ready websites. Open to jobs and freelance work.";
