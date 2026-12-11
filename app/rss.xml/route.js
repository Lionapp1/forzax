export const dynamic = "force-static";

import { CATS } from "../../lib/articles";
import { ALL } from "../../lib/news";
import { SITE_DESCRIPTION, SITE_URL } from "../../lib/site";

function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const items = [...ALL]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 50);
  const lastBuildDate = items.length ? new Date(items[0].date).toUTCString() : new Date().toUTCString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ForzaX – Galatasaray Haberleri</title>
    <link>${escapeXml(`${SITE_URL}/`)}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>tr-TR</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(`${SITE_URL}/rss.xml`)}" rel="self" type="application/rss+xml" />
${items.map(a => {
    const url = `${SITE_URL}/haber/${a.id}`;
    const pubDate = Number.isNaN(new Date(a.date).getTime()) ? lastBuildDate : new Date(a.date).toUTCString();
    return `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <description>${escapeXml(a.dek)}</description>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(CATS[a.cat]?.ad || "")}</category>
    </item>`;
  }).join("\n")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600"
    }
  });
}
