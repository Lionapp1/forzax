#!/usr/bin/env node
/* ForzaX – RSS beslemelerinden Galatasaray haberlerini çekip news.json üretir.
   Bağımlılık yok: Node 18+ (global fetch) yeterli. GitHub Actions / yerel kullanım. */

"use strict";

const fs = require("node:fs");
const path = require("node:path");

const FEEDS = [
  { url: "https://www.galatasaray.org/xml/gs.rss", source: "Galatasaray.org", official: true },
  { url: "https://news.google.com/rss/search?q=%22Galatasaray%20U19%22&hl=tr&gl=TR&ceid=TR:tr", source: "Google Haberler", stripSuffix: true, limit: 6 },
  { url: "https://ajansspor.com/feed", source: "Ajansspor" },
  { url: "https://www.fotomac.com.tr/rss/anasayfa", source: "Fotomaç" },
  { url: "https://www.hurriyet.com.tr/rss/spor", source: "Hürriyet" },
  { url: "https://www.haberturk.com/rss", source: "Habertürk" },
  { url: "https://www.irthaber.com/rss", source: "İrthaber" },
  { url: "https://www.aspor.com.tr/rss/anasayfa.xml", source: "A Spor" },
  { url: "https://www.sabah.com.tr/rss/anasayfa.xml", source: "Sabah" },
  { url: "https://news.google.com/rss/search?q=%22Galatasaray%20transfer%22&hl=tr&gl=TR&ceid=TR:tr", source: "Google Haberler Transfer", stripSuffix: true, limit: 6 },
  { url: "https://news.google.com/rss/search?q=Osimhen%20Galatasaray&hl=tr&gl=TR&ceid=TR:tr", source: "Google Haberler Osimhen", stripSuffix: true, limit: 6 },
  { url: "https://www.odatv.com/rss", source: "Odatv" },
  { url: "https://www.milliyet.com.tr/rss/spor.xml", source: "Milliyet" }
];

const MAX_ITEMS = 30;
const MAX_AGE_DAYS = 21;
const UA = "Mozilla/5.0 (compatible; ForzaXNewsBot/1.0; +https://github.com/Lionapp1/forzax)";
const OUT = path.join(__dirname, "..", "public", "news.json");

/* Yalnızca A takımı ve U19 futbol haberleri: diğer branşlar ve kulüp/idari haberler dışlanır. */
const OTHER_SPORT = /basketbol|voleybol|hentbol|sutopu|su-sporlari|atletizm|e-?spor|tenis|golf|formula|motosiklet|kad[ıi]n[- ]?futbol|kadin-futbol|kad[ıi]nlar|kadinlar/i;
const NOISE = /divan kurulu|genel kurul|kongre|vefat|başsağlığı|bilet|sponsor|toplantı|camiadan|taraft[aı]r[ıi]n dikkatine|dikkatine|canlı izle|ücretsiz hd|all football|bahis/i;
const GS = /galatasaray|\bgs\b|osimhen|ziyech|okan buruk|barış alper|torreira|muslera|sörloth|demiroviç|vlahoviç|ugochukwu|gabriel sara|deniz gül|uğurcan|sallai/i;
const YOUTH = /u19|u-19|futbol altyap[ıi]s[ıi]|galatasaray akademisi|gs akademisi|a tak[ıi]m[ıi]/i;
const FOOTBALL = /futbol|maç|gol|kadro|teknik direktör|süper lig|şampiyonlar ligi|türkiye kupas[ıi]|süper kupa|transfer|bonservis|forvet|kaleci|defans|orta saha/i;

function isWanted(a, feed) {
  const source = a.title + " " + a.dek + " " + a.url;
  if (OTHER_SPORT.test(source) || NOISE.test(source)) return false;
  if (feed.official) return /\/haber\/futbol\//i.test(a.url) && !/kadin-futbol/i.test(a.url);
  const headlineOrSlug = a.title + " " + a.url;
  return GS.test(headlineOrSlug) && (FOOTBALL.test(source) || YOUTH.test(source));
}

/* Kategori sınıflandırması (önce transfer, sonra maç, kalanı gündem). */
const TRANSFER = /transfer|bonservis|imza|sözleşme|menajer|kiralık|satış|satıl|gidiş|geliş|ayrılık|takviye|forvet arıyor|teklif/i;
const MAC = /maç|gol|beraberlik|galibiyet|mağlubiyet|yenilgi|lig|kupa|şampiyonlar|fikstür|hakem|var\b|ilk 11|kadro|puan|derbi/i;

function decode(s) {
  const named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", mdash: "—", ndash: "–" };
  return String(s)
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => safeChar(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => safeChar(parseInt(d, 10)))
    .replace(/&([a-z]+);/gi, (m, n) => (named[n.toLowerCase()] !== undefined ? named[n.toLowerCase()] : m));
}
function safeChar(n) { try { return String.fromCodePoint(n); } catch (_) { return ""; } }

function stripHtml(s) {
  const clean = value => String(value || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  // Bazı beslemeler HTML'i çift kodluyor; önce çözüp sonra tekrar temizle.
  return decode(clean(decode(clean(s))))
    .replace(/\s+/g, " ")
    .trim();
}

function textOf(block, tag) {
  const m = block.match(new RegExp("<" + tag + "\\b[^>]*>([\\s\\S]*?)<\\/" + tag + ">", "i"));
  if (!m) return "";
  let v = m[1].trim();
  const cd = v.match(/<!\[CDATA\[([\s\S]*?)\]\]>/i);
  if (cd) v = cd[1];
  return stripHtml(v);
}

function linkOf(block) {
  const m = block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i);
  if (m) return stripHtml(m[1]).split(/\s+/)[0].replace(/&amp;/g, "&");
  const a = block.match(/<link\b[^>]*href=["']([^"']+)["']/i);
  return a ? decode(a[1]) : "";
}

function idFrom(url) {
  let h = 0;
  const s = url || "";
  for (let i = 0; i < s.length; i++) { h = (h << 5) - h + s.charCodeAt(i); h |= 0; }
  return "live-" + Math.abs(h).toString(36);
}

function catOf(title, dek, url = "") {
  const ti = title.toLocaleLowerCase("tr");
  const t = (title + " " + dek).toLocaleLowerCase("tr");
  if (/u19|u-19/.test(`${ti} ${url.toLocaleLowerCase("tr")}`)) return "u19";
  if (TRANSFER.test(ti)) return "transfer";
  if (MAC.test(ti)) return "mac";
  if (TRANSFER.test(t)) return "transfer";
  if (MAC.test(t)) return "mac";
  return "gundem";
}

function parse(xml, feed) {
  const blocks = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  const out = [];
  for (const b of blocks) {
    let title = textOf(b, "title");
    if (feed.stripSuffix) title = title.replace(/\s+-\s+[^-]+$/, "").trim();
    const itemSource = textOf(b, "source") || feed.source;
    const url = linkOf(b);
    if (!title || !url || !/^https?:\/\//i.test(url)) continue;
    const desc = textOf(b, "description") || textOf(b, "content:encoded") || "";
    if (!isWanted({ title, dek: desc, url }, feed)) continue;
    const rawDate = textOf(b, "pubDate") || textOf(b, "dc:date");
    const d = rawDate ? new Date(rawDate) : new Date();
    const date = isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
    if (Date.now() - new Date(date).getTime() > MAX_AGE_DAYS * 864e5) continue;
    const dek = desc.length > 260 ? desc.slice(0, 257).replace(/\s+\S*$/, "") + "…" : desc;
    out.push({
      id: idFrom(url),
      cat: catOf(title, desc, url),
      badge: "Canlı",
      badgeCls: "gold",
      renk: "",
      title,
      dek: dek || title,
      date,
      body: [desc || title],
      sources: [[itemSource + " – orijinal haber", url]],
      source: itemSource,
      url,
      live: true
    });
  }
  return out;
}

async function fetchFeed(feed) {
  const res = await fetch(feed.url, {
    headers: { "User-Agent": UA, Accept: "application/rss+xml, application/xml, text/xml, */*" },
    signal: AbortSignal.timeout(20000)
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const xml = await res.text();
  if (!/<rss|<feed/i.test(xml)) throw new Error("RSS değil");
  const parsed = parse(xml, feed).sort((a, b) => new Date(b.date) - new Date(a.date));
  const items = feed.limit ? parsed.slice(0, feed.limit) : parsed;
  console.log("  " + feed.source + ": " + items.length + " haber");
  return items;
}

(async () => {
  console.log("ForzaX haber çekimi – " + new Date().toISOString());
  const settled = await Promise.allSettled(FEEDS.map(fetchFeed));
  let all = [];
  settled.forEach((r, i) => {
    if (r.status === "fulfilled") all = all.concat(r.value);
    else console.warn("  " + FEEDS[i].source + " atlandı: " + r.reason.message);
  });

  const tokenSet = title => new Set(
    String(title || "").toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]+/gu, " ").split(/\s+/).filter(t => t.length > 2)
  );
  const exactSeen = new Set();
  const kept = [];
  const sorted = [...all].sort((a, b) => new Date(b.date) - new Date(a.date));
  for (const item of sorted) {
    const exactKey = item.title.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]+/gu, "");
    if (!exactKey || exactSeen.has(exactKey)) continue;
    const tokens = tokenSet(item.title);
    const nearDuplicate = kept.some(prev => {
      if (prev.cat !== item.cat) return false;
      if (Math.abs(new Date(prev.date).getTime() - new Date(item.date).getTime()) > 2 * 864e5) return false;
      const prevTokens = tokenSet(prev.title);
      let intersection = 0;
      tokens.forEach(token => { if (prevTokens.has(token)) intersection++; });
      const union = new Set([...tokens, ...prevTokens]).size || 1;
      return intersection / union >= 0.38;
    });
    if (nearDuplicate) continue;
    exactSeen.add(exactKey);
    kept.push(item);
    if (kept.length >= MAX_ITEMS) break;
  }
  const items = kept;

  if (!items.length) {
    console.warn("Hiç haber çekilemedi; mevcut news.json korunuyor.");
    return;
  }

  // Supabase bagliysa haberler oraya yazilir; news.json yazilmaz (bosa deploy yok).
  const SB_URL = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim().replace(/\s+/g, "").replace(/\/+$/, "");
  const SB_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim().replace(/\s+/g, "");
  if (SB_URL && SB_KEY) {
    const rows = items.map(a => ({
      id: a.id, cat: a.cat, badge: a.badge || "", badge_cls: a.badgeCls || "", renk: a.renk || "",
      title: a.title, dek: a.dek || "", date: a.date, body: a.body || [], sources: a.sources || [],
      source: a.source || "", url: a.url || "", live: Boolean(a.live), updated_at: new Date().toISOString()
    }));
    const res = await fetch(`${SB_URL}/rest/v1/articles`, {
      method: "POST",
      headers: {
        apikey: SB_KEY,
        Authorization: `Bearer ${SB_KEY}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal"
      },
      body: JSON.stringify(rows)
    });
    if (!res.ok) throw new Error("Supabase yazma hatasi: " + res.status + " " + (await res.text()).slice(0, 300));
    // 45 gunden eski haberleri arsivden temizle (en iyi caba)
    try {
      const cutoff = new Date(Date.now() - 45 * 864e5).toISOString();
      await fetch(`${SB_URL}/rest/v1/articles?date=lt.${encodeURIComponent(cutoff)}`, {
        method: "DELETE",
        headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` }
      });
    } catch (_) {}
    console.log(`Supabase'e yazildi: ${rows.length} haber (news.json atlandi, deploy yok).`);
    return;
  }

  if (fs.existsSync(OUT)) {
    try {
      const prev = JSON.parse(fs.readFileSync(OUT, "utf8"));
      if (JSON.stringify(prev.items) === JSON.stringify(items)) {
        console.log("İçerik değişmedi; news.json aynı bırakıldı (boşa deploy yok).");
        return;
      }
    } catch (_) { /* bozuk dosya varsa yeniden yaz */ }
  }

  fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), items }, null, 2) + "\n");
  console.log("Yazıldı: " + OUT + " (" + items.length + " haber)");
})().catch(e => { console.error(e); process.exitCode = 1; });
