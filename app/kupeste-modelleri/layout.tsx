import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Küpeşte Modelleri İstanbul | Keşif ve Montaj | Gold Küpeşte",
  description:
    "Küpeşte modelleri rehberi: pleksi küpeşte, pirinç küpeşte, cam korkuluk ve şeffaf merdiven korkuluk seçeneklerini teknik detaylarıyla inceleyin. Gold Küpeşte olarak İstanbul Ümraniye merkezli ölçüye özel üretim, keşif, imalat ve profesyonel montaj hizmeti sunuyoruz.",
  keywords: [
    "küpeşte modelleri",
    "pleksi küpeşte",
    "pirinç küpeşte",
    "cam korkuluk",
    "paslanmaz korkuluk",
    "korkuluk fiyatları",
    "korkuluk imalat ve montaj",
    "şeffaf merdiven korkuluk",
    "pleksi korkuluk malzeme satışı",
    "pleksi korkuluk",
    "merdiven korkuluğu",
    "korkuluk modelleri ve fiyatları",
    "istanbul küpeşte",
  ],
  alternates: {
    canonical: "/kupeste-modelleri",
  },
  openGraph: {
    title: "Küpeşte Modelleri İstanbul | 1995'ten Beri Gold Küpeşte",
    description:
      "Pleksi küpeşte, pirinç küpeşte, paslanmaz ve cam korkuluk alt menülerini tek sayfada detaylı inceleyin. Malzeme karşılaştırması, uygulama alanları, imalat-montaj süreci ve fiyatlandırma yaklaşımını SEO odaklı içeriklerle keşfedin.",
    url: "/kupeste-modelleri",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Küpeşte Modelleri İstanbul | Gold Küpeşte",
    description:
      "Küpeşte modelleri alt menü rehberi: pleksi, pirinç, cam korkuluk, malzeme satışı, imalat, montaj ve fiyat sayfaları. İstanbul'da ölçüye özel küpeşte çözümleri için teknik ve ticari içerikleri inceleyin.",
  },
};

export default function KupesteModelleriLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
