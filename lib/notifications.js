"use client";

const KEY = "forzax.notifs.v1";
export const NOTIFS_EVENT = "forzax-notifs-change";

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if (raw && Array.isArray(raw.items) && typeof raw.baseline === "number") return raw;
  } catch (_) {}
  return { baseline: Date.now(), items: [] };
}

function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {}
  try { window.dispatchEvent(new CustomEvent(NOTIFS_EVENT)); } catch (_) {}
}

export function getNotifState() {
  return load();
}

export function unreadCount() {
  return load().items.filter(i => !i.read).length;
}

/** Görülen haberlerden yeni olanları okunmamış bildirim olarak ekler. Dönen: eklenen sayısı */
export function mergeArticles(articles) {
  const state = load();
  const known = new Set(state.items.map(i => i.id));
  const fresh = articles.filter(a => {
    const ts = new Date(a.date).getTime();
    return Number.isFinite(ts) && ts > state.baseline && !known.has(a.id);
  });
  for (const a of fresh) {
    state.items.push({ id: a.id, title: a.title, date: a.date, read: false });
  }
  if (fresh.length) {
    state.items.sort((x, y) => new Date(y.date) - new Date(x.date));
    if (state.items.length > 50) {
      state.items = state.items.slice(0, 50);
    }
    save(state);
  }
  return fresh.length;
}

export function markRead(id) {
  const state = load();
  const item = state.items.find(i => i.id === id);
  if (item && !item.read) {
    item.read = true;
    save(state);
  }
}

export function markAllRead() {
  const state = load();
  let changed = false;
  for (const i of state.items) if (!i.read) { i.read = true; changed = true; }
  if (changed) save(state);
}

export function clearAll() {
  save({ baseline: Date.now(), items: [] });
}

export function subscribeNotifs(callback) {
  const onStorage = e => { if (!e.key || e.key === KEY) callback(); };
  window.addEventListener(NOTIFS_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(NOTIFS_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}
