import raw from "../public/news.json";
import { ART, CATS } from "./articles";

/** news.json GitHub Actions tarafından güncellenir; derivation build sırasında yapılır. */
export const LIVE = (raw.items || []).filter(
  a => a && a.id && a.title && a.cat && CATS[a.cat] && a.url && Array.isArray(a.sources)
);
export const LIVE_AT = raw.generatedAt || "";

export const ALL = LIVE.concat(ART);

export function articleById(id) {
  return ALL.find(a => a.id === id) || null;
}

/** Stories/Reels için gövdesiz hafif görünüm. */
export function toStoryArticle(a) {
  return {
    id: a.id,
    title: a.title,
    dek: a.dek,
    cat: a.cat,
    date: a.date,
    badge: a.badge,
    renk: a.renk,
    source: a.source,
    live: Boolean(a.live)
  };
}

/** İstemci bileşenlerine yalnızca gereken alanları gönderir. */
export function toClientArticle(a) {
  return {
    id: a.id,
    title: a.title,
    dek: a.dek,
    body: a.body || [],
    cat: a.cat,
    date: a.date,
    badge: a.badge,
    badgeCls: a.badgeCls,
    renk: a.renk,
    source: a.source,
    live: Boolean(a.live)
  };
}
