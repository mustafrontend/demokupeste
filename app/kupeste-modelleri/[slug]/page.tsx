import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { DetailFooter, DetailNavbar } from "../components/DetailChrome";
import GalleryLightbox from "../components/GalleryLightbox";

type PageProps = {
  params: Promise<{ slug: string }>;
};

type ModelContent = {
  title: string;
  description: string;
  intro: string;
  detail: string;
  heroImage: string;
  gallery: string[];
  features: string[];
};

const PAGE_CONTENT: Record<string, ModelContent> = {
  "pleksi-kupeste-dikme-ayak-modelleri": {
    title: "Pleksi Kupeşte Dikme Ayak Modelleri",
    description:
      "Pleksi kupeşte dikme ayak modelleri: topuzlu, duz, krom ve paslanmaz seceneklerle olcuye ozel uretim, imalat ve montaj.",
    intro:
      "Pleksi kupeşte dikme ayak modelleri, merdiven ve balkon korkuluk sistemlerinde hem tasiyici guc hem de estetik butunluk saglayan temel bilesenlerdir.",
    detail:
      "Pleksi kupeşte dikme ayak modelleri secimi, korkuluk sisteminin dayanikliligi ve gorunumu acisindan kritik oneme sahiptir. Gold Kupeşte olarak topuzlu, duz, dekoratif, krom gorunumlu ve paslanmaz alternatifleri proje olcusune gore uretip uygulariz. Uygulama alaninin ic veya dis mekan olmasi, merdiven egimi, panel kalinligi ve baglanti noktalarina gore en uygun dikme ayak tipi belirlenir. Dogru secilen pleksi kupeşte dikme ayak sistemi; sallanma riskini azaltir, montaj omrunu uzatir ve korkuluk hattinda premium bir cizgi olusturur. Istanbul Umraniye merkezli ekibimiz kesif, olculendirme, imalat ve montaj surecini uc uca yoneterek projeye ozel cozum sunar.",
    heroImage:
      "/photo/seffaf-korkuluk/pleksi-kupeste-11-2.jpg",
    gallery: [
      "/photo/seffaf-korkuluk/pleksi-kupeste-11-2.jpg",
      "/photo/seffaf-korkuluk/pleksi-kupeste-14-1.jpg",
      "/photo/seffaf-korkuluk/pleksi-kupeste-12-1.jpg",
    ],
    features: [
      "Topuzlu ve duz dikme ayak secenekleri",
      "Krom ve paslanmaz gorunum alternatifleri",
      "Merdiven egimine uygun olcuye ozel uretim",
      "Istanbul ici kesif, imalat ve montaj desteği",
    ],
  },
  "klasik-pleksi-korkuluk": {
    title: "Klasik Pleksi Korkuluk",
    description:
      "Klasik pleksi korkuluk modeli: şeffaf panel, UV dayanım ve ölçüye özel üretim seçenekleriyle modern küpeşte çözümü.",
    intro:
      "Klasik pleksi korkuluk, iç mekanlarda ışığı kesmeden güvenlik sağlayan modern bir küpeşte çözümüdür.",
    detail:
      "Bu modelde kullanılan yüksek geçirgenlikli pleksi panel, düzenli bakım uygulandığında uzun yıllar parlaklığını korur. Özellikle villa, dubleks daire ve showroom projelerinde hem güvenlik hem görsel değer üretmek için tercih edilir.",
    heroImage:
      "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-47.jpg",
    gallery: [
      "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-47.jpg",
      "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-49.jpg",
      "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-60.jpg",
    ],
    features: [
      "UV dayanımlı pleksi panel",
      "8 mm ve üzeri panel seçeneği",
      "Ölçüye özel modüler üretim",
      "Parlak veya mat yüzey opsiyonu",
    ],
  },
  "renkli-pleksi-kupeste": {
    title: "Renkli Pleksi Küpeşte",
    description:
      "Renkli pleksi küpeşte modelleri: özel renk seçenekleri, şık görünüm ve proje bazlı ölçüye özel üretim.",
    intro:
      "Renkli pleksi küpeşte modelleri, mekanın mimari karakterini güçlendiren dekoratif ve güvenli çözümler sunar.",
    detail:
      "Renk kartelasına göre üretilen pleksi paneller, konut ve ticari alanlarda hem dikkat çekici bir stil hem de uzun ömürlü kullanım sağlar. Proje ölçüsüne uygun hazırlanan sistem, montaj sürecini hızlandırır.",
    heroImage: "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-13-367x367.jpg",
    gallery: [
      "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-13-367x367.jpg",
      "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-15-367x367.jpg",
      "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-17-367x367.jpg",
    ],
    features: [
      "20+ renk alternatifi",
      "Mat ve parlak yüzey seçeneği",
      "Özel kesim ve form uygulamaları",
      "İç ve dış mekana uygun üretim",
    ],
  },
  "klasik-pirinc-kupeste": {
    title: "Klasik Pirinç Küpeşte",
    description:
      "Klasik pirinç küpeşte modeli: zamansız parlaklık, el işçiliği detayları ve premium korkuluk çözümleri.",
    intro:
      "Klasik pirinç küpeşte, lüks projelerde zarif bir görünüm ve güçlü teknik dayanım sağlayan özel bir modeldir.",
    detail:
      "Parlak yüzeyi ve el işçiliğiyle şekillendirilen pirinç detaylar, otel, restoran ve prestijli konut projelerinde sıkça tercih edilir. Doğru bakım ile uzun süre ilk günkü estetik görünümünü korur.",
    heroImage: "/photo/pirinc-korkuluk/20180315_134805_HDR-e1555924046778-768x1024.jpg",
    gallery: [
      "/photo/pirinc-korkuluk/20180315_134805_HDR-e1555924046778-768x1024.jpg",
      "/photo/pirinc-korkuluk/20180315_134930_HDR-e1555923957551-768x1024.jpg",
      "/photo/pirinc-korkuluk/20180315_135658_HDR-e1555924001253-768x1024.jpg",
    ],
    features: [
      "Premium pirinç kaplama",
      "El işçiliği detayları",
      "Korozyona dayanıklı yüzey",
      "Ölçüye özel üretim",
    ],
  },
};

const PLEKSI_KUPESTE_GALLERY = [
  "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-1-367x367.jpg",
  "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-13-367x367.jpg",
  "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-20-367x367.jpg",
];

const PLEKSI_KORKULUK_GALLERY = [
  "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-47.jpg",
  "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-49.jpg",
  "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-60.jpg",
];

const PLEKSI_MERDIVEN_GALLERY = [
  "/photo/pleksi-merdiven-korkulugu/IMG-20170814-WA0023-367x367.jpg",
  "/photo/pleksi-merdiven-korkulugu/IMG-20170829-WA0126-367x367.jpg",
  "/photo/pleksi-merdiven-korkulugu/pleksi-korkuluk-slider-1-367x367.jpg",
];

const PIRINC_GALLERY = [
  "/photo/pirinc-korkuluk/20180315_134805_HDR-e1555924046778-768x1024.jpg",
  "/photo/pirinc-korkuluk/20180315_134930_HDR-e1555923957551-768x1024.jpg",
  "/photo/pirinc-korkuluk/20180315_135658_HDR-e1555924001253-768x1024.jpg",
];

const PIRINC_MERDIVEN_GALLERY = [
  "/photo/pirinc-merdiven-korkuluk/20160818_111504-768x432.jpg",
  "/photo/pirinc-merdiven-korkuluk/20160818_111540-768x432.jpg",
  "/photo/pirinc-merdiven-korkuluk/20180315_134805_HDR-e1555924046778-768x1024.jpg",
];

const CAM_GALLERY = [
  "/photo/seffaf-korkuluk/korkuluk.jpg",
  "/photo/seffaf-korkuluk/IMG-20170829-WA0095.jpg",
  "/photo/seffaf-korkuluk/IMG-20171007-WA0002.jpg",
];

const CAM_MERDIVEN_GALLERY = [
  "/photo/seffaf-merdiven-korkuluk/20210429_174127-scaled.jpg",
  "/photo/seffaf-merdiven-korkuluk/20210429_174141-scaled.jpg",
  "/photo/seffaf-merdiven-korkuluk/20210730_155023-scaled.jpg",
];

const TOPUZ_GALLERY = [
  "/photo/pleksi-topuzlar-90.jpg",
  "/photo/pleksi-topuzlar-91.jpg",
  "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-71.jpg",
];

const SLUG_SEO_META: Record<string, { title: string; focus: string }> = {
  "pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri": {
    title: "Pleksi Kupeşte Modelleri ve Pleksi Kupeşte Sistemleri",
    focus: "pleksi kupeşte modelleri",
  },
  "pleksi-kupeste-dikme-ayak-modelleri": {
    title: "Pleksi Kupeşte Dikme Ayak Modelleri",
    focus: "pleksi kupeşte dikme ayak modelleri",
  },
  "pleksi-kupeste-sistemleri-ve-pleksi-kupeste-malzeme-satisi": {
    title: "Pleksi Kupeşte Sistemleri ve Pleksi Kupeşte Malzeme Satışı",
    focus: "pleksi kupeşte malzeme satışı",
  },
  "klasik-pleksi-korkuluk": {
    title: "Klasik Pleksi Korkuluk",
    focus: "klasik pleksi korkuluk",
  },
  "pleksi-merdiven-korkulugu": {
    title: "Pleksi Merdiven Korkuluğu",
    focus: "pleksi merdiven korkuluğu",
  },
  "pleksi-korkuluk-modelleri": {
    title: "Pleksi Korkuluk Modelleri",
    focus: "pleksi korkuluk modelleri",
  },
  "pleksi-merdiven-korkuluk": {
    title: "Pleksi Merdiven Korkuluk",
    focus: "pleksi merdiven korkuluk",
  },
  "seffaf-pleksi-merdiven-korkuluk-modelleri-ve-sistemleri-imalat-ve-montaj": {
    title: "Şeffaf Pleksi Merdiven Korkuluk Modelleri ve Sistemleri",
    focus: "şeffaf pleksi merdiven korkuluk",
  },
  "pleksi-korkuluk-dikme-ayak-modelleri-ve-pleksi-kupeste-sistemleri-imalat-ve-satis": {
    title: "Pleksi Korkuluk Dikme Ayak Modelleri ve Kupeşte Sistemleri",
    focus: "pleksi korkuluk dikme ayak modelleri",
  },
  "pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri": {
    title: "Pleksi Korkuluk Modelleri ve Pleksi Merdiven Korkuluk Sistemleri",
    focus: "pleksi korkuluk sistemleri",
  },
  "pirinc-kupeste": {
    title: "Pirinç Kupeşte",
    focus: "pirinç kupeşte",
  },
  "pirinc-merdiven-korkulugu": {
    title: "Pirinç Merdiven Korkuluğu",
    focus: "pirinç merdiven korkuluğu",
  },
  "pirinc-pleksi-kupeste": {
    title: "Pirinç Pleksi Kupeşte",
    focus: "pirinç pleksi kupeşte",
  },
  "pirinc-merdiven-korkuluk": {
    title: "Pirinç Merdiven Korkuluk",
    focus: "pirinç merdiven korkuluk",
  },
  "pirinc-korkuluk": {
    title: "Pirinç Korkuluk",
    focus: "pirinç korkuluk",
  },
  "pleksi-cam-korkuluk": {
    title: "Pleksi Cam Korkuluk",
    focus: "pleksi cam korkuluk",
  },
  "seffaf-korkuluk": {
    title: "Şeffaf Korkuluk",
    focus: "şeffaf korkuluk",
  },
  "seffaf-merdiven-korkuluk": {
    title: "Şeffaf Merdiven Korkuluk",
    focus: "şeffaf merdiven korkuluk",
  },
  "kristal-korkuluk": {
    title: "Kristal Korkuluk",
    focus: "kristal korkuluk",
  },
  "kare-pleksi-korkuluk": {
    title: "Kare Pleksi Korkuluk",
    focus: "kare pleksi korkuluk",
  },
  "kare-pleksi-kupeste": {
    title: "Kare Pleksi Kupeşte",
    focus: "kare pleksi kupeşte",
  },
  "saydam-korkuluk": {
    title: "Saydam Korkuluk",
    focus: "saydam korkuluk",
  },
  "saydam-merdiven-korkuluk": {
    title: "Saydam Merdiven Korkuluk",
    focus: "saydam merdiven korkuluk",
  },
  "buzlu-korkuluk": {
    title: "Buzlu Korkuluk",
    focus: "buzlu korkuluk",
  },
  "isiltili-korkuluk": {
    title: "Işıltılı Korkuluk",
    focus: "ışıltılı korkuluk",
  },
  "sade-pleksi-korkuluk": {
    title: "Sade Pleksi Korkuluk",
    focus: "sade pleksi korkuluk",
  },
  "topuz-ayak-korkuluk": {
    title: "Topuz Ayak Korkuluk",
    focus: "topuz ayak korkuluk",
  },
  "cam-korkuluk": {
    title: "Cam Korkuluk",
    focus: "cam korkuluk",
  },
  "pleksi-korkuluk-malzeme-satisi": {
    title: "Pleksi Korkuluk Malzeme Satışı",
    focus: "pleksi korkuluk malzeme satışı",
  },
  "pirinc-korkuluk-malzeme-satisi": {
    title: "Pirinç Korkuluk Malzeme Satışı",
    focus: "pirinç korkuluk malzeme satışı",
  },
  "korkuluk-imlat-ve-montaj": {
    title: "Korkuluk İmalat ve Montaj",
    focus: "korkuluk imalat ve montaj",
  },
  "korkuluk-fiyatlari": {
    title: "Korkuluk Fiyatları",
    focus: "korkuluk fiyatları",
  },
  "korkuluk-modelleri-ve-fiyatlari": {
    title: "Korkuluk Modelleri ve Fiyatları",
    focus: "korkuluk modelleri ve fiyatları",
  },
};

function toTitleCaseFromSlug(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getCategoryFromSlug(slug: string): "pirinc" | "cam" | "pleksi" {
  if (slug.includes("pirinc")) return "pirinc";
  if (slug.includes("cam") || slug.includes("kristal") || slug.includes("seffaf")) return "cam";
  return "pleksi";
}

function getGalleryBySlug(slug: string): string[] {
  if (slug.includes("pirinc-merdiven")) return PIRINC_MERDIVEN_GALLERY;
  if (slug.includes("pirinc")) return PIRINC_GALLERY;

  if (slug.includes("topuz")) return TOPUZ_GALLERY;

  if (slug.includes("seffaf-merdiven")) return CAM_MERDIVEN_GALLERY;
  if (slug.includes("seffaf") || slug.includes("cam") || slug.includes("kristal")) return CAM_GALLERY;

  if (slug.includes("pleksi-merdiven")) return PLEKSI_MERDIVEN_GALLERY;
  if (slug.includes("kupeste") || slug.includes("dikme-ayak")) return PLEKSI_KUPESTE_GALLERY;

  return PLEKSI_KORKULUK_GALLERY;
}

function buildFallbackContent(slug: string): ModelContent {
  const meta = SLUG_SEO_META[slug];
  const title = meta?.title ?? toTitleCaseFromSlug(slug);
  const focusKeyword = meta?.focus ?? `${title.toLowerCase()} modelleri`;
  const category = getCategoryFromSlug(slug);
  const gallery = getGalleryBySlug(slug);
  const heroImage = gallery[0];

  if (category === "pirinc") {
    return {
      title,
      description:
        `${focusKeyword}: ölçüye özel üretim, şık tasarım ve profesyonel montaj çözümleri.`,
      intro:
        `${title}, iç mekan ve merdiven projelerinde klasik görünümü modern detaylarla birleştirir.`,
      detail:
        `${focusKeyword} seçimi yapılırken profil kesiti, yüzey bitişi, montaj noktaları ve proje metrajı birlikte değerlendirilmelidir. Gold Küpeşte ekibi keşif, ölçülendirme, imalat ve montaj sürecini uçtan uca yöneterek hem dayanıklı hem de estetik bir sonuç üretir.`,
      heroImage,
      gallery,
      features: [
        "Pirinç yüzey seçenekleri",
        "Ölçüye özel üretim",
        "Proje bazlı montaj planı",
        "Uzun ömürlü kullanım",
      ],
    };
  }

  if (category === "cam") {
    return {
      title,
      description:
        `${focusKeyword}: ferah görünüm, güçlü taşıyıcı yapı ve profesyonel uygulama.`,
      intro:
        `${title}, görüş alanını koruyan modern mimari çözümler sunar.`,
      detail:
        `${focusKeyword} uygulamalarında güvenlik, bağlantı detayı ve kenar işleme kalitesi kritik önemdedir. Projeye uygun panel kalınlığı ve taşıyıcı sistem seçilerek uzun ömürlü, güvenli ve modern bir kullanım elde edilir.`,
      heroImage,
      gallery,
      features: [
        "Modern ve şeffaf görünüm",
        "Proje bazlı panel seçimi",
        "Güvenli bağlantı detayları",
        "İç/dış mekana uygun çözümler",
      ],
    };
  }

  return {
    title,
    description:
      `${focusKeyword}: ölçüye özel imalat, modern tasarım ve profesyonel montaj.`,
    intro:
      `${title}, merdiven ve balkon uygulamalarında şeffaf, modern ve güvenli bir kullanım sunar.`,
    detail:
      `${focusKeyword} çözümlerinde panel kalınlığı, bağlantı elemanları, montaj hattı ve kullanım alanı birlikte planlanmalıdır. Gold Küpeşte, İstanbul merkezli üretim ve uygulama gücüyle projeye özel ölçülendirme yaparak uzun ömürlü bir sistem sunar.`,
    heroImage,
    gallery,
    features: [
      "UV dayanımlı pleksi panel",
      "Ölçüye özel üretim",
      "Şeffaf ve modern görünüm",
      "Profesyonel montaj desteği",
    ],
  };
}

export async function generateStaticParams() {
  const allSlugs = Array.from(new Set([...Object.keys(PAGE_CONTENT), ...Object.keys(SLUG_SEO_META)]));
  return allSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGE_CONTENT[slug] ?? buildFallbackContent(slug);
  const extendedDescription = `${page.description} ${page.detail.slice(0, 170)}...`;
  const seoTitle = `${page.title} İstanbul | Ölçüye Özel | Gold Küpeşte`;

  return {
    title: seoTitle,
    description: extendedDescription,
    keywords: [
      page.title.toLowerCase(),
      "küpeşte modelleri",
      "pleksi korkuluk",
      "merdiven korkuluğu",
      "istanbul küpeşte",
    ],
    alternates: {
      canonical: `/kupeste-modelleri/${slug}`,
    },
    openGraph: {
      title: seoTitle,
      description: extendedDescription,
      url: `/kupeste-modelleri/${slug}`,
      type: "article",
      images: [
        {
          url: page.heroImage,
          alt: page.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: extendedDescription,
      images: [page.heroImage],
    },
  };
}

export default async function DynamicKupesteDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const page = PAGE_CONTENT[slug] ?? buildFallbackContent(slug);

  return (
    <>
      <DetailNavbar activePath={`/kupeste-modelleri/${slug}`} />
      <main className="min-h-screen bg-[#f8f8f8] text-[#1b1b1b]">
        <section className="relative overflow-hidden bg-[#111111]">
          <Image src={page.heroImage} alt={page.title} fill className="object-cover opacity-25" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/65 to-[#111111]/20" />
          <div className="relative mx-auto max-w-[1200px] px-4 py-16 md:px-6 md:py-24">
            <Link href="/kupeste-modelleri" className="text-sm text-white/80 hover:text-white">
              ← Küpeşte Modellerine Dön
            </Link>
            <h1 className="mt-4 text-3xl font-black text-white md:text-5xl">{page.title}</h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/80">{page.intro}</p>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1200px] gap-6 px-4 py-10 md:grid-cols-3 md:px-6">
          <article className="rounded-xl bg-white p-5 ring-1 ring-black/5 md:col-span-2">
            <h2 className="text-2xl font-bold">Model Detayları</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#565656]">{page.detail}</p>

            <h3 className="mt-6 text-lg font-bold">Teknik Özellikler</h3>
            <ul className="mt-3 grid gap-2 text-sm text-[#555] sm:grid-cols-2">
              {page.features.map((feature) => (
                <li key={feature} className="rounded-lg bg-[#f6f6f6] px-3 py-2">
                  {feature}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-lg font-bold">Proje Fotoğrafları</h3>
            <GalleryLightbox images={page.gallery} title={page.title} />
          </article>

          <aside className="space-y-4 rounded-xl bg-white p-5 ring-1 ring-black/5">
            <h3 className="text-lg font-bold">Hızlı İletişim</h3>
            <p className="text-sm leading-6 text-[#666]">
              Projenize uygun model, fiyat ve teslim süresi bilgisi için bizi doğrudan arayabilirsiniz.
            </p>

            <a
              href="tel:+902163648806"
              className="group block overflow-hidden rounded-xl bg-gradient-to-b from-[#ff1f2f] to-[#b1001f] px-5 py-4 text-white shadow-[0_10px_30px_rgba(177,0,31,0.25)] transition-transform hover:-translate-y-0.5"
            >
              <p className="text-xs uppercase tracking-[0.12em] text-white/80">Müşteri Hizmetleri</p>
              <p className="mt-1 text-3xl font-black tracking-wide">0216 364 88 06</p>
            </a>

            <a
              href="tel:+905356417189"
              className="group block overflow-hidden rounded-xl bg-gradient-to-b from-[#ff1f2f] to-[#b1001f] px-5 py-4 text-white shadow-[0_10px_30px_rgba(177,0,31,0.25)] transition-transform hover:-translate-y-0.5"
            >
              <p className="text-xs uppercase tracking-[0.12em] text-white/80">Mobil Hat</p>
              <p className="mt-1 text-3xl font-black tracking-wide">0535 641 71 89</p>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href="https://wa.me/905356417189"
                className="rounded-lg border border-[#25D366] px-4 py-2.5 text-center text-sm font-bold text-[#25D366]"
              >
                WhatsApp
              </a>
              <a
                href="mailto:goldkupeste@gmail.com"
                className="rounded-lg border border-[#1f1f1f] px-4 py-2.5 text-center text-sm font-bold text-[#1f1f1f]"
              >
                E-Posta
              </a>
            </div>
          </aside>
        </section>
      </main>
      <DetailFooter />
    </>
  );
}
