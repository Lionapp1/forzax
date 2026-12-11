import { CATS } from "../lib/articles";
import { HEROES } from "../lib/heroes";
import { ALL } from "../lib/news";
import { SITE_URL } from "../lib/site";

function dateOf(article) {
  const d = new Date(article.date);
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

export default function sitemap() {
  const now = new Date();
  const latestOverall = ALL.reduce((max, a) => {
    const d = dateOf(a);
    return d > max ? d : max;
  }, new Date(0));
  const latest = ALL.length ? latestOverall : now;
  const image = `${SITE_URL}/opengraph-image`;
  const staticRoutes = [
    { url: `${SITE_URL}/`, lastModified: latest, changeFrequency: "hourly", priority: 1, images: [image] },
    { url: `${SITE_URL}/kesfet`, lastModified: latest, changeFrequency: "hourly", priority: 0.9, images: [image] },
    { url: `${SITE_URL}/reels`, lastModified: latest, changeFrequency: "hourly", priority: 0.85, images: [image] },
    { url: `${SITE_URL}/kahramanlar`, lastModified: latest, changeFrequency: "weekly", priority: 0.9, images: [image] },
    { url: `${SITE_URL}/esyalar`, lastModified: latest, changeFrequency: "weekly", priority: 0.8, images: [image] },
    ...["hakkimizda", "iletisim", "gizlilik-politikasi", "kullanim-sartlari"].map(path => ({
      url: `${SITE_URL}/${path}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
      images: [image]
    }))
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
      priority: 0.8,
      images: [image]
    };
  });

  const articleRoutes = ALL.map(a => ({
    url: `${SITE_URL}/haber/${a.id}`,
    lastModified: dateOf(a),
    changeFrequency: "weekly",
    priority: 0.7,
    images: [image]
  }));

  const heroRoutes = HEROES.map(hero => ({
    url: `${SITE_URL}/kahraman/${hero.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
    images: [image]
  }));

  return [...staticRoutes, ...categoryRoutes, ...heroRoutes, ...articleRoutes];
}
