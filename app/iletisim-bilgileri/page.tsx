import type { Metadata } from "next";
import Link from "next/link";

import { DetailFooter, DetailNavbar } from "../kupeste-modelleri/components/DetailChrome";

export const metadata: Metadata = {
  title: "İletişim Bilgileri",
  description:
    "Gold Küpeşte iletişim bilgileri, telefon numaraları, e-posta ve Ümraniye adresi. Hızlı teklif ve keşif için hemen ulaşın.",
  alternates: {
    canonical: "/iletisim-bilgileri",
  },
  keywords: [
    "gold küpeşte iletişim",
    "korkuluk iletişim",
    "ümraniye küpeşte",
    "istanbul korkuluk firması",
    "küpeşte telefon",
  ],
  openGraph: {
    title: "İletişim Bilgileri | Gold Küpeşte",
    description:
      "Yukarı Dudullu, Nato Yolu Cad. No: 106 Ümraniye / İstanbul adresimiz ve güncel iletişim kanallarımız.",
    url: "https://www.pleksimerdivenkorkuluklar.com/iletisim-bilgileri",
    type: "website",
    locale: "tr_TR",
    siteName: "Gold Küpeşte",
  },
};

const address = "Yukarı Dudullu, Nato Yolu Cad. No: 106 Ümraniye / İSTANBUL";

const mapSrc =
  "https://www.google.com/maps?q=Yukarı%20Dudullu%2C%20Nato%20Yolu%20Cad.%20No%3A%20106%20%C3%9Cmraniye%20Istanbul&output=embed";

export default function IletisimBilgileriPage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.pleksimerdivenkorkuluklar.com/#organization",
    name: "Gold Küpeşte",
    url: "https://www.pleksimerdivenkorkuluklar.com",
    telephone: "+90-216-364-88-06",
    email: "goldkupeste@gmail.com",
    image: "https://www.pleksimerdivenkorkuluklar.com/photo/logo.png",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Yukarı Dudullu, Nato Yolu Cad. No: 106",
      addressLocality: "Ümraniye",
      addressRegion: "İstanbul",
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.0167,
      longitude: 29.1244,
    },
    areaServed: [{ "@type": "City", name: "İstanbul" }],
  };

  return (
    <>
      <DetailNavbar activePath="/iletisim-bilgileri" />
      <main className="min-h-screen bg-[#f8f8f8] text-[#1b1b1b]">
        <section className="relative overflow-hidden bg-[#111111] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(244,180,0,0.24),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.12),transparent_40%)]" />
          <div className="relative mx-auto max-w-[1200px] px-4 py-16 md:px-6 md:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f4b400]">Gold Küpeşte</p>
            <h1 className="mt-3 text-3xl font-black md:text-5xl">İletişim Bilgileri</h1>
            <p className="mt-4 max-w-3xl text-[15px] leading-7 text-white/80 md:text-base">
              Projenize uygun model, fiyat ve uygulama planı için bizimle doğrudan iletişime geçin.
              Hızlı keşif ve teknik yönlendirme için telefon veya WhatsApp üzerinden hemen ulaşabilirsiniz.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1200px] gap-6 px-4 py-10 md:grid-cols-3 md:px-6">
          <article className="rounded-2xl bg-white p-6 ring-1 ring-black/5 md:col-span-2">
            <h2 className="text-2xl font-bold">Adres ve Konum</h2>
            <p className="mt-2 text-[15px] leading-7 text-[#555]">{address}</p>

            <div className="mt-5 overflow-hidden rounded-xl ring-1 ring-black/10">
              <iframe
                title="Gold Küpeşte Konum"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full md:h-[420px]"
              />
            </div>
          </article>

          <aside className="space-y-4 rounded-2xl bg-white p-6 ring-1 ring-black/5">
            <h3 className="text-lg font-bold">Hızlı İletişim</h3>

            <a
              href="tel:+902163648806"
              className="block rounded-xl bg-gradient-to-b from-[#ff1f2f] to-[#b1001f] px-5 py-4 text-white shadow-[0_10px_30px_rgba(177,0,31,0.25)]"
            >
              <p className="text-xs uppercase tracking-[0.12em] text-white/80">Müşteri Hizmetleri</p>
              <p className="mt-1 text-3xl font-black tracking-wide">0216 364 88 06</p>
            </a>

            <a
              href="tel:+905356417189"
              className="block rounded-xl bg-gradient-to-b from-[#ff1f2f] to-[#b1001f] px-5 py-4 text-white shadow-[0_10px_30px_rgba(177,0,31,0.25)]"
            >
              <p className="text-xs uppercase tracking-[0.12em] text-white/80">Mobil Hat</p>
              <p className="mt-1 text-3xl font-black tracking-wide">0535 641 71 89</p>
            </a>

            <a
              href="mailto:goldkupeste@gmail.com"
              className="block rounded-xl border border-black/10 px-4 py-3 text-center text-sm font-bold text-[#1f1f1f]"
            >
              goldkupeste@gmail.com
            </a>

            <a
              href="https://wa.me/905356417189"
              className="block rounded-xl border border-[#25D366] px-4 py-3 text-center text-sm font-bold text-[#25D366]"
            >
              WhatsApp Üzerinden Yazın
            </a>

            <Link
              href="/kupeste-modelleri"
              className="block rounded-xl border border-black/10 px-4 py-3 text-center text-sm font-bold text-[#1f1f1f]"
            >
              Küpeşte Modellerine Dön
            </Link>
          </aside>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </main>
      <DetailFooter />
    </>
  );
}
