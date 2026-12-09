import { CATS } from "../lib/articles";
import { ALL } from "../lib/news";
import { SITE_URL } from "../lib/site";

function dateOf(article) {
  const d = new Date(article.date);
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

export default function sitemap() {
  const now = new Date();
  const staticRoutes = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "hourly", priority: 1 },
    { url: `${SITE_URL}/kesfet`, lastModified: now, changeFrequency: "hourly", priority: 0.9 }
  ];

  const categoryRoutes = Object.keys(CATS).map(kategori => {
    const items = ALL.filter(a => a.cat === kategori);
    const latest = items.reduce((max, a) => {
      const d = dateOf(a);
      return d > max ? d : max;
    }, new Date(0));
    return {
      url: `${SITE_URL}/kategori/${kategori}`,
      lastModified: items.length ? latest : now,
      changeFrequency: "daily",
      priority: 0.8
    };
  });

  const articleRoutes = ALL.map(a => ({
    url: `${SITE_URL}/haber/${a.id}`,
    lastModified: dateOf(a),
    changeFrequency: "weekly",
    priority: 0.7
  }));

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes];
}
