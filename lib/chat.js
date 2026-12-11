import { HEROES, EMBLEMS, ROLES, getEmblem, roleLabel } from "./heroes";
import { ITEMS } from "./items";

const fold = s =>
  (s || "")
    .toLocaleLowerCase("tr")
    .replaceAll("ı", "i").replaceAll("ş", "s").replaceAll("ğ", "g")
    .replaceAll("ü", "u").replaceAll("ö", "o").replaceAll("ç", "c").replaceAll("â", "a");

export function findHero(text) {
  const t = fold(text);
  return (
    HEROES.find(h => t.includes(fold(h.name))) ||
    HEROES.find(h => fold(h.name).length > 3 && t.includes(fold(h.name).slice(0, 4)) && fold(h.name).startsWith(t.split(" ")[0])) ||
    null
  );
}

export function findItem(text) {
  const t = fold(text);
  return (
    ITEMS.find(i => t.includes(fold(i.name))) ||
    ITEMS.find(i => fold(i.name).includes(t) && t.length >= 4) ||
    ITEMS.find(i => i.aliases && t.includes(fold(i.aliases))) ||
    ITEMS.find(i => i.aliases && fold(i.aliases).includes(t) && t.length >= 5) ||
    null
  );
}

export function findEmblem(text) {
  const t = fold(text);
  return EMBLEMS.find(e => t.includes(fold(e.name.replace(" Amblemi", ""))) || t.includes(fold(e.talent))) || null;
}

export function heroContext(hero) {
  if (!hero) return "";
  const emblem = getEmblem(hero.emblem);
  const lines = [
    `Kahraman: ${hero.name} (${roleLabel(hero.role)}, koridor/rol: ${hero.title}, zorluk ${hero.difficulty}/3)`,
    `Güçler: Hasar ${hero.stats.damage}/5, Dayanıklılık ${hero.stats.durability}/5, Kontrol ${hero.stats.control}/5`,
    `Önerilen emblem: ${emblem.name} — ${emblem.talent}: ${emblem.talentDesc} (${emblem.desc})`,
    `Güçlü yönler: ${hero.strengths.join("; ")}`,
    `Zayıf yönler: ${hero.weaknesses.join("; ")}`,
    hero.counters?.length ? `Counterları: ${hero.counters.join(", ")}` : ""
  ];
  if (hero.build) {
    lines.push(`Önerilen build — Savaş büyüsü: ${hero.build.spell || "-"}. Emblem dizilimi: ${(hero.build.emblems || []).join(", ")}. Eşyalar: ${(hero.build.items || []).join(", ")}`);
  }
  lines.push("Yetenekler:");
  for (const a of hero.abilities || []) lines.push(`- [${a.key}] ${a.name}: ${a.desc}`);
  return lines.filter(Boolean).join("\n");
}

export function itemContext(item) {
  if (!item) return "";
  const pass = item.passives.length
    ? "\nPasifler:\n" + item.passives.map(p => `- ${p.name}: ${p.desc}`).join("\n")
    : "";
  return `Eşya: ${item.name} (kategori: ${item.category}, fiyat: ${item.cost ? item.cost + " altın" : "bilinmiyor"}${item.modifiers ? ", istatistikler: " + item.modifiers : ""})${pass}`;
}

export function buildContext(text) {
  const parts = [];
  const hero = findHero(text);
  const item = findItem(text);
  const emblem = findEmblem(text);
  if (hero) parts.push(heroContext(hero));
  if (item && (!hero || fold(item.name) !== fold(hero.name))) parts.push(itemContext(item));
  if (emblem && !hero) parts.push(`Emblem: ${emblem.name} — ${emblem.desc}. Yetenek: ${emblem.talent} — ${emblem.talentDesc}`);
  return parts.join("\n\n");
}

const ROLE_WORDS = ["suikastci", "assassin", "buyucu", "mage", "nisanci", "marksman", "tank", "savasci", "fighter", "destek", "support"];

function askOf(messages) {
  const last = [...messages].reverse().find(m => m.role === "user");
  return last ? last.content : "";
}

export function localAnswer(messages) {
  const text = askOf(messages);
  const t = fold(text);
  const hero = findHero(text);
  const item = findItem(text);
  const emblem = findEmblem(text);

  if (/^(merhaba|selam|hey|gunaydin|iyi gunler)/.test(t) && !hero && !item) {
    return "Merhaba! Ben ForzaX'in Mobile Legends asistanıyım. Bir kahramanın buildini, counterını, yeteneklerini ya da bir eşyanın pasifini sorabilirsin. Örnek: \"Layla build öner\", \"Fanny'e counter kim?\", \"Berserker Öfkesi ne işe yarar?\"";
  }

  if (hero && /(counter|karsi|rakip|kim durdurur|ne durdurur)/.test(t)) {
    return `${hero.name}'in counterları: ${hero.counters?.length ? hero.counters.join(", ") : "sitede kayıtlı özel bir counter yok"}. Zayıf yönleri de şunlar: ${hero.weaknesses.join("; ")}. ${hero.name} genellikle ${roleLabel(hero.role)} rolünde oynanır${hero.title ? ` (${hero.title})` : ""}.`;
  }

  if (hero && /(yetenek|pasif|ulti|skill|nasil oynanir|nasil calisir)/.test(t)) {
    const list = (hero.abilities || []).map(a => `• [${a.key}] ${a.name}: ${a.desc}`).join("\n");
    return `${hero.name} yetenekleri:\n${list}`;
  }

  if (hero && /(build|esyalar|item|dizilim|oner)/.test(t)) {
    const b = hero.build;
    if (!b) return `${hero.name} için sitede kayıtlı hazır build yok. Önerilen emblem: ${getEmblem(hero.emblem).name}.`;
    return `${hero.name} build önerisi:\n• Savaş büyüsü: ${b.spell || "-"}\n• Emblem dizilimi: ${(b.emblems || []).join(", ")}\n• Eşyalar: ${(b.items || []).join(" → ")}`.replaceAll("?", "");
  }

  if (hero && /(emblem|rune|talent)/.test(t)) {
    const e = getEmblem(hero.emblem);
    return `${hero.name} için önerilen emblem: ${e.name} (${e.desc}). Yetenek: ${e.talent} — ${e.talentDesc}${hero.build ? `\nSitedeki dizilim: ${(hero.build.emblems || []).join(", ")}` : ""}`;
  }

  if (hero && /(guclu|zayif|avantaj|dezavantaj|ozellik|kimdir|anlat)/.test(t)) {
    return `${hero.name} (${roleLabel(hero.role)}${hero.title ? ", " + hero.title : ""}): Hasar ${hero.stats.damage}/5, Dayanıklılık ${hero.stats.durability}/5, Kontrol ${hero.stats.control}/5, zorluk ${hero.difficulty}/3.\nGüçlü yönler: ${hero.strengths.join("; ")}.\nZayıf yönler: ${hero.weaknesses.join("; ")}.`;
  }

  if (item && /(pasif|ne ise|ne ise yarar|etki|ozellik)/.test(t)) {
    const pass = item.passives.length ? "\nPasifleri:\n" + item.passives.map(p => `• ${p.name}: ${p.desc}`).join("\n") : "\nBu eşyanın özel pasifi yok, tamamen istatistik veriyor.";
    return `${item.name} — ${item.category}, ${item.cost ? item.cost + " altın" : "fiyat bilgisi yok"}${item.modifiers ? `\nİstatistikler: ${item.modifiers}` : ""}${pass}`;
  }

  if (item && !hero) {
    const pass = item.passives.length ? `\nPasif: ${item.passives.map(p => `${p.name} — ${p.desc}`).join(" ")}` : "";
    return `${item.name} (${item.category})${item.cost ? `, ${item.cost} altın` : ""}${item.modifiers ? `: ${item.modifiers}` : ""}.${pass}`;
  }

  if (emblem && /emblem|rune|talent|ne verir|bonus/.test(t)) {
    return `${emblem.name}: ${emblem.desc}. Yetenek: ${emblem.talent} — ${emblem.talentDesc}. Bu emblemi kullanan kahramanlar için Kahramanlar sayfasındaki ilgili karta bakabilirsin.`;
  }

  const roleHit = ROLE_WORDS.find(w => t.includes(w));
  if (roleHit && /(hero|kahraman|kimler|list|en iyi|oner)/.test(t)) {
    const role = ROLES.find(r => fold(r.label).includes(roleHit) || fold(r.id) === roleHit);
    if (role) {
      const list = HEROES.filter(h => h.role === role.id).slice(0, 12).map(h => h.name).join(", ");
      return `${role.label} kahramanları (ilk 12): ${list}. Belirli birini sorarsan buildini ve counterını söyleyebilirim.`;
    }
  }

  if (hero) {
    const e = getEmblem(hero.emblem);
    return `${hero.name}: ${roleLabel(hero.role)}${hero.title ? " (" + hero.title + ")" : ""}, zorluk ${hero.difficulty}/3. Güçlü yönler: ${hero.strengths.join("; ")}. Zayıf yönler: ${hero.weaknesses.join("; ")}. Önerilen emblem: ${e.talent}${hero.build ? `. Build: ${(hero.build.items || []).join(", ")}` : ""}. Counterları: ${hero.counters?.join(", ") || "-"}.`;
  }

  if (/(kac kahraman|tum kahramanlar|liste)/.test(t)) {
    return `Sitede ${HEROES.length} kahraman var. Roller: ${ROLES.map(r => r.label).join(", ")}. Bir kahramanın adını yazarsan sana buildini, yeteneklerini ve counterlarını anlatırım.`;
  }

  if (/(kac esya|esyalar|item)/.test(t)) {
    return `Eşyalar sayfasında ${ITEMS.length} eşya var; kategoriler: ${[...new Set(ITEMS.map(i => i.category))].join(", ")}. Bir eşya adı yazarsan pasifini anlatırım.`;
  }

  return null;
}
