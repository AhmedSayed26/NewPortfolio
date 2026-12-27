// Public URL of the deployed site, used by metadata, robots.js and sitemap.js.
// Set NEXT_PUBLIC_SITE_URL in .env.local (and in your host's env settings).
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
