# Açelya Plastik — Açelya Outdoor Kurumsal Web Sitesi (`www.acelyaplastik.com`)

**AÇELYA PLASTİK SAN. VE TİC. LTD. ŞTİ.** (Gaziantep Başpınar 3. Organize Sanayi Bölgesi) için geliştirilmiş, Türkçe ve İngilizce çok dilli (`TR` / `EN`), SEO ve GEO (Generative Engine Optimization) uyumlu modern kurumsal web sitesi ve dijital ürün kataloğu.

## Kurumsal Künye

- **Ticari Ünvan:** AÇELYA PLASTİK SAN. VE TİC. LTD. ŞTİ.
- **Marka:** Açelya Outdoor
- **Adres:** BAŞPINAR(ORGANİZE) OSB MAH. O.S.B 3. BÖLGE KAMİL ŞERBETÇİ BUL. NO:22 ŞEHİTKAMİL/GAZİANTEP
- **Vergi Dairesi / Vergi No:** ŞEHİTKAMİL / 0051515416
- **Alan Adı:** `https://www.acelyaplastik.com`

## Teknik Mimari

- **Framework:** Next.js 16 (App Router, Cache Components, Partial Prefetching, TypeScript)
- **Çoklu Dil (i18n):** `/tr` ve `/en` alt yolları, `src/proxy.ts` üzerinden `Accept-Language` yönlendirmesi ve sayfa bazlı `hreflang` (`tr`, `en`, `x-default`) etiketleri
- **Veri Katmanı:** Veritabanı veya yönetim paneli bağımlılığı olmaksızın tipli statik katalog yapısı (`src/data/catalog.ts`, `src/data/company.ts`, `src/data/articles.ts`, `src/data/faqs.ts`)
- **SEO & GEO:**
  - Dinamik `/sitemap.xml` ve `/robots.txt`
  - Yapay zeka arama motorları için `/llms.txt` ve `/llms-full.txt`
  - Zengin JSON-LD şemaları (`Organization`, `Manufacturer`, `WebSite`, `Product`, `ItemList`, `Article`, `FAQPage`, `BreadcrumbList`)
- **Dijital Katalog:** Gömülü görüntüleyici ve doğrudan indirilebilir vektörel PDF (`/catalog/acelya-outdoor-catalog.pdf`)

## Yerel Geliştirme

```bash
npm install
npm run dev
```

Üretim derlemesi:

```bash
npm run build
npm run start
```

## Railway Deployment

Proje herhangi bir veritabanı veya ortam değişkeni gerektirmeden **Railway** üzerinde doğrudan çalışacak şekilde yapılandırılmıştır (`railway.json`):

- **Build Command:** `npm run build`
- **Start Command:** `npm run start` (`0.0.0.0:${PORT:-3000}`)
- **Healthcheck Endpoint:** `/api/health`
