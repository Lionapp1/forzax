const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
export const SITE_NAME = "ForzaX";
export const SITE_DESCRIPTION =
  "Mobile Legends kahraman rehberleri: yetenekler, emblemler, counterlar ve maç ipuçları.";
export const SOCIAL_LINKS = [
  "https://www.instagram.com/forzagundem/",
  "https://www.threads.com/@forzagundem"
];
export const OG_IMAGE = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "ForzaX – Mobile Legends rehberi"
};
export const RSS_ALTERNATE = [{ url: `${SITE_URL}/rss.xml`, title: "ForzaX RSS" }];
export const SITE_VERIFICATION = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
  ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : {})
};
