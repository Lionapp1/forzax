# forzax

Galatasaray haberleri için reklamsız, sade, tek sayfalık okuyucu. `index.html` tek başına çalışır; sunucu/build gerekmez.

## Canlı haber akışı

`news.json`, RSS beslemelerinden otomatik üretilir. Kaynaklar:

- Galatasaray.org (`/xml/gs.rss`)
- Ajansspor (`/feed`)
- Habertürk (`/rss`)
- İrthaber (`/rss`)
- Odatv (`/rss`)
- Milliyet spor (`/rss/spor.xml`)

Haberler Galatasaray ile ilgili olacak şekilde süzülür, kategoriye ayrılır, tekrar eden başlıklar atılır ve en yeni 24 haber tutulur.

### Otomatik güncelleme

`.github/workflows/news.yml` saatlik olarak (ayrıca manuel tetiklenebilir) şunları yapar:

1. `scripts/fetch-news.js` beslemeleri çeker ve `news.json` dosyasını günceller.
2. İçerik değiştiyse değişikliği `main` dalına işler.
3. GitHub → Vercel bağlantısı sayesinde yeni commit otomatik olarak yeniden dağıtılır.

İçerik aynıysa dosya yazılmaz; böylece boşa commit/deploy oluşmaz.

Yerel olarak elle güncellemek için:

```bash
node scripts/fetch-news.js   # Node 18+
```

`news.json` bulunamazsa veya okunamazsa uygulama sessizce `index.html` içindeki derlenmiş haberlere döner; yani mevcut içerik her zaman çalışır.

## Yapı

| Dosya | Açıklama |
| --- | --- |
| `index.html` | Arayüz, stiller, statik haberler (`ART`) ve uygulama mantığı |
| `news.json` | Otomatik çekilen canlı haberler ( Actions tarafından üretilir ) |
| `scripts/fetch-news.js` | RSS çekici, bağımlılıksız Node betiği |
| `.github/workflows/news.yml` | Saatlik güncelleme iş akışı |
| `favicon.svg`, `manifest.webmanifest` | Tarayıcı simgesi ve "ana ekrana ekle" desteği |

> Arama başlık, özet ve haber metnini kapsar. Canlı akışın üstünde kaç dakika önce güncellendiği gösterilir; `news.json` yoksa uygulama statik haberlere döner.

> Kategori eklemek için `CATS` ve ilgili SVG icon'unu; yeni sabit haber için `ART` dizisini düzenle. Tema renklerini değiştirirken `:root` ve `:root[data-theme="dark"]` bloklarının ikisini birlikte güncelle.
