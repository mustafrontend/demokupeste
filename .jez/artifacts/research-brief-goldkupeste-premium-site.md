# Research Brief: Gold K�peste Premium Site
**Depth**: wide
**Date**: 2026-05-05
**Research time**: ~1h

## Executive Summary
Goldkupeste.com ilhamli bir site icin en etkili strateji: guven unsuru yuksek, urun odakli ve telefon/teklif aksiyonunu her ekranda gorunur tutan bir premium kurgu. Rakiplerde en guclu sinyal net kategori yapisi, referans/imaj agirligi ve hizli iletisim CTA'lari. Ust seviye fark yaratmak icin estetik arayuz + olcuye ozel teklif akisi + uygulama sureci netligi ayni sayfada birlestirilmeli.

## Competitive Landscape
| Product | Strengths | Weaknesses | Pricing | Users |
|---|---|---|---|---|
| goldkupeste.com | Tecrube mesaji, urun/foto agirligi, telefon CTA | Eski gorunum dili, bilgi mimarisi dağinik | Acik degil | B2C + yerel proje sahipleri |
| stairsupplies.com | Derin kategori yapisi, kaynaklar, destek | Gorunusel yogunluk bazen fazla | Kismi urun bazli | DIY + profesyoneller |
| houseofforgings.net | SKU zenginligi, urun aileleri, haber/blog | Tasarim tutarliligi degisken | Acik degil | B2B/B2C dagitim |
| ljsmith.com | Premium marka dili, ilham galerisi, kaynaklar | Fiyat/teklif akisi daha az direkt | Acik degil | Mimari/projeci |

### Key Insights
- Kazananlar 3 seyi net yapiyor: guven (yil/usta/yorum), secim kolayligi (kategori), hizli iletisim (telefon/teklif).
- Goldkupeste benzeri sitelerde ana acik nokta: modern premium sunum + sade karar akisi.
- Hero alaninda tek guclu urun gorseli + net teklif aksiyonu en yuksek donusum potansiyeli veriyor.

## Ecosystem Signals
### Most Popular Plugins/Add-ons
- Bu segmentte plugin ekosistemi sinyali yerine tema/bilesen yaklasimi baskin.
- One-page CTA, sticky call button, product gallery, trust counters tekrar eden desen.

### Most Requested Features
- Hemen teklif/arama
- Kategori bazli urun kesfi
- Uygulama sureci ve zamanlama netligi
- Gercek proje gorselleri

### Integration Patterns
- Telefon (tel:), WhatsApp, Instagram entegrasyonu
- Harita/lokasyon, yorum linkleri
- Basit form + hizli geri donus vaadi

## User Needs
- Guvenilir ve gercek uygulama gormek
- Fiyat ve surec belirsizligini azaltmak
- Malzeme secimini hizli anlamak (pleksi/pirinc/paslanmaz)
- Telefona tek dokunusla ulasmak

## Technical Landscape
| Decision | Options | Recommendation | Why |
|---|---|---|---|
| Framework | Next.js, plain WP, static | Next.js App Router | Performans + SEO + modern DX |
| Styling | Tailwind, CSS modules | Tailwind + global token CSS | Hizli iterasyon + marka tutarliligi |
| Motion | CSS keyframes, Framer Motion | Hafif CSS + secili Motion | Fazla JS yukunu onleme |
| Hosting | Vercel, Cloudflare Pages | Vercel (hizli baslangic) | Next.js uyumu ve kolay CI |
| SEO | Manuel head, Metadata API | Next Metadata + OG + sitemap | Kurumsal paylasim ve index kalite |

## Libraries and Components
| Need | Library | Stars | Size | Fits platform? | Notes |
|---|---|---|---|---|---|
| Core UI | Tailwind CSS | high | low-runtime | Yes | Hali hazir projede var |
| Image opt. | next/image | native | optimized | Yes | LCP iyilestirir |
| Motion | CSS keyframes / Framer Motion | n/a | low/medium | Yes | Landing için secici kullanim |

## Platform Capabilities
| Service | Could use for | Impact |
|---|---|---|
| Next.js Metadata API | Canonical/OG/Twitter | SEO ve paylasim artisi |
| Next.js Image Optimization | Hero ve urun gorselleri | LCP/CLS iyilesir |
| Vercel Deploy + Checks | Hatasiz yayin sureci | Hizli ve guvenli release |
| Cloudflare Pages/Workers guide | Alternatif edge deployment | Maliyet/edge secenekleri |

## Reusable From Existing Projects
| Project | What to reuse | Location |
|---|---|---|
| visaProject/pure-panel-next | Section-based page composition | src/app/page.tsx |
| visaProject/pure-panel-next | Metadata/SEO page patterns | src/app/*/page.tsx |
| SanalKurdu/ui | Font token and layout pattern | src/app/layout.tsx |
| demokupeste | Next 16 + Tailwind baseline | app/, globals.css |

## Future Possibilities
### Platform roadmap
- Next.js 16 tarafinda metadata, routing ve performance patternleri olgunlasmis durumda.

### AI opportunities
- Urun gorseline gore otomatik kisa aciklama uretimi.
- Proje tipine gore malzeme onerisi (pleksi/pirinc/paslanmaz).

### Adjacent problems
- Merdiven disi uygulamalar (balkon, teras, galeri boslugu).
- B2B bayi/satici basvuru akisi.

### 2-5 year horizon
- AR tabanli mekan uzerinde kupeşte onizleme.
- Otomatik olculendirme yardimcisi.

## Proposed Architecture
- App Router ile tek sayfa premium ana sayfa + kategori alt sayfalari.
- Sticky iletisim CTA + mobil hizli arama.
- Hero: buyuk referans gorsel + tek cagirici mesaj.
- Bolumler: Kategoriler, surec, guven metrikleri, son CTA.

## Risks and Open Questions
- Gercek fiyatlandirma modeli acik degil (metrekare/uygulama tipi).
- Gorsel telif ve kalite standardi netlestirilmeli.
- Hedef il/servis kapsami metinlerde netlenmeli.

## Suggested Phases
1. Premium ana sayfa + navbar + hero + CTA
2. Kategori sayfalari ve urun detay kartlari
3. Referans/proje galerisi ve yorum akisi
4. SEO derinlestirme (schema, sitemap, og image)

## Sources
- https://www.goldkupeste.com/
- https://www.goldkupeste.com/wp-sitemap.xml
- https://www.stairsupplies.com/
- https://houseofforgings.net/
- https://www.ljsmith.com/
- https://nextjs.org/docs/app/getting-started
- https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- https://developers.cloudflare.com/pages/framework-guides/nextjs/
- https://vercel.com/changelog
