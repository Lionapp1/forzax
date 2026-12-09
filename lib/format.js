export const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

export function fmt(t) {
  const x = new Date(t);
  return x.getDate() + " " + MONTHS[x.getMonth()] + " " + x.getFullYear();
}

export function ago(t) {
  const m = Math.round((Date.now() - new Date(t)) / 6e4);
  if (m < 1) return "Şimdi";
  if (m < 60) return m + " dk önce";
  const h = Math.floor(m / 60);
  return h < 24 ? h + " sa önce" : Math.floor(h / 24) + " gün önce";
}

export function mins(text) {
  return Math.max(1, Math.round(String(text || "").split(/\s+/).length / 200));
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
