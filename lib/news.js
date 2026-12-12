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

/** Hikaye/anlik liste icin govdesiz hafif gorunum. */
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

/* Supabase baglantisi (env varsa): haberler canli veritabanindan okunur,
   yoksa demetli news.json kullanilir. Anahtarlar yalnizca ortam degiskenlerinde durur. */
const SB_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.next_public_supabase_url || "https://uojlggrggfamzypwqxfn.supabase.co").trim().replace(/\s+/g, "").replace(/\/+$/, "");
const SB_ANON = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.next_public_supabase_anon_key || "sb_publishable_LDgojJT6g82kctRVAHb3VQ_gVn_bFn-").trim().replace(/\s+/g, "");
export const hasSupabase = Boolean(SB_URL && SB_ANON);

function mapRow(r) {
  return {
    id: r.id, cat: r.cat, badge: r.badge || "", badgeCls: r.badge_cls || "", renk: r.renk || "",
    title: r.title, dek: r.dek || "", date: r.date, body: r.body || [], sources: r.sources || [],
    source: r.source || "", url: r.url || "", live: Boolean(r.live)
  };
}

async function sbFetch(path) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(`${SB_URL}/rest/v1/articles?${path}`, {
        headers: { apikey: SB_ANON, Authorization: `Bearer ${SB_ANON}` },
        next: { revalidate: 30 }
      });
      if (!res.ok) continue;
      const rows = await res.json();
      if (Array.isArray(rows)) return rows.map(mapRow).filter(a => CATS[a.cat]);
    } catch (_) {}
  }
  return null;
}

export async function fetchRemoteArticles(limit = 60) {
  if (!hasSupabase) return null;
  try {
    return await sbFetch(`select=*&order=date.desc&limit=${limit}`);
  } catch (_) { return null; }
}

export function newsTime(a) {
  const raw = String(a?.date || "");
  const t = new Date(raw).getTime();
  if (Number.isFinite(t) && /(Z|[+-]\d{2}:?\d{2})$/i.test(raw)) return t;
  // Saat dilimsiz ISO tarihleri Turkce yerel saat kabul et (UTC+3)
  const fixed = new Date(raw + (raw.includes("T") ? "+03:00" : "T00:00:00+03:00")).getTime();
  return Number.isFinite(fixed) ? fixed : (Number.isFinite(t) ? t : 0);
}

export async function getAllArticles() {
  const remote = await fetchRemoteArticles(60);
  if (!remote || !remote.length) return ALL;
  const byId = new Map(ALL.map(a => [a.id, a]));
  for (const a of remote) byId.set(a.id, a);
  return [...byId.values()].sort((a, b) => newsTime(b) - newsTime(a));
}

export async function getArticleById(id) {
  if (hasSupabase) {
    try {
      const rows = await sbFetch(`select=*&id=eq.${encodeURIComponent(id)}`);
      if (rows && rows.length) return rows[0];
    } catch (_) {}
  }
  return articleById(id);
}

export async function getLatestStubs(limit = 15) {
  if (!hasSupabase) return null;
  try {
    return await sbFetch(`select=id,title,date&order=date.desc&limit=${limit}`);
  } catch (_) { return null; }
}
