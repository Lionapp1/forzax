// Süper Lig 2026/27 puan durumu (7 Aralık 2026 itibarıyla) ve Galatasaray fikstürü.
export const STANDINGS = [
  { pos: 1, team: "Galatasaray", p: 14, w: 11, d: 2, l: 1, gf: 33, ga: 19, pts: 35, zone: "cl" },
  { pos: 2, team: "Trabzonspor", p: 14, w: 11, d: 1, l: 2, gf: 31, ga: 8, pts: 34, zone: "clq" },
  { pos: 3, team: "Beşiktaş", p: 14, w: 9, d: 2, l: 3, gf: 34, ga: 17, pts: 29, zone: "el" },
  { pos: 4, team: "Amedspor", p: 14, w: 8, d: 3, l: 3, gf: 31, ga: 19, pts: 27, zone: "uecl" },
  { pos: 5, team: "Fenerbahçe", p: 14, w: 7, d: 3, l: 4, gf: 36, ga: 14, pts: 24, zone: "" },
  { pos: 6, team: "Başakşehir", p: 14, w: 7, d: 3, l: 4, gf: 30, ga: 22, pts: 24, zone: "" },
  { pos: 7, team: "Kasımpaşa", p: 14, w: 6, d: 6, l: 2, gf: 22, ga: 16, pts: 24, zone: "" },
  { pos: 8, team: "Kocaelispor", p: 14, w: 7, d: 3, l: 4, gf: 18, ga: 13, pts: 24, zone: "" },
  { pos: 9, team: "Rizespor", p: 14, w: 6, d: 2, l: 6, gf: 20, ga: 21, pts: 20, zone: "" },
  { pos: 10, team: "Göztepe", p: 14, w: 5, d: 4, l: 5, gf: 24, ga: 21, pts: 19, zone: "" },
  { pos: 11, team: "Çorum", p: 14, w: 5, d: 1, l: 8, gf: 23, ga: 29, pts: 16, zone: "" },
  { pos: 12, team: "Gençlerbirliği", p: 14, w: 4, d: 3, l: 7, gf: 14, ga: 24, pts: 15, zone: "" },
  { pos: 13, team: "Erzurumspor", p: 14, w: 4, d: 3, l: 7, gf: 12, ga: 23, pts: 15, zone: "" },
  { pos: 14, team: "Konyaspor", p: 14, w: 4, d: 2, l: 8, gf: 12, ga: 19, pts: 14, zone: "" },
  { pos: 15, team: "Alanyaspor", p: 14, w: 3, d: 4, l: 7, gf: 12, ga: 23, pts: 13, zone: "" },
  { pos: 16, team: "Samsunspor", p: 14, w: 3, d: 1, l: 10, gf: 17, ga: 35, pts: 10, zone: "rel" },
  { pos: 17, team: "Gaziantep", p: 14, w: 2, d: 2, l: 10, gf: 10, ga: 24, pts: 8, zone: "rel" },
  { pos: 18, team: "Eyüpspor", p: 14, w: 1, d: 1, l: 12, gf: 4, ga: 36, pts: 4, zone: "rel" }
];

export const UPCOMING = [
  { gun: "12", ay: "Ara", who: "Eyüpspor – Galatasaray", note: "Süper Lig · 15. hafta · 19.00 · Recep Tayyip Erdoğan Stadyumu" },
  { gun: "23", ay: "Ara", who: "Muş Spor – Galatasaray", note: "Ziraat Türkiye Kupası · 5. eleme turu · 20.30" },
  { gun: "4", ay: "Oca", who: "Galatasaray – Konyaspor", note: "Süper Kupa · Yarı final · 20.30 · Yeni Adana Stadyumu" }
];

export const RESULTS = [
  { gun: "8", ay: "Ara", who: "AEK – Galatasaray", score: "3 - 3", note: "Şampiyonlar Ligi · Lig aşaması 6. hafta" },
  { gun: "4", ay: "Ara", who: "Galatasaray – Rizespor", score: "3 - 2", note: "Süper Lig · 14. hafta" },
  { gun: "30", ay: "Kas", who: "Beşiktaş – Galatasaray", score: "1 - 1", note: "Süper Lig · 13. hafta" },
  { gun: "24", ay: "Kas", who: "Galatasaray – Aston Villa", score: "1 - 0", note: "Şampiyonlar Ligi · Lig aşaması 5. hafta" },
  { gun: "21", ay: "Kas", who: "Galatasaray – Samsunspor", score: "2 - 1", note: "Süper Lig · 12. hafta" },
  { gun: "7", ay: "Kas", who: "Galatasaray – Amedspor", score: "4 - 3", note: "Süper Lig · 11. hafta" }
];

export const TOP_SCORERS = [
  { name: "Gift Orban", team: "Amedspor", goals: 14 },
  { name: "Dušan Vlahović", team: "Beşiktaş", goals: 13 },
  { name: "Mohamed Salah", team: "Trabzonspor", goals: 10 },
  { name: "Victor Osimhen", team: "Galatasaray", goals: 9 },
  { name: "Mason Greenwood", team: "Fenerbahçe", goals: 9 },
  { name: "Adrian Benedyczak", team: "Kasımpaşa", goals: 9 },
  { name: "Eldor Shomurodov", team: "Başakşehir", goals: 9 },
  { name: "Vedat Muriqi", team: "Fenerbahçe", goals: 7 },
  { name: "Juan", team: "Göztepe", goals: 7 },
  { name: "Jesús Ramírez", team: "Çorum FK", goals: 7 }
];

// Galatasaray mac gunleri (yerel tarih YYYY-MM-DD, TSİ)
export const MATCHDAYS = [
  { date: "2026-12-12", title: "Eyüpspor – Galatasaray", comp: "Süper Lig · 15. hafta", timeText: "19.00", place: "Recep Tayyip Erdoğan Stadyumu", kickoff: "2026-12-12T16:00:00Z" },
  { date: "2026-12-23", title: "Muş Spor – Galatasaray", comp: "Ziraat Türkiye Kupası · 5. eleme turu", timeText: "20.30", place: "Muş Şehir Stadyumu", kickoff: "2026-12-23T17:30:00Z" },
  { date: "2027-01-04", title: "Galatasaray – Konyaspor", comp: "Süper Kupa · Yarı final", timeText: "20.30", place: "Yeni Adana Stadyumu", kickoff: "2027-01-04T17:30:00Z" }
];

// RAMS Park dis cephe fotografi (Wikimedia Commons, yuksek cozunurluk)
export const stadiumImage = () =>
  "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Ali_Sami_Yen_Spor_Kompleksi_Galatasaray_Store.JPG/1280px-Ali_Sami_Yen_Spor_Kompleksi_Galatasaray_Store.JPG";

/* Supabase baglantisi varsa lig verisi canli tablodan okunur; yoksa statik yedek devreye girer. */
const SB_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.next_public_supabase_url || "https://uojlggrggfamzypwqxfn.supabase.co").trim().replace(/\s+/g, "").replace(/\/+$/, "");
const SB_ANON = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.next_public_supabase_anon_key || "sb_publishable_LDgojJT6g82kctRVAHb3VQ_gVn_bFn-").trim().replace(/\s+/g, "");

async function sbTable(path) {
  if (!SB_URL || !SB_ANON) return null;
  try {
    const res = await fetch(`${SB_URL}/rest/v1/${path}`, {
      headers: { apikey: SB_ANON, Authorization: `Bearer ${SB_ANON}` },
      next: { revalidate: 120 }
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) && rows.length ? rows : null;
  } catch (_) { return null; }
}

export async function getStandings() {
  const rows = await sbTable("standings?select=*&order=pos.asc");
  return rows || STANDINGS;
}

export async function getScorers() {
  const rows = await sbTable("scorers?select=name,team,goals&order=goals.desc,name.asc&limit=10");
  return rows || TOP_SCORERS;
}

const AY = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
function fixtureParts(f) {
  const [y, m, d] = (f.match_date || "").split("-").map(Number);
  return {
    gun: String(d || ""),
    ay: AY[(m || 1) - 1],
    who: `${f.home} – ${f.away}`,
    note: [f.comp, f.time_text ? f.time_text.replace(".", ":").replace(":", ".") : "", f.place].filter(Boolean).join(" · "),
    score: f.score ? f.score.replace("-", " - ") : null,
    home: f.home,
    away: f.away,
    kickoff: f.kickoff,
    match_date: f.match_date,
    played: Boolean(f.played)
  };
}

export async function getFixtures() {
  const rows = await sbTable("fixtures?select=*&order=kickoff.asc");
  if (!rows) {
    return {
      upcoming: UPCOMING.map((u, i) => ({ ...u, idx: i })),
      results: RESULTS.map(r => ({ ...r, played: true }))
    };
  }
  const all = rows.map(fixtureParts);
  return {
    upcoming: all.filter(f => !f.played).slice(0, 6),
    results: all.filter(f => f.played).slice(-8).reverse()
  };
}

export async function getMatchToday() {
  const rows = await sbTable("fixtures?select=*&order=kickoff.asc");
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());
  const raw = (rows || []).find(f => f.match_date === today);
  if (raw) {
    return { title: `${raw.home} – ${raw.away}`, comp: raw.comp || "", timeText: raw.time_text || "", place: raw.place || "", kickoff: raw.kickoff };
  }
  return MATCHDAYS.find(m => m.date === today) || null;
}
