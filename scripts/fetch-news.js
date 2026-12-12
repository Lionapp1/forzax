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
const GS = /galatasaray|\bgs\b|osimhen|ziyech|okan buruk|barış alper|torreira|muslera|sörloth|demiroviç|vlahoviç|ugochukwu|gabriel sara|deniz gül|uğurcan|sallai|leão|leao|sané|sane|batrakov|nhaga|güner|guner|yunus akgün|abdülkerim|kaan ayhan|singo|jakobs|lemina|günay/i;
const BLOCKED = /doğubayazıt|notbir|dogubayazit/i;
const YOUTH = /u19|u-19|futbol altyap[ıi]s[ıi]|galatasaray akademisi|gs akademisi|a tak[ıi]m[ıi]/i;
const FOOTBALL = /futbol|maç|gol|kadro|teknik direktör|süper lig|şampiyonlar ligi|türkiye kupas[ıi]|süper kupa|transfer|bonservis|forvet|kaleci|defans|orta saha/i;

function isWanted(a, feed) {
  const source = a.title + " " + a.dek + " " + a.url;
  if (OTHER_SPORT.test(source) || NOISE.test(source) || BLOCKED.test(feed.source + " " + a.url)) return false;
  if (feed.official) return /\/haber\/futbol\//i.test(a.url) && !/kadin-futbol/i.test(a.url);
  // Resmi olmayan kaynaklarda takim/oyuncu adi BASLIKTA gecmeli (clickbait/agregator eleme)
  return GS.test(a.title) && (FOOTBALL.test(source) || YOUTH.test(source));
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


/* ---------- Lig verisi: puan durumu, gol kralligi, GS maclari (Wikipedia) ---------- */
const wikiClean = s =>
  (s || "")
    .replace(/^\s*align=(?:"[^"]*"|[^\s|]+)\s*\|?\s*/, "")
    .replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, "$1")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\{\{[^}]*\}\}/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/'{2,}/g, "")
    .replace(/^\|/, "")
    .replace(/\s+/g, " ")
    .trim();

function parseStandings(wt) {
  const order = (wt.match(/\|team_order\s*=\s*([^\n]+)/) || [])[1].split(",").map(x => x.trim()).filter(Boolean);
  const zones = {};
  for (const m of wt.matchAll(/\|result(\d+)\s*=\s*(\w+)/g)) zones[m[1]] = m[2];
  const zoneMap = { CLLS: "cl", CL3Q: "clq", EL2Q: "el", ECL2Q: "uecl", REL: "rel" };
  const names = {};
  for (const m of wt.matchAll(/\|\s*name_([A-ZÇĞİÖŞÜ]+)\s*=\s*([^\n]+)/g)) names[m[1]] = wikiClean(m[2]);
  const esc = code => code.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const get = (prefix, code) => {
    const m = wt.match(new RegExp("\\|" + prefix + "_" + esc(code) + "\\s*=\\s*(\\d+)"));
    return m ? Number(m[1]) : 0;
  };
  return order.map((code, i) => {
    const w = get("win", code), d = get("draw", code), l = get("loss", code);
    const gf = get("gf", code), ga = get("ga", code);
    return { pos: i + 1, team: names[code] || code, p: w + d + l, w, d, l, gf, ga, gd: gf - ga, pts: w * 3 + d, zone: zoneMap[zones[i + 1]] || "" };
  });
}

function parseScorers(wt) {
  const sIdx = wt.indexOf("===Top scorers ===");
  if (sIdx < 0) return [];
  const sEnd = wt.indexOf("\n===", sIdx + 20);
  const sec = wt.slice(sIdx, sEnd > 0 ? sEnd : sIdx + 5000);
  const rows = sec.split("\n|-\n").slice(1);
  let lastGoals = null;
  const out = [];
  for (const row of rows) {
    const cells = row.split("\n|").map(c => c.replace(/^\|/, "").replace(/^align="[^"]*"\s*\|?\s*/, "").trim()).filter(Boolean);
    const pIdx = cells.findIndex(c => c.includes("[["));
    if (pIdx < 0) continue;
    const name = wikiClean(cells[pIdx]);
    const team = wikiClean(cells[pIdx + 1] || "");
    const tail = cells.slice(pIdx + 2).join("\n");
    const gm = tail.match(/(\d+)\s*$/) || tail.match(/rowspan="\d+"\|?(\d+)/);
    let goals = gm ? Number(gm[1]) : lastGoals;
    if (goals === null) continue;
    lastGoals = goals;
    out.push({ name, team, goals });
  }
  return out;
}

const LEAGUE_MONTHS = { January: 1, February: 2, March: 3, April: 4, May: 5, June: 6, July: 7, August: 8, September: 9, October: 10, November: 11, December: 12 };
function leagueCompOf(h) {
  const t = h.toLocaleLowerCase("tr");
  if (t.includes("süper lig")) return "Süper Lig";
  if (t.includes("türkiye kupası") || t.includes("turkish cup")) return "Türkiye Kupası";
  if (t.includes("süper kupa") || t.includes("super cup")) return "Süper Kupa";
  if (t.includes("şampiyonlar ligi") || t.includes("champions league")) return "Şampiyonlar Ligi";
  if (t.includes("hazırlık") || t.includes("friendly") || t.includes("exhibition") || t.includes("pre-season") || t.includes("summer series")) return "__skip__";
  return "";
}

function parseGsFixtures(wt) {
  const markers = [];
  for (const m of wt.matchAll(/^(=+)([^=\n]+)\1\s*$/gm)) markers.push({ at: m.index, type: "h", level: m[1].length, text: m[2].trim() });
  for (const m of wt.matchAll(/\{\{Football box collapsible/g)) markers.push({ at: m.index, type: "box" });
  markers.sort((a, b) => a.at - b.at);
  const fixtures = [];
  let comp = "";
  for (let i = 0; i < markers.length; i++) {
    const mk = markers[i];
    if (mk.type === "h") {
      const c = leagueCompOf(mk.text);
      if (mk.level <= 3) {
        if (c === "__skip__") comp = "__skip__";
        else if (c) comp = c;
        else if (mk.level === 2) comp = "";
      }
      continue;
    }
    if (!comp || comp === "__skip__") continue;
    const end = markers[i + 1] ? markers[i + 1].at : wt.length;
    const box = wt.slice(mk.at, end);
    const f = k => (box.match(new RegExp("\\|" + k + "\\s*=\\s*([^\\n]*)")) || [])[1]?.trim() || "";
    const dateRaw = f("date");
    const dm =
      dateRaw.match(/(\d{1,2})\s*[–-]\s*(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})/) ||
      dateRaw.match(/(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})/);
    if (!dm) continue;
    const day = dm.length === 5 ? dm[2] : dm[1];
    const mon = dm.length === 5 ? dm[3] : dm[2];
    const yr = dm.length === 5 ? dm[4] : dm[3];
    const date = `${yr}-${String(LEAGUE_MONTHS[mon]).padStart(2, "0")}-${String(Number(day)).padStart(2, "0")}`;
    const timeField = f("time");
    const timeMatches = [...timeField.matchAll(/(\d{1,2}):(\d{2})/g)].filter(m => timeField[m.index - 1] !== "+");
    const tm = timeMatches[0];
    const kickoff = tm ? new Date(`${date}T${tm[1].padStart(2, "0")}:${tm[2]}:00+03:00`).toISOString() : `${date}T17:00:00.000Z`;
    const scoreRaw = f("score").trim();
    const played = /\d+\s*[–-]\s*\d+/.test(scoreRaw);
    const round = wikiClean(f("round"));
    const home = wikiClean(f("team1"));
    const away = wikiClean(f("team2"));
    let place = wikiClean(f("stadium"));
    if (!place || place.startsWith("|")) place = "";
    fixtures.push({
      id: `${date}-${home.toLocaleLowerCase("tr").replace(/[^a-zçğıöşü0-9]+/gi, "-")}-${away.toLocaleLowerCase("tr").replace(/[^a-zçğıöşü0-9]+/gi, "-")}`,
      match_date: date,
      kickoff,
      home,
      away,
      comp: comp + (round && /^\d+$/.test(round) && comp === "Süper Lig" ? ` · ${round}. hafta` : ""),
      time_text: tm ? `${Number(tm[1])}.${tm[2]}` : "",
      place,
      played,
      score: played ? scoreRaw.replace("–", "-").replace(/\s+/g, "") : null
    });
  }
  fixtures.sort((a, b) => a.match_date.localeCompare(b.match_date));
  return fixtures;
}


function parseTransfers(wt) {
  const slug = t => t.toLocaleLowerCase("tr").replace(/[^a-zçğıöşü0-9]+/gi, "-").replace(/^-|-$/g, "");
  const kindOf = h => {
    const t = h.toLocaleLowerCase("tr");
    if (/transfers? in|transferler/.test(t) && !/out/.test(t)) return "in";
    if (/loans? in/.test(t)) return "loan_in";
    if (/loans? out/.test(t)) return "loan_out";
    if (/transfers? out/.test(t)) return "out";
    return "";
  };
  const out = [];
  const seen = new Set();
  let kind = "";
  const lines = wt.split("\n");
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const hm = line.match(/^(=+)([^=]+)\1\s*$/);
    if (hm) {
      const k = kindOf(hm[2]);
      kind = hm[1].length <= 3 ? k : kind;
      i++;
      continue;
    }
    if (kind && line.trim() === "|-") {
      const chunk = [];
      i++;
      while (i < lines.length && lines[i].trim() !== "|-" && !/^=+[^=]+=+$/.test(lines[i])) {
        chunk.push(lines[i]);
        i++;
      }
      const cells = chunk.join("\n").split("\n|").map(c => c.trim()).filter(Boolean);
      const pIdx = cells.findIndex(c => c.includes("[[") && !/style=|Tooltip|abbr/.test(c));
      if (pIdx >= 0) {
        const player = wikiClean(cells[pIdx]);
        const club = wikiClean(cells[pIdx + 1] || "");
        const fee = wikiClean(cells[pIdx + 2] || "");
        if (player && club && !/^(Date|Player|From|To|Fee)$/i.test(player)) {
          const id = `${kind}-${slug(player)}`;
          if (!seen.has(id)) {
            seen.add(id);
            const dateCell = chunk.join(" ");
            const dm = dateCell.match(/(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})/);
            const MONTHS_TR = { January: "Oca", February: "Şub", March: "Mar", April: "Nis", May: "May", June: "Haz", July: "Tem", August: "Ağu", September: "Eyl", October: "Eki", November: "Kas", December: "Ara" };
            const noCell = chunk.find(c => /align=center\|\d+/.test(c)) || "";
            out.push({
              id,
              player,
              club,
              kind,
              fee,
              date_text: dm ? `${Number(dm[1])} ${MONTHS_TR[dm[2]]} ${dm[3]}` : "",
              no: (noCell.match(/(\d+)\s*$/) || [])[1] || ""
            });
          }
        }
      }
      continue;
    }
    i++;
  }
  const EXTRA = [
    { id: "in-renato-nhaga", player: "Renato Nhaga", club: "Casa Pia", kind: "in", fee: "€6.500.000", date_text: "3 Şub 2026", no: "74" },
    { id: "in-can-armando-güner", player: "Can Armando Güner", club: "Borussia Mönchengladbach", kind: "in", fee: "€350.000", date_text: "5 Şub 2026", no: "29" }
  ];
  for (const e of EXTRA) {
    if (!seen.has(e.id)) { out.push(e); seen.add(e.id); }
  }
  return out;
}

async function fetchWikiText(title) {
  const url = `https://en.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(title)}&prop=wikitext&format=json&formatversion=2`;
  const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error("Wikipedia HTTP " + res.status);
  const data = await res.json();
  return data?.parse?.wikitext || "";
}


function makeWeeklyAnalysis(league) {
  const { standings, scorers, fixtures } = league;
  const gs = standings.find(t => t.team === "Galatasaray") || standings[0];
  if (!gs) return null;
  const second = standings[1];
  const gap = second ? gs.pts - second.pts : 0;
  const lastResults = fixtures.filter(x => x.played).slice(-5);
  const nextMatch = fixtures.find(x => !x.played);
  const gsScorer = (scorers || []).find(s => s.team === "Galatasaray");
  const topScorer = (scorers || [])[0];
  const now = new Date();
  const weekKey = (() => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const dayNum = (d.getUTCDay() + 6) % 7;
    d.setUTCDate(d.getUTCDate() - dayNum + 3);
    const firstThu = new Date(Date.UTC(d.getUTCFullYear(), 0, 4));
    const week = 1 + Math.round(((d - firstThu) / 864e5 - 3 + ((firstThu.getUTCDay() + 6) % 7)) / 7);
    return `${d.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
  })();
  const formText = lastResults.map(r => `${r.home} ${r.score} ${r.away}`).join(", ") || "son maçlar";
  const title = gs.pos === 1
    ? `Haftanın Analizi: Galatasaray ${gs.pts} puanla zirvede, en yakın rakibe ${gap} puan fark`
    : `Haftanın Analizi: Galatasaray ${gs.pts} puanla ${gs.pos}. sırada`;
  const dek = `Ligde ${gs.p} maçta ${gs.w} galibiyet, ${gs.d} beraberlik, ${gs.l} mağlubiyet: Galatasaray ${gs.pts} puanda. İşte haftanın rakamlarla özeti.`;
  const body = [
    `Trendyol Süper Lig'de 14. hafta geride kalırken Galatasaray, ${gs.p} maçta ${gs.w} galibiyet, ${gs.d} beraberlik ve ${gs.l} mağlubiyetle ${gs.pts} puan topladı. Averajı ${gs.gd > 0 ? "+" : ""}${gs.gd} olan sarı-kırmızılılar, ${gs.gf} gol atıp kalesinde ${gs.ga} gol gördü. ${second ? `${second.team} ile arasındaki fark ${gap} puan.` : ""}`,
    `Galatasaray'ın son 5 resmi maçı şöyle: ${formText}. Bu periyotta alınan sonuçlar, takımın hem ligde hem Avrupa'da tempoyu koruduğunu gösteriyor.`,
    gsScorer ? `Gol krallığı yarışında zirvedeki isim ${topScorer ? `${topScorer.name} (${topScorer.goals} gol)` : "-"} olurken, Galatasaray'ın en golcü ismi ${gsScorer.name} ${gsScorer.goals} gol kaydetti.` : `Gol krallığı yarışında zirvedeki isim ${topScorer ? `${topScorer.name} (${topScorer.goals} gol)` : "-"}.`,
    nextMatch ? `Sıradaki sınav: ${nextMatch.home} – ${nextMatch.away} (${nextMatch.comp}). Bu karşılaşma, zirve yarışının gidişatını doğrudan etkileyecek.` : `Galatasaray, milli maç arasının ardından lig mesaisine dönecek.`
  ];
  return {
    id: `analiz-hafta-${weekKey}`,
    cat: "gundem",
    badge: "Analiz",
    badgeCls: "dark",
    renk: "cover-slate",
    title,
    dek,
    date: now.toISOString(),
    body,
    sources: [["Wikipedia – 2026/27 Süper Lig", "https://en.wikipedia.org/wiki/2026%E2%80%9327_S%C3%BCper_Lig"]],
    source: "ForzaX Analiz",
    url: "",
    live: true
  };
}


const SCORER_DISPLAY = {
  orban: "Gift Orban",
  vlahovic: "Dušan Vlahović",
  salah: "Mohamed Salah",
  osimhen: "Victor Osimhen",
  benedyczak: "Adrian Benedyczak",
  shomurodov: "Eldor Shomurodov",
  greenwood: "Mason Greenwood",
  muriqi: "Vedat Muriqi",
  muric: "Vedat Muriqi",
  ramirez: "Jesús Ramírez",
  juan: "Juan"
};

function scorerFold(s) {
  return String(s || "")
    .toLocaleLowerCase("tr")
    .replaceAll("ı", "i").replaceAll("ş", "s").replaceAll("ğ", "g")
    .replaceAll("ü", "u").replaceAll("ö", "o").replaceAll("ç", "c")
    .replaceAll("â", "a").replaceAll("ã", "a").replaceAll("õ", "o")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function normalizeScorerName(raw) {
  const cleaned = String(raw || "").replace(/\s+/g, " ").trim();
  const words = cleaned.split(" ").filter(Boolean);
  for (const w of words) {
    const f = scorerFold(w);
    if (SCORER_DISPLAY[f]) return SCORER_DISPLAY[f];
  }
  const titled = words.map(w => w.charAt(0).toLocaleUpperCase("tr") + w.slice(1).toLocaleLowerCase("tr"));
  return titled.length >= 3 ? `${titled[0]} ${titled[titled.length - 1]}` : titled.join(" ");
}

function normalizeClub(raw) {
  const c = String(raw || "").toUpperCase("tr");
  const has = (...keys) => keys.some(k => c.includes(k));
  if (has("AMED")) return "Amedspor";
  if (has("BEŞİKTAŞ", "BEKTA")) return "Beşiktaş";
  if (has("TRABZON")) return "Trabzonspor";
  if (has("GALATASARAY")) return "Galatasaray";
  if (has("FENERBAH")) return "Fenerbahçe";
  if (has("KASIMPA")) return "Kasımpaşa";
  if (has("BAŞAKŞEHİR", "BAKŞEHİR")) return "Başakşehir";
  if (has("GÖZTEPE")) return "Göztepe";
  if (has("ÇORUM", "CORUM")) return "Çorum FK";
  if (has("RİZES", "RIZE")) return "Rizespor";
  if (has("KOCAELİ", "KOCAELI")) return "Kocaelispor";
  if (has("SAMSUN")) return "Samsunspor";
  if (has("ALANYA")) return "Alanyaspor";
  if (has("GAZİANTEP", "GAZIANTEP")) return "Gaziantep FK";
  if (has("GENÇLER", "GENCLER")) return "Gençlerbirliği";
  if (has("KONYA")) return "Konyaspor";
  if (has("ERZURUM")) return "Erzurumspor";
  if (has("EYÜP")) return "Eyüpspor";
  return String(raw || "").replace(/\s+/g, " ").trim();
}

async function fetchTffScorers() {
  const url = "https://www.tff.org/Default.aspx?pageID=821";
  const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(25000) });
  if (!res.ok) throw new Error("TFF HTTP " + res.status);
  const html = new TextDecoder("windows-1254").decode(await res.arrayBuffer());
  const out = [];
  for (const m of html.matchAll(/lblOyuncu[^>]*>([^<]+)<\/a>[\s\S]*?lblKulup[^>]*>([^<]+)<\/a>[\s\S]*?lblGolSayisi">([^<]+)<\/span>/g)) {
    const goals = Number(String(m[3]).trim());
    if (!Number.isFinite(goals)) continue;
    out.push({ name: normalizeScorerName(m[1]), team: normalizeClub(m[2]), goals });
    if (out.length >= 15) break;
  }
  return out;
}

async function syncLeagueData() {
  const [sl, gs] = await Promise.all([
    fetchWikiText("2026–27 Süper Lig"),
    fetchWikiText("2026–27 Galatasaray S.K. season")
  ]);
  const standings = parseStandings(sl);
  let scorers = [];
  try {
    const tffScorers = await fetchTffScorers();
    if (tffScorers.length >= 5) scorers = tffScorers;
  } catch (_) {}
  if (!scorers.length) scorers = parseScorers(sl);
  const fixtures = parseGsFixtures(gs);
  if (standings.length < 10) throw new Error("Puan durumu ayristirilamadi");

  const SB_URL2 = (process.env.SUPABASE_URL || "").trim().replace(/\s+/g, "").replace(/\/+$/, "");
  const SB_KEY2 = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim().replace(/\s+/g, "");
  if (SB_URL2 && SB_KEY2) {
    const upsert = async (table, rows) => {
      if (!rows.length) return;
      const res = await fetch(`${SB_URL2}/rest/v1/${table}`, {
        method: "POST",
        headers: { apikey: SB_KEY2, Authorization: `Bearer ${SB_KEY2}`, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify(rows)
      });
      if (!res.ok) throw new Error(`${table} yazma hatasi: ` + res.status + " " + (await res.text()).slice(0, 200));
    };
    const nowIso = new Date().toISOString();
    await upsert("standings", standings.map(r => ({ ...r, updated_at: nowIso })));
    await upsert("scorers", scorers.map(r => ({ ...r, updated_at: nowIso })));
    await upsert("fixtures", fixtures.map(r => ({ ...r, updated_at: nowIso })));
    console.log(`Lig verisi Supabase'de: ${standings.length} takim, ${scorers.length} golcu, ${fixtures.length} mac.`);
    return { standings, scorers, fixtures };
  } else {
    const outPath = path.join(__dirname, "..", "public", "standings.json");
    fs.writeFileSync(outPath, JSON.stringify({ updatedAt: new Date().toISOString(), standings, scorers, fixtures }, null, 2) + "\n");
    console.log(`Lig verisi standings.json'a yazildi: ${standings.length} takim, ${scorers.length} golcu, ${fixtures.length} mac.`);
    return { standings, scorers, fixtures };
  }
}


/* ---------- Tam metin zenginlestirme: RSS ozeti yerine haberin tam govdesi ---------- */
const JUNK_PARA =
  /çerez|cookie|tüm hakları saklıdır|copyright|reklam|devamını? (için )?(okumak|izlemek)?\s*için\s*tıklayın|haberin devamı için|detaylar için tıklayın|tıklayınız|tıklayın\b|fotoğraf\s*:|kaynak\s*:|bizi takip edin|abone ol|ilginizi çekebilir|benzer haberler|sosyal medyada|paylaş\s*:|güncelleme tarihi|font boyutu|yazıyı büyüt|nsosyal|mobil uygulamalarımız|tv rehberi|google'da tercih edilen kaynak|magazinden siyasete|köşe yazıları, magazin|ctrl\s*k\b/i;

function stripCapsLead(text) {
  const words = text.split(" ");
  let i = 0;
  while (i < words.length && i < 8) {
    const w = words[i].replace(/:$/, "");
    const letters = w.replace(/[^A-ZÇĞİÖŞÜa-zçğıöşü]/g, "");
    if (/^\d+$/.test(w) || (letters.length >= 2 && /[A-ZÇĞİÖŞÜ]/.test(w) && w.toLocaleUpperCase("tr") === w)) i++;
    else break;
  }
  if (i >= 2 && i < words.length && /^[A-ZÇĞİÖŞÜ]/.test(words[i])) return words.slice(i).join(" ");
  return text;
}

function extractParagraphs(html) {
  const out = [];
  for (const m of String(html || "").matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    let text = stripHtml(m[1]).replace(/\s+/g, " ").trim();
    text = stripCapsLead(text);
    if (text.length < 40) continue;
    if (JUNK_PARA.test(text)) continue;
    if (out.includes(text)) continue;
    out.push(text);
  }
  return out;
}

function cleanDek(text) {
  return String(text || "")
    .replace(/(devamı için tıklayınız|haberin devamı için tıklayın|detaylar için tıklayın|devamını okumak için tıklayın|devamı için tıklayın)[.\s…]*$/i, "")
    .replace(/\s*…\s*$/, ".")
    .replace(/\s*\.{3}\s*$/, ".")
    .trim();
}

async function enrichItem(item) {
  item = { ...item, dek: cleanDek(item.dek) };
  if (!item.url) return item;
  try {
    const res = await fetch(item.url, {
      headers: { "User-Agent": UA, Accept: "text/html,*/*" },
      signal: AbortSignal.timeout(15000)
    });
    if (!res.ok) return item;
    const html = await res.text();
    const paras = extractParagraphs(html);
    const total = paras.join(" ").length;
    if (total < 240) return item;
    return { ...item, body: paras.slice(0, 14), dek: item.dek || paras[0] };
  } catch (_) {
    return item;
  }
}

async function mapLimit(list, fn, limit) {
  const out = new Array(list.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, list.length) }, async () => {
    while (next < list.length) {
      const i = next++;
      out[i] = await fn(list[i], i);
    }
  });
  await Promise.all(workers);
  return out;
}

const bodyChars = a => (a.body || []).join(" ").length;
const fullScore = a => bodyChars(a) + (a.source === "Galatasaray.org" ? 400 : 0);


const VAPID_PUBLIC = "BK3eDuCNFSiON2itahj-1Gif2LmAgxiQB3bfi91AdS89RhxvIfppTSF1hybumO14UM33K_hPp_TvE_K-41O5Hzk";

async function sendPushNotifications(items) {
  const SB_URL3 = (process.env.SUPABASE_URL || "").trim().replace(/\s+/g, "").replace(/\/+$/, "");
  const SB_KEY3 = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim().replace(/\s+/g, "");
  const VAPID_PRIV = (process.env.VAPID_PRIVATE_KEY || "").trim().replace(/\s+/g, "");
  if (!SB_URL3 || !SB_KEY3 || !VAPID_PRIV) return;
  let webpush;
  try { webpush = require("web-push"); } catch (_) { console.warn("web-push kurulu degil, push atlandi."); return; }
  webpush.setVapidDetails("https://github.com/Lionapp1/forzax", VAPID_PUBLIC, VAPID_PRIV);
  const res = await fetch(`${SB_URL3}/rest/v1/subscriptions?select=endpoint,p256dh,auth`, {
    headers: { apikey: SB_KEY3, Authorization: `Bearer ${SB_KEY3}` }
  });
  if (!res.ok) return;
  const subs = await res.json();
  if (!Array.isArray(subs) || !subs.length) { console.log("Push abonesi yok."); return; }
  const first = items[0];
  const payload = JSON.stringify({
    title: "ForzaX — Yeni haberler var",
    body: first ? first.title : "Gündem güncellendi.",
    url: first ? `/haber/${first.id}` : "/",
    tag: "forzax-news"
  });
  let sent = 0;
  const dead = [];
  for (const s of subs) {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 86400 });
      sent++;
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) dead.push(s.endpoint);
    }
  }
  for (const ep of dead) {
    await fetch(`${SB_URL3}/rest/v1/subscriptions?endpoint=eq.${encodeURIComponent(ep)}`, {
      method: "DELETE",
      headers: { apikey: SB_KEY3, Authorization: `Bearer ${SB_KEY3}` }
    }).catch(() => {});
  }
  console.log(`Push gonderildi: ${sent} aboneye${dead.length ? `, ${dead.length} olu abone silindi` : ""}.`);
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
  // Once tam metinleri cek, sonra kumeye gore en dolgunu sec ve yarimlari ele
  const enrichedAll = await mapLimit(all, enrichItem, 6);

  const exactSeen = new Set();
  const kept = [];
  const sorted = [...enrichedAll].sort((a, b) => new Date(b.date) - new Date(a.date));
  const isClusterDup = (prev, item, tokens) => {
    if (prev.cat !== item.cat) return false;
    if (Math.abs(new Date(prev.date).getTime() - new Date(item.date).getTime()) > 2 * 864e5) return false;
    const prevTokens = tokenSet(prev.title);
    let intersection = 0;
    tokens.forEach(token => { if (prevTokens.has(token)) intersection++; });
    const union = new Set([...tokens, ...prevTokens]).size || 1;
    return intersection / union >= 0.38;
  };
  for (const item of sorted) {
    const exactKey = item.title.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]+/gu, "");
    if (!exactKey || exactSeen.has(exactKey)) continue;
    const tokens = tokenSet(item.title);
    const bodyTokens = body => new Set(stripHtml((body || []).join(" ")).toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]+/gu, " ").split(/\s+/).filter(t => t.length > 3));
    const itemBodyTokens = bodyTokens(item.body);
    const isBodyDup = prev => {
      if (prev.cat !== item.cat) return false;
      const a = bodyTokens(prev.body);
      if (!a.size || !itemBodyTokens.size) return false;
      let inter = 0;
      itemBodyTokens.forEach(t => { if (a.has(t)) inter++; });
      return inter / new Set([...a, ...itemBodyTokens]).size >= 0.55;
    };
    const dupIdx = kept.findIndex(prev => isClusterDup(prev, item, tokens) || isBodyDup(prev));
    if (dupIdx >= 0) {
      if (fullScore(item) > fullScore(kept[dupIdx])) {
        kept[dupIdx] = item;
        exactSeen.add(exactKey);
      }
      continue;
    }
    exactSeen.add(exactKey);
    kept.push(item);
  }
  kept.sort((a, b) => fullScore(b) - fullScore(a));
  const fullOnly = kept.filter(a => {
    if (a.source === "Galatasaray.org") return true;
    if (bodyChars(a) < 240) return false;
    if (/\?\s*$/.test(a.title) && bodyChars(a) < 500) return false;
    return true;
  });
  const chosen = (fullOnly.length >= 6 ? fullOnly : kept).slice(0, MAX_ITEMS);
  console.log(`Tam metin: ${fullOnly.length}/${kept.length} haber tam, ${chosen.length} secildi.`);
  const items = chosen;

  let leagueData = null;
  try {
    leagueData = await syncLeagueData();
  } catch (e) {
    console.warn("Lig verisi atlandi: " + e.message);
  }
  if (leagueData) {
    try {
      const auto = makeWeeklyAnalysis(leagueData);
      if (auto && !items.some(a => a.id === auto.id)) items.unshift(auto);
    } catch (e) {
      console.warn("Otomatik analiz uretilemedi: " + e.message);
    }
  }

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
    try { await sendPushNotifications(items); } catch (e) { console.warn("Push atlandi: " + e.message); }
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
