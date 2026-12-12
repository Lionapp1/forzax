# Supabase kurulumu (haber kaynagi)

Mimari: GitHub Actions'taki fetcher (scripts/fetch-news.js) RSS'leri çekip Supabase `articles`
tablosuna yazar. Site haberleri oradan okur (60 sn ISR). Anahtar yoksa site demetli
`public/news.json` ile eskisi gibi çalışır.

## Adımlar
1. supabase.com'da yeni proje açın (ücretsiz katman yeterli).
2. SQL Editor'de `supabase/schema.sql` içeriğini çalıştırın.
3. Proje Ayarları > API'den şunları alın:
   - Project URL -> `SUPABASE_URL` (GitHub Secret) ve `NEXT_PUBLIC_SUPABASE_URL` (Vercel env)
   - anon/publishable key -> `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Vercel env)
   - service_role key -> `SUPABASE_SERVICE_ROLE_KEY` (yalnızca GitHub Secret; siteye/asla koda koymayın)
4. GitHub repo > Settings > Secrets and variables > Actions: iki secret'ı ekleyin.
5. Vercel > Settings > Environment Variables: iki NEXT_PUBLIC_* değişkenini ekleyin.
6. GitHub Actions > "Haberleri güncelle" > Run workflow ile ilk yazımı test edin.
   Fetcher Supabase'e yazınca news.json'a dokunmaz; commit/deploy döngüsü durur, haberler anında sitede olur.

Not: APK derlemesi (CAPACITOR_EXPORT=1) ortam değişkeni yokken demetli haberlerle çalışmaya devam eder.
