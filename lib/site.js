const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
export const SITE_NAME = "ForzaX";
export const SITE_DESCRIPTION =
  "Galatasaray A takımı ve U19 futbol haberleri; reklamsız, sade ve çevrimdışı okuma desteğiyle.";
export const SOCIAL_LINKS = [
  "https://www.instagram.com/forzagundem/",
  "https://www.threads.com/@forzagundem"
];
