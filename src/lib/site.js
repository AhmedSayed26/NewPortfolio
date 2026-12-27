// Public URL of the deployed site, used by metadata, robots.js, sitemap.js and JSON-LD.
// NEXT_PUBLIC_SITE_URL wins (.env.local, or your host's env settings); on Vercel
// the production domain is picked up by itself.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelUrl && `https://${vercelUrl}`) ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const siteName = "Ahmed Sayed";
export const siteTitle = "Ahmed Sayed — Frontend Developer";
export const siteDescription =
  "Ahmed Sayed — Frontend Developer in Cairo building scalable SaaS platforms, dashboards and AI-integrated interfaces with React and Next.js.";

// Shown to search engines in sitemap.xml: bump it when the content changes.
export const lastUpdated = "2026-12-27";
