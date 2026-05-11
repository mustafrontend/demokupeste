import type { Metadata } from "next";
import Script from "next/script";

import AnimatedPage from "./components/AnimatedPage";

export const metadata: Metadata = {
  title: "Küpeşte Modelleri İstanbul | Ücretsiz Keşif ve Fiyat Teklifi",
  description:
    "İstanbul'da küpeşte modelleri ve korkuluk çözümleri için ücretsiz keşif ve hızlı fiyat teklifi alın. Pleksi, pirinç, cam ve paslanmaz sistemlerde ölçüye özel üretim, imalat ve profesyonel montaj hizmeti.",
  keywords: [
    "küpeşte modelleri istanbul",
    "korkuluk fiyatları",
    "pleksi korkuluk",
    "pirinç küpeşte",
    "merdiven korkuluğu",
    "ücretsiz keşif",
    "korkuluk imalat montaj",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Küpeşte Modelleri İstanbul | Gold Küpeşte",
    description:
      "Pleksi, pirinç, cam ve paslanmaz küpeşte modelleri için ücretsiz keşif ve hızlı fiyat teklifi. İstanbul Ümraniye merkezli üretim, imalat ve profesyonel montaj.",
    url: "https://www.pleksimerdivenkorkuluklar.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Küpeşte Modelleri İstanbul | Ücretsiz Keşif",
    description:
      "Küpeşte ve korkuluk çözümlerinde hızlı fiyat teklifi alın. Pleksi, pirinç, cam ve paslanmaz sistemlerde ölçüye özel üretim ve montaj.",
  },
};

export default function Home() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Küpeşte ve Korkuluk İmalat Montaj Hizmeti",
    description:
      "İstanbul'da pleksi, pirinç, cam ve paslanmaz küpeşte sistemleri için üretim, keşif ve montaj hizmeti.",
    provider: {
      "@id": "https://www.pleksimerdivenkorkuluklar.com/#organization",
    },
    areaServed: {
      "@type": "City",
      name: "İstanbul",
    },
    serviceType: "Korkuluk ve Küpeşte Sistemleri",
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "TRY",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: "0",
        priceCurrency: "TRY",
      },
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Küpeşte modelleri fiyatı nasıl belirlenir?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Fiyat; metraj, malzeme türü, profil-detay seçimi ve montaj zorluk seviyesine göre belirlenir. Net teklif için keşif önerilir.",
        },
      },
      {
        "@type": "Question",
        name: "Pleksi küpeşte sararma yapar mı?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Kaliteli UV dayanımlı pleksi ve doğru bakım ile sararma riski minimum seviyede tutulur.",
        },
      },
      {
        "@type": "Question",
        name: "Montaj süresi ne kadar sürer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Proje büyüklüğüne göre değişmekle birlikte, üretim sonrası montaj çoğu projede kısa sürede tamamlanır.",
        },
      },
    ],
  };

  return (
    <>
      <AnimatedPage />
      <Script
        id="homepage-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Script
        id="homepage-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
