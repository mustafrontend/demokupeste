import type { Metadata } from "next";
import Link from "next/link";

import { DetailFooter, DetailNavbar } from "../kupeste-modelleri/components/DetailChrome";

export const metadata: Metadata = {
  title: "Yararlı Bilgiler",
  description:
    "Küpeşte ve korkuluk seçim rehberi: malzeme karşılaştırması, ölçü alma ipuçları, montaj süreci, bakım önerileri ve fiyatı etkileyen teknik detaylar.",
  alternates: {
    canonical: "/yararli-bilgiler",
  },
  keywords: [
    "yararlı bilgiler",
    "küpeşte seçimi",
    "korkuluk rehberi",
    "pleksi korkuluk",
    "pirinç korkuluk",
    "montaj süreci",
    "korkuluk bakımı",
    "korkuluk fiyatları",
  ],
  openGraph: {
    title: "Yararlı Bilgiler | Gold Küpeşte",
    description:
      "Korkuluk ve küpeşte sistemleri hakkında doğru seçim yapmanızı sağlayan teknik ve pratik bilgiler.",
    url: "https://www.pleksimerdivenkorkuluklar.com/yararli-bilgiler",
    type: "article",
    locale: "tr_TR",
    siteName: "Gold Küpeşte",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yararlı Bilgiler | Gold Küpeşte",
    description:
      "Küpeşte ve korkuluk sistemlerinde malzeme, montaj, bakım ve fiyatlandırma rehberi.",
  },
};

const tips = [
  {
    title: "Doğru Malzeme Seçimi",
    body: "İç mekanda estetik öncelikliyse pleksi veya pirinç, dış mekanda yoğun neme maruz alanlarda paslanmaz bazlı çözümler daha uzun ömür sağlar.",
  },
  {
    title: "Ölçü ve Projelendirme",
    body: "Merdiven eğimi, dönüş noktaları ve ankraj yüzeyi net ölçülmeden verilen tekliflerde revizyon riski artar. Keşif sonrası ölçüyle ilerlemek her zaman daha sağlıklıdır.",
  },
  {
    title: "Montaj Kalitesi",
    body: "Aynı malzeme, farklı montaj kalitesiyle çok farklı performans verir. Düzgün hizalama, doğru bağlantı noktası ve yük dağılımı güvenlik için kritiktir.",
  },
  {
    title: "Bakım ve Temizlik",
    body: "Aşındırıcı kimyasallar yerine malzemeye uygun temizleyici kullanmak, parlaklık ve yüzey ömrünü korur. Düzenli bakım uzun vadeli maliyeti düşürür.",
  },
  {
    title: "Fiyatı Etkileyen Faktörler",
    body: "Metraj, profil tipi, panel kalınlığı, montaj zorluğu ve özel işçilik düzeyi toplam maliyeti belirler. Sadece birim fiyat yerine sistem bütününü değerlendirin.",
  },
  {
    title: "Teslim Süresi Planlaması",
    body: "Proje yoğunluğu, üretim sırası ve montaj takvimine göre teslim tarihi değişebilir. Erken planlama ile uygulama süresinde gecikme riski azaltılır.",
  },
];

export default function YararliBilgilerPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tips.slice(0, 4).map((item) => ({
      "@type": "Question",
      name: item.title,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.body,
      },
    })),
  };

  return (
    <>
      <DetailNavbar activePath="/yararli-bilgiler" />
      <main className="min-h-screen bg-[#f8f8f8] text-[#1b1b1b]">
        <section className="border-b border-black/5 bg-white">
          <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-6 md:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b98400]">Rehber İçerik</p>
            <h1 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">Yararlı Bilgiler</h1>
            <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[#575757] md:text-base">
              Küpeşte ve korkuluk sistemlerinde doğru karar vermek için teknik detayları sade bir dilde derledik.
              Bu sayfada malzeme seçimi, montaj, bakım ve fiyatlandırma süreçleri hakkında özet ama etkili bilgiler bulabilirsiniz.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/kupeste-modelleri"
                className="rounded-lg bg-[#f4b400] px-4 py-2.5 text-sm font-bold text-white"
              >
                Modelleri İncele
              </Link>
              <a
                href="tel:+902163648806"
                className="rounded-lg border border-[#1f1f1f] px-4 py-2.5 text-sm font-bold text-[#1f1f1f]"
              >
                Hemen Arayın
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-14">
          <div className="grid gap-4 md:grid-cols-2">
            {tips.map((item) => (
              <article key={item.title} className="rounded-xl bg-white p-5 ring-1 ring-black/5 md:p-6">
                <h2 className="text-lg font-bold">{item.title}</h2>
                <p className="mt-2 text-[15px] leading-7 text-[#5d5d5d]">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </main>
      <DetailFooter />
    </>
  );
}
