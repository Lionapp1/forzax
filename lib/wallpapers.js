/* Duvar kagitlari (Wikimedia Commons, yuksek cozunurluk). Yeni eklemek icin listeye satir ekleyin. */
export const WALLPAPERS = [
 {
  "file": "Ali Sami Yen Spor Kompleksi Galatasaray Store.JPG",
  "label": "RAMS Park girişi",
  "kind": "desktop",
  "w": 4608,
  "h": 2592
 },
 {
  "file": "Ali Sami Yen Spor Kompleksi Nef Stadyumu – Dış manzara.png",
  "label": "RAMS Park stadyumu",
  "kind": "desktop",
  "w": 1920,
  "h": 1080
 },
 {
  "file": "Second Floor of the Galatasaray Store & Entertainment Center 1.JPG",
  "label": "GS Store iç katı",
  "kind": "desktop",
  "w": 1920,
  "h": 1080
 },
 {
  "file": "Galatasaray training 20261123 (21).JPG",
  "label": "Antrenman",
  "kind": "phone",
  "w": 4672,
  "h": 7008
 },
 {
  "file": "Galatasaray training 20261123 (6).JPG",
  "label": "Antrenman 2",
  "kind": "phone",
  "w": 4672,
  "h": 7008
 },
 {
  "file": "GS Store Vitrini 2013.jpg",
  "label": "GS Store vitrini",
  "kind": "phone",
  "w": 2290,
  "h": 3385
 },
 {
  "file": "GS Store in Azerbaijan.jpg",
  "label": "GS Store Azerbaycan",
  "kind": "phone",
  "w": 1800,
  "h": 3066
 },
 {
  "file": "Galatasaray S.K. Logo 2026.jpg",
  "label": "Galatasaray logosu",
  "kind": "phone",
  "w": 1905,
  "h": 2458
 },
 {
  "file": "Union Club Trophy.jpg",
  "label": "Tarihi kupa",
  "kind": "phone",
  "w": 2448,
  "h": 3264
 },
 {
  "file": "Victor Osimhen (LOSC) (cropped).jpg",
  "label": "Victor Osimhen",
  "kind": "phone",
  "w": 1201,
  "h": 1802
 },
 {
  "file": "Rafael Leao Croatia v Portugal 2 July 2026-091.jpg",
  "label": "Rafael Leão",
  "kind": "phone",
  "w": 3333,
  "h": 5000
 },
 {
  "file": "Rafael Leao Croatia v Portugal 2 July 2026-078.jpg",
  "label": "Rafael Leão",
  "kind": "desktop",
  "w": 5000,
  "h": 3333
 },
 {
  "file": "20180602 FIFA Friendly Match Austria vs. Germany Leroy Sané 850 0668.jpg",
  "label": "Leroy Sané",
  "kind": "phone",
  "w": 1791,
  "h": 2686
 },
 {
  "file": "20180602 FIFA Friendly Match Austria vs. Germany Leroy Sané 850 1160.jpg",
  "label": "Leroy Sané",
  "kind": "desktop",
  "w": 3000,
  "h": 2000
 },
 {
  "file": "Lucas Torreira Galatasaray 20261123 (4).JPG",
  "label": "Lucas Torreira",
  "kind": "phone",
  "w": 4672,
  "h": 7008
 },
 {
  "file": "Barış Alper Yılmaz Galatasaray 20261123 (2).JPG",
  "label": "Barış Alper Yılmaz",
  "kind": "phone",
  "w": 4672,
  "h": 7008
 },
 {
  "file": "Aleksey Batrakov Galatasaray 20261123 (1).JPG",
  "label": "Aleksey Batrakov",
  "kind": "phone",
  "w": 4672,
  "h": 7008
 },
 {
  "file": "Galatasaray training 20261123 (10).JPG",
  "label": "Antrenman 3",
  "kind": "phone",
  "w": 4672,
  "h": 7008
 },
 {
  "file": "Galatasaray training 20261123 (14).JPG",
  "label": "Antrenman 4",
  "kind": "phone",
  "w": 4672,
  "h": 7008
 },
 {
  "file": "Galatasaray training 20261123 (18).JPG",
  "label": "Antrenman geniş açı",
  "kind": "desktop",
  "w": 7008,
  "h": 4672
 },
 {
  "file": "Yunus Akgün Galatasaray 20261123 (10).JPG",
  "label": "Yunus Akgün",
  "kind": "phone",
  "w": 4672,
  "h": 7008
 },
 {
  "file": "İlkay Gündoğan Galatasaray 20261123 (1).JPG",
  "label": "İlkay Gündoğan",
  "kind": "phone",
  "w": 4672,
  "h": 7008
 }
];

export const wallpaperUrl = (file, width = 1200) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
