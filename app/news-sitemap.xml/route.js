export const dynamic = "force-static";

import { ALL } from "../../lib/news";
import { SITE_URL } from "../../lib/site";

function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const now = Date.now();
  const windowStart = now - 48 * 60 * 60 * 1000;
  const items = [...ALL]
    .map(a => ({ a, time: new Date(a.date).getTime() }))
    .filter(({ time }) => !Number.isNaN(time) && time >= windowStart && time <= now)
    .sort((a, b) => b.time - a.time)
    .slice(0, 100);

  const urls = items.map(({ a, time }) => {
    const url = `${SITE_URL}/haber/${a.id}`;
    const published = new Date(time).toISOString();
    return `  <url>
    <loc>${escapeXml(url)}</loc>
    <news:news>
      <news:publication>
        <news:name>ForzaX</news:name>
        <news:language>tr</news:language>
      </news:publication>
      <news:publication_date>${published}</news:publication_date>
      <news:title>${escapeXml(a.title)}</news:title>
    </news:news>
  </url>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap/news/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600"
    }
  });
}
