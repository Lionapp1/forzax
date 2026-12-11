# forzax

Mobile Legends kahraman rehberi: kahramanlar, yetenekler, emblemler, eşyalar ve Reels. Next.js (App Router) + React + düz CSS.

## Çalıştırma

```bash
npm install
npm run dev     # http://127.0.0.1:3000
npm run build   # üretim derlemesi
npm run start   # derlenmiş sürüm
```

## Yapı

| Yol | Açıklama |
| --- | --- |
| `app/` | Sayfalar: `/` (ana sayfa), `/kahramanlar`, `/kahraman/[slug]`, `/esyalar`, `/reels`, `/kesfet`, `/haber/[id]`, `/arama`, `/kayitli`; ayrıca `sitemap.js`, `robots.js`, `opengraph-image.js` |
| `components/` | TopBar, BottomTabs, Ticker, NewsRow, ArticleCard, ikonlar vb. |
| `components/SocialLinks.jsx` | Instagram / Threads bağlantıları (`@forzagundem`) |
| `lib/articles.js` | Düzenlenmiş statik haberler (`ART`) ve kategoriler (`CATS`) |
| `lib/news.js` | `public/news.json` + statik haberleri birleştirir |
| `lib/site.js` | Site adresi, açıklama ve sosyal bağlantılar (SEO/PWA metadata kaynağı) |
| `styles/globals.css` | Tüm stiller (CSS değişkenleri, açık/koyu tema, responsive) |
| `public/favicon.svg`, `public/icon-180.png`, `public/icon-192.png`, `public/icon-512.png`, `public/manifest.webmanifest`, `public/sw.js` | PWA simgeleri, manifest ve çevrimdışı okuma desteği |
| `public/news.json` | RSS'ten üretilen canlı haberler; uygulama tarafından `/news.json` olarak da servis edilir |
| `scripts/fetch-news.js` | Bağımlılıksız RSS çekici (Node 18+) |
| `.github/workflows/news.yml` | 5 dakikada bir güncelleme iş akışı |

**Veri akışı:** GitHub Actions 5 dakikada bir RSS beslemelerinden `public/news.json` üretir; içerik değişirse commit atar, Vercel yeni commit'i derleyip dağıtır. Dosya yoksa uygulama `lib/articles.js` içindeki statik haberlerle çalışır. Açık PWA, yeni `generatedAt` gördüğünde “Yeni haberler yayınlandı” bildirimi gösterir.

**Kaynaklar:** Galatasaray.org, Ajansspor, Habertürk, İrthaber, Odatv, Milliyet spor.

**Filtre:** otomatik akış yalnızca **A takımı ve U19 futbol** haberlerini alır; diğer branşlar, kadın futbolu ve kulüp/idari haberler dışlanır. Resmi kaynakta `/haber/futbol/` yolu, diğer kaynaklarda Galatasaray + futbol/U19 anahtar kelimeleri kullanılır.

**SEO:** Ana sayfa, Keşfet, kategoriler ve haberler indexlenir; `/arama` ve `/kayitli` sayfaları meta `noindex` ile işaretlenmiştir; `/ayarlar` artık `/kahramanlar` adresine yönlendirir; `robots.txt` taramaya açıktır. Site adresi `NEXT_PUBLIC_SITE_URL` ile verilebilir; tanımlanmazsa Vercel üretim adresi (`VERCEL_PROJECT_PRODUCTION_URL`) kullanılır, yerelde `localhost:3000` devreye girer. Paylaşım görseli `app/opengraph-image.js` ile üretilir. Ek olarak `/rss.xml`, son 48 saat için `/news-sitemap.xml` ve `public/llms.txt` yayınlanır; Google/Bing doğrulaması istenirse `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` ortam değişkenleri kullanılabilir.

**Tercihler:** Tema, yazı tipi/boyutu ve yer imleri `localStorage` anahtarları `forzax.set` / `forzax.bm` içinde saklanır; eski sürümden taşınır.

> Yeni sabit haber için `lib/articles.js` dizisine, yeni kategori için `CATS` ve ilgili SVG ikonuna (`components/IconSprites.jsx`) ekleme yap. Tema rengi değiştirilecekse `styles/globals.css` içindeki `:root` ve `:root[data-theme="dark"]` bloklarının ikisi birlikte güncellenmeli.
