/* Duvar kağıtları (Wikimedia Commons, yüksek çözünürlük). Yeni eklemek için listeye satır ekleyin. */
export const WALLPAPERS = [
  { file: "Ali Sami Yen Spor Kompleksi Galatasaray Store.JPG", label: "RAMS Park girişi", kind: "desktop", w: 4608, h: 2592 },
  { file: "Ali Sami Yen Spor Kompleksi Nef Stadyumu – Dış manzara.png", label: "RAMS Park stadyumu", kind: "desktop", w: 1920, h: 1080 },
  { file: "Second Floor of the Galatasaray Store & Entertainment Center 1.JPG", label: "GS Store iç katı", kind: "desktop", w: 1920, h: 1080 },
  { file: "Galatasaray training 20261123 (21).JPG", label: "Antrenman", kind: "phone", w: 4672, h: 7008 },
  { file: "Galatasaray training 20261123 (6).JPG", label: "Antrenman 2", kind: "phone", w: 4672, h: 7008 },
  { file: "GS Store Vitrini 2013.jpg", label: "GS Store vitrini", kind: "phone", w: 2290, h: 3385 },
  { file: "GS Store in Azerbaijan.jpg", label: "GS Store Azerbaycan", kind: "phone", w: 1800, h: 3066 },
  { file: "Galatasaray S.K. Logo 2026.jpg", label: "Galatasaray logosu", kind: "phone", w: 1905, h: 2458 },
  { file: "Union Club Trophy.jpg", label: "Tarihi kupa", kind: "phone", w: 2448, h: 3264 }
];

export const wallpaperUrl = (file, width = 1200) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
