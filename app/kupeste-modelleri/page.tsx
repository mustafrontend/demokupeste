"use client";

import { useRef, useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";

/* ───────────────────────────────────────────
   Data
─────────────────────────────────────────── */
const CATEGORIES = [
  { id: "hepsi", label: "Tümü" },
  { id: "pleksi", label: "Pleksi Küpeşte" },
  { id: "pirinc", label: "Pirinç Küpeşte" },
  { id: "paslanmaz", label: "Paslanmaz Çelik" },
  { id: "cam", label: "Cam Korkuluk" },
  { id: "dis", label: "Dış Mekan" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

interface Product {
  id: number;
  category: Exclude<CategoryId, "hepsi">;
  slug?: string;
  title: string;
  subtitle: string;
  detail: string;
  price: string;
  badge?: string;
  image: string;
  features: string[];
  accent: string;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    category: "pleksi",
    slug: "klasik-pleksi-korkuluk",
    title: "Klasik Pleksi Korkuluk",
    subtitle: "Şeffaf Panel Serisi",
    detail: "İç mekan merdivenlerde ışığı kesmeden modern görünüm sağlayan, bakım ihtiyacı düşük ve uzun ömürlü pleksi küpeşte modeli.",
    price: "Fiyat için arayın",
    badge: "En Çok Satan",
    image: "https://www.goldkupeste.com/wp-content/uploads/2022/06/pleksi-merdiven-korkuluk.webp",
    features: ["UV Dayanımlı", "8mm Ekstra Şeffaf", "Parlak Finish"],
    accent: "#f4b400",
  },
  {
    id: 2,
    category: "pleksi",
    slug: "renkli-pleksi-kupeste",
    title: "Renkli Pleksi Küpeşte",
    subtitle: "Renk Seçenekleri Serisi",
    detail: "Mimari konsepte özel renk alternatifleriyle üretilen, villa ve ticari projelerde estetik bütünlük sunan dekoratif küpeşte çözümü.",
    price: "Fiyat için arayın",
    image: "https://www.goldkupeste.com/wp-content/uploads/2022/06/pleksi-merdiven-korkuluk.webp",
    features: ["20+ Renk Seçeneği", "Mat veya Parlak", "Özel Kesim"],
    accent: "#f4b400",
  },
  {
    id: 3,
    category: "pirinc",
    slug: "klasik-pirinc-kupeste",
    title: "Klasik Pirinç Küpeşte",
    subtitle: "Zamansız Lüks Serisi",
    detail: "Parlak yüzeyi ve el işçiligi detaylarıyla otel, restoran ve prestijli konut projelerinde sık tercih edilen premium pirinç küpeşte.",
    price: "Fiyat için arayın",
    badge: "Premium",
    image: "https://www.goldkupeste.com/wp-content/uploads/2022/08/pirinc-kupeste-3.jpeg",
    features: ["Altın Rengi Kaplama", "Korozyon Dayanımlı", "El İşçiliği"],
    accent: "#b8860b",
  },
  {
    id: 4,
    category: "pirinc",
    title: "Modern Pirinç Profil",
    subtitle: "Contemporary Serisi",
    detail: "Kare profil geometriye sahip bu model, çağdaş iç mekanlarda lüks çizgiyi korurken yalın bir mimari etki oluşturur.",
    price: "Fiyat için arayın",
    image: "https://www.goldkupeste.com/wp-content/uploads/2022/08/pirinc-kupeste-3.jpeg",
    features: ["Satin Finish", "Kare Profil", "Kaynak Yok"],
    accent: "#b8860b",
  },
  {
    id: 5,
    category: "paslanmaz",
    title: "Paslanmaz Çelik Korkuluk",
    subtitle: "304 Serisi",
    detail: "Yoğun kullanım alanlarında yüksek dayanım sağlayan 304 kalite paslanmaz çelik model, uzun servis ömrü ve temiz görünüm sunar.",
    price: "Fiyat için arayın",
    badge: "Dış Mekan",
    image: "https://www.goldkupeste.com/wp-content/uploads/2026/04/slider-pleksi-e1775343770553.jpg",
    features: ["304 Grade Çelik", "Ayna Parlak", "15 Yıl Garanti"],
    accent: "#607d8b",
  },
  {
    id: 6,
    category: "paslanmaz",
    title: "Paslanmaz + Cam Kombo",
    subtitle: "Hybrid Serisi",
    detail: "Paslanmaz taşıyıcı ile temperli camı birleştiren hibrit tasarım; görüş alanını açar, mekanlara ferah ve güçlü bir karakter kazandırır.",
    price: "Fiyat için arayın",
    image: "https://www.goldkupeste.com/wp-content/uploads/2026/04/slider-pleksi-e1775343770553.jpg",
    features: ["316 Grade Çelik", "10mm Temperli Cam", "Çerçevesiz"],
    accent: "#607d8b",
  },
  {
    id: 7,
    category: "cam",
    title: "Çerçevesiz Cam Korkuluk",
    subtitle: "Minimal Serisi",
    detail: "Çerçevesiz montaj detayı sayesinde panoramik görüş isteyen projelerde maksimum şeffaflık ve zarif bir siluet elde edilir.",
    price: "Fiyat için arayın",
    badge: "Yeni",
    image: "https://www.goldkupeste.com/wp-content/uploads/2022/06/pleksi-merdiven-korkuluk.webp",
    features: ["12mm Temperli Cam", "Görünmez Montaj", "Tam Şeffaf"],
    accent: "#00acc1",
  },
  {
    id: 8,
    category: "dis",
    title: "Dış Mekan Paslanmaz",
    subtitle: "Outdoor Pro Serisi",
    detail: "Yağmur, güneş ve sıcaklık farklarına karşı dirençli dış mekan sınıfı malzemelerle üretilen güvenli korkuluk sistemi.",
    price: "Fiyat için arayın",
    badge: "Hava Dayanımlı",
    image: "https://www.goldkupeste.com/wp-content/uploads/2026/04/slider-pleksi-e1775343770553.jpg",
    features: ["316L Grade", "Anti-Korozyon", "−30°C / +80°C"],
    accent: "#f4b400",
  },
];

const MENU_GUIDE = [
  {
    title: "Pleksi Küpeşte Alt Menüsü",
    description:
      "Pleksi küpeşte modelleri, pleksi dikme-ayak çözümleri ve malzeme satışına yönelik teknik alt başlıklar.",
    links: [
      { label: "Pleksi Küpeşte Modelleri ve Sistemleri", href: "/kupeste-modelleri/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri" },
      { label: "Pleksi Küpeşte Dikme ve Ayak Modelleri", href: "/kupeste-modelleri/pleksi-kupeste-dikme-ayak-modelleri" },
      { label: "Pleksi Küpeşte Malzeme Satışı", href: "/kupeste-modelleri/pleksi-kupeste-sistemleri-ve-pleksi-kupeste-malzeme-satisi" },
    ],
  },
  {
    title: "Pirinç Küpeşte Alt Menüsü",
    description:
      "Pirinç küpeşte sistemleri, merdiven uygulamaları ve dekoratif pirinç korkuluk seçenekleri.",
    links: [
      { label: "Pirinç Küpeşte", href: "/kupeste-modelleri/pirinc-kupeste" },
      { label: "Pirinç Merdiven Korkuluğu", href: "/kupeste-modelleri/pirinc-merdiven-korkulugu" },
      { label: "Pirinç Korkuluk", href: "/kupeste-modelleri/pirinc-korkuluk" },
    ],
  },
  {
    title: "Şeffaf ve Cam Korkuluk Alt Menüsü",
    description:
      "Şeffaf merdiven korkuluk, kristal korkuluk, cam korkuluk ve modern görüş açıklığı odaklı sistemler.",
    links: [
      { label: "Şeffaf Korkuluk", href: "/kupeste-modelleri/seffaf-korkuluk" },
      { label: "Şeffaf Merdiven Korkuluk", href: "/kupeste-modelleri/seffaf-merdiven-korkuluk" },
      { label: "Cam Korkuluk", href: "/kupeste-modelleri/cam-korkuluk" },
    ],
  },
  {
    title: "İmalat, Montaj ve Fiyat Alt Menüsü",
    description:
      "Korkuluk imalat ve montaj süreçleri ile fiyat odaklı karar destek sayfaları.",
    links: [
      { label: "Korkuluk İmalat ve Montaj", href: "/kupeste-modelleri/korkuluk-imlat-ve-montaj" },
      { label: "Korkuluk Fiyatları", href: "/kupeste-modelleri/korkuluk-fiyatlari" },
      { label: "Korkuluk Modelleri ve Fiyatları", href: "/kupeste-modelleri/korkuluk-modelleri-ve-fiyatlari" },
    ],
  },
];

const SEO_KEYWORDS = [
  "küpeşte modelleri",
  "pleksi küpeşte modelleri",
  "pirinç küpeşte modelleri",
  "cam korkuluk",
  "şeffaf merdiven korkuluk",
  "korkuluk fiyatları",
  "korkuluk imalat montaj",
  "pleksi korkuluk malzeme satışı",
  "kare pleksi küpeşte",
  "saydam korkuluk",
];

/* ───────────────────────────────────────────
   3D Tilt Card
─────────────────────────────────────────── */
function ProductCard({ product, index }: { product: Product; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(mx, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current!.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_16px_rgba(0,0,0,0.07)] ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-[0_8px_40px_rgba(0,0,0,0.13)]"
    >
      {/* Badge */}
      {product.badge && (
        <span
          className="absolute top-3 left-3 z-10 rounded-full px-3 py-1 text-[11px] font-bold text-white"
          style={{ backgroundColor: product.accent }}
        >
          {product.badge}
        </span>
      )}

      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#f5f5f5]">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: product.accent }}>
            {product.subtitle}
          </p>
          <h3 className="mt-1 text-[17px] font-bold text-[#111]">{product.title}</h3>
          <p className="mt-2 text-[13px] leading-relaxed text-[#666]">{product.detail}</p>
        </div>

        {/* Features */}
        <ul className="flex flex-wrap gap-1.5">
          {product.features.map((f) => (
            <li key={f} className="rounded-full bg-[#f4f4f4] px-2.5 py-1 text-[11px] font-medium text-[#555]">
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto border-t border-[#f0f0f0] pt-3">
          <span className="text-sm font-semibold text-[#333]">{product.price}</span>
          <div className="mt-3 flex items-center gap-2">
            {product.slug ? (
              <Link
                href={`/kupeste-modelleri/${product.slug}`}
                className="inline-flex rounded-lg border border-[#d9d9d9] px-4 py-2 text-sm font-semibold text-[#333] transition-colors hover:border-[#f4b400] hover:text-[#f4b400]"
              >
                Bilgi Al
              </Link>
            ) : (
              <a
                href="#iletisim"
                className="inline-flex rounded-lg border border-[#d9d9d9] px-4 py-2 text-sm font-semibold text-[#333] transition-colors hover:border-[#f4b400] hover:text-[#f4b400]"
              >
                Bilgi Al
              </a>
            )}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+905356417189"
              className="rounded-lg px-4 py-2 text-sm font-bold text-white"
              style={{ backgroundColor: product.accent }}
            >
              Fiyat Al
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ───────────────────────────────────────────
  Main Page
─────────────────────────────────────────── */
export default function KupesteModelleriPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("hepsi");

  const filtered =
    activeCategory === "hepsi"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const submenuItemList = MENU_GUIDE.flatMap((section) => section.links);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Küpeşte Modelleri",
    url: "https://www.pleksimerdivenkorkuluklar.com/kupeste-modelleri",
    description:
      "Küpeşte modelleri alt menü rehberi: pleksi, pirinç, cam korkuluk, malzeme satışı, imalat, montaj ve fiyat sayfaları.",
    inLanguage: "tr-TR",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: "https://www.pleksimerdivenkorkuluklar.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Küpeşte Modelleri",
        item: "https://www.pleksimerdivenkorkuluklar.com/kupeste-modelleri",
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Küpeşte Modelleri Alt Menü Sayfaları",
    itemListElement: submenuItemList.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      url: `https://www.pleksimerdivenkorkuluklar.com${item.href}`,
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Küpeşte Modelleri Danışmanlık ve Uygulama",
    description:
      "Pleksi, pirinç, cam ve paslanmaz küpeşte modelleri için keşif, projelendirme, imalat ve montaj hizmeti.",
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
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Küpeşte modelleri nasıl seçilmeli?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Seçimde kullanım alanı, güvenlik ihtiyacı, malzeme dayanımı ve mekanın mimari tarzı birlikte değerlendirilmelidir.",
        },
      },
      {
        "@type": "Question",
        name: "Pleksi ve pirinç küpeşte arasındaki fark nedir?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pleksi küpeşte daha modern ve ferah görünüm sunar, pirinç küpeşte ise klasik ve premium bir estetik sağlar.",
        },
      },
      {
        "@type": "Question",
        name: "Korkuluk fiyatları hangi kriterlere göre değişir?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Metraj, malzeme tipi, özel işçilik detayları ve montaj koşulları fiyatlandırmayı doğrudan etkiler.",
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-[#161616]">
      <Navbar activePath="/kupeste-modelleri" />

      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-[#eee]">
        <div className="mx-auto max-w-[1380px] px-4 py-3 md:px-6">
          <nav className="flex items-center gap-2 text-sm text-[#888]">
            <Link href="/" className="hover:text-[#f4b400] transition-colors">Ana Sayfa</Link>
            <span>/</span>
            <span className="text-[#f4b400] font-semibold">Küpeşte Modelleri</span>
          </nav>
        </div>
      </div>

      {/* ── Hero Banner ── */}
      <section className="relative overflow-hidden bg-[#111111]">
        <div className="absolute inset-0">
          <Image
            src="https://www.goldkupeste.com/wp-content/uploads/2022/06/pleksi-merdiven-korkuluk.webp"
            alt="Küpeşte Modelleri"
            fill
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/60 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-[1380px] px-4 py-16 md:px-6 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[12px] font-bold uppercase tracking-[0.4em] text-[#f4b400] mb-3">
              Gold Küpeşte
            </p>
            <h1 className="text-3xl font-black text-white md:text-5xl lg:text-6xl leading-tight">
              Küpeşte <span className="text-[#f4b400]">Modelleri</span>
            </h1>
            <p className="mt-4 max-w-lg text-[15px] text-white/70 leading-relaxed">
              Pleksi, pirinç, paslanmaz çelik ve cam seçenekleriyle 1.000&apos;den fazla model arasından
              evinize en uygun küpeşte sistemini keşfedin.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <motion.a
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                href="tel:+905356417189"
                className="rounded-sm bg-[#f4b400] px-6 py-3 text-sm font-bold tracking-wide text-white hover:bg-[#d99f00]"
              >
                ÜCRETSİZ KEŞİF TALEP ET
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                href="https://wa.me/905356417189"
                className="rounded-sm border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20"
              >
                WhatsApp&apos;tan Yazın
              </motion.a>
            </div>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-12 grid grid-cols-3 gap-4 max-w-lg"
          >
            {[
              { value: "1000+", label: "Farklı Model" },
              { value: "15+", label: "Yıl Deneyim" },
              { value: "5000+", label: "Mutlu Müşteri" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-black text-[#f4b400] md:text-3xl">{value}</p>
                <p className="text-[11px] text-white/60 mt-0.5">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SEO Content ── */}
      <section id="malzeme-rehberi" className="mx-auto max-w-[1380px] px-4 pb-12 md:px-6 md:pb-16">
        <div className="rounded-2xl border border-[#ececec] bg-white p-6 md:p-8">
          <h2 className="text-2xl font-black text-[#111] md:text-3xl">Küpeşte Modelleri Detay Rehberi</h2>
          <p className="mt-4 text-[15px] leading-7 text-[#4e4e4e]">
            Küpeşte modeli seçerken malzeme dayanımı, kullanım alanı, bakım ihtiyacı ve görsel uyum birlikte değerlendirilmelidir.
            Pleksi küpeşte modelleri modern ve aydınlık bir görünüm sunarken, pirinç küpeşte modelleri klasik ve lüks mekanlarda
            öne çıkar. Paslanmaz çelik küpeşte çeşitleri ise iç ve dış mekan projelerinde uzun ömürlü performans sağlar.
          </p>
          <p className="mt-3 text-[15px] leading-7 text-[#4e4e4e]">
            Gold Küpeşte olarak her proje için ölçüye özel üretim yapıyor, keşif sonrası doğru model önerisiyle montaj sürecini
            uçtan uca yönetiyoruz. Daha fazla kurumsal bilgi ve referans için
            <a href="https://www.pleksimerdivenkorkuluklar.com/kupeste-modelleri/" className="ml-1 font-semibold text-[#f4b400] underline-offset-4 hover:underline">
              pleksimerdivenkorkuluklar.com/kupeste-modelleri
            </a>
            sayfasını inceleyebilirsiniz.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article id="pleksi-kupeste" className="rounded-xl bg-[#fff6f2] p-5 ring-1 ring-[#f4b400]/15">
              <h3 className="text-lg font-bold text-[#111]">Pleksi Küpeşte Modelleri</h3>
              <p className="mt-2 text-sm leading-6 text-[#555]">
                Pleksi küpeşte modelleri, ışık geçirgenliği sayesinde merdiven ve galeri boşluklarında daha ferah bir görünüm üretir.
                UV dayanımlı seçeneklerle sararma riskini azaltır, düzenli temizlikle uzun yıllar parlaklığını korur.
              </p>
            </article>

            <article id="pirinc-kupeste" className="rounded-xl bg-[#fffaf0] p-5 ring-1 ring-[#b8860b]/20">
              <h3 className="text-lg font-bold text-[#111]">Pirinç Küpeşte Modelleri</h3>
              <p className="mt-2 text-sm leading-6 text-[#555]">
                Pirinç küpeşte modelleri, mekanın değer algısını yükselten sıcak metal tonlarıyla dikkat çeker.
                Otel, villa ve davet alanlarında dekoratif bütünlük sağlar; doğru bakım ile parlak yüzey kalitesini uzun süre korur.
              </p>
            </article>
          </div>

          <div className="mt-8 rounded-xl border border-[#ececec] bg-[#fafafa] p-5 md:p-6">
            <h3 className="text-lg font-bold text-[#111]">Anahtar Kelime Kümesi</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {SEO_KEYWORDS.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-[#e5e5e5] bg-white px-3 py-1 text-xs font-semibold text-[#555]"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Submenu SEO Guide ── */}
      <section className="mx-auto max-w-[1380px] px-4 pb-12 md:px-6 md:pb-16">
        <div className="rounded-2xl border border-[#ececec] bg-white p-6 md:p-8">
          <h2 className="text-2xl font-black text-[#111] md:text-3xl">Alt Menüye Göre Küpeşte Modelleri Rehberi</h2>
          <p className="mt-4 text-[15px] leading-7 text-[#4f4f4f]">
            Bu bölümde üst menüde yer alan alt kategori yapısını SEO odaklı biçimde listeliyoruz.
            İlgili menülere geçerek pleksi küpeşte modelleri, pirinç küpeşte sistemleri, cam korkuluk çözümleri,
            malzeme satışı, imalat ve montaj ile fiyat sayfalarına doğrudan ulaşabilirsiniz.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {MENU_GUIDE.map((section) => (
              <article key={section.title} className="rounded-xl border border-black/10 bg-[#fcfcfc] p-5">
                <h3 className="text-lg font-bold text-[#111]">{section.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5b5b5b]">{section.description}</p>
                <ul className="mt-4 space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm font-semibold text-[#d99f00] transition-colors hover:text-[#f4b400]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Filter + Grid ── */}
      <section className="mx-auto max-w-[1380px] px-4 py-12 md:px-6 md:py-16">
        {/* Category filter tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map(({ id, label }) => (
            <motion.button
              key={id}
              onClick={() => setActiveCategory(id)}
              whileTap={{ scale: 0.95 }}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                activeCategory === id
                  ? "bg-[#f4b400] text-white shadow-md"
                  : "bg-white text-[#444] ring-1 ring-black/10 hover:ring-[#f4b400]/50 hover:text-[#f4b400]"
              }`}
            >
              {label}
              {activeCategory === id && (
                <span className="ml-2 text-[10px] font-bold opacity-80">
                  ({id === "hepsi" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === id).length})
                </span>
              )}
            </motion.button>
          ))}
        </div>

        {/* Section heading */}
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-black text-[#111] md:text-3xl">
              {activeCategory === "hepsi"
                ? "Tüm Modeller"
                : CATEGORIES.find((c) => c.id === activeCategory)?.label}
            </h2>
            <p className="mt-1 text-sm text-[#888]">
              {filtered.length} model listeleniyor
            </p>
          </div>
          <p className="hidden text-sm text-[#aaa] md:block">
            Kart üzerinde fare gezdirin — 3D efekt aktif
          </p>
        </div>

        {/* Product grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ── Info strips ── */}
      <section className="bg-white border-y border-[#eee]">
        <div className="mx-auto max-w-[1380px] px-4 py-10 md:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "🏆", title: "Premium Kalite", desc: "Sadece A-grade malzeme kullanıyoruz." },
              { icon: "📐", title: "Ölçüye Özel", desc: "Her proje için özel üretim yapıyoruz." },
              { icon: "🚚", title: "Hızlı Teslimat", desc: "Sipariş sonrası 7-14 gün içinde montaj." },
              { icon: "🔒", title: "Garanti", desc: "Tüm ürünlerimizde 5 yıl garanti sunuyoruz." },
            ].map(({ icon, title, desc }) => (
              <motion.div
                key={title}
                whileHover={{ y: -4 }}
                className="flex gap-4 items-start"
              >
                <span className="text-3xl shrink-0">{icon}</span>
                <div>
                  <h3 className="font-bold text-[#111]">{title}</h3>
                  <p className="text-sm text-[#777] mt-0.5">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section id="iletisim" className="bg-[#f4b400]">
        <div className="mx-auto max-w-[1380px] px-4 py-12 md:px-6 md:py-16">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div className="text-white">
              <h2 className="text-2xl font-black md:text-3xl">
                Aradığınız modeli bulamadınız mı?
              </h2>
              <p className="mt-2 text-white/80">
                Bizi arayın, ücretsiz keşif ve özel fiyat teklifi alalım.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <motion.a
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
                href="tel:+905356417189"
                className="rounded-sm bg-white px-7 py-3 text-sm font-black text-[#f4b400] hover:bg-yellow-50 shrink-0"
              >
                +90 535 641 71 89
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
                href="https://wa.me/905356417189"
                className="rounded-sm bg-[#25D366] px-7 py-3 text-sm font-black text-white shrink-0"
              >
                WhatsApp
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-[#1b1b1b] bg-[#060606] text-white/75">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 md:grid-cols-2 md:px-8">
          <div>
            <h3 className="text-3xl font-semibold tracking-tight text-[#f4b400]">Yakından Tanıyın</h3>
            <p className="mt-5 max-w-xl text-[17px] leading-9 text-white/55">
              Gold Küpeşte olarak 1995&apos;ten bu yana pleksi, pirinç, paslanmaz ve cam
              küpeşte sistemlerinde üretim, projelendirme ve montaj hizmeti sunuyoruz.
              Estetik ve güvenliği bir arada sunan çözümler için uzman ekibimizle yanınızdayız.
            </p>
            <Link href="/kupeste-modelleri" className="mt-4 inline-block text-xl font-semibold text-white transition-colors hover:text-[#f4b400]">
              Tümünü Oku →
            </Link>
            <div className="mt-4">
              <Link href="/site-haritasi" className="text-base font-semibold text-white/80 transition-colors hover:text-[#f4b400]">
                Site Haritası
              </Link>
            </div>
          </div>

          <div>
            <p className="text-4xl font-bold uppercase tracking-wide text-white">Müşteri Hizmetleri</p>
            <a href="tel:+902163648806" className="mt-2 block text-5xl font-black leading-tight text-white transition-colors hover:text-[#f4b400]">
              +90 (216) 364 88 06
            </a>
            <a href="tel:+905356417189" className="mt-6 block text-3xl text-white/65 transition-colors hover:text-white">
              Mobil: +90 (535) 641 71 89
            </a>
            <a href="mailto:goldkupeste@gmail.com" className="mt-2 inline-flex items-center gap-2 text-3xl text-white transition-colors hover:text-[#f4b400]">
              <span className="text-[#f4b400]">✉</span>
              goldkupeste@gmail.com
            </a>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { label: "Facebook", text: "f", href: "#" },
                { label: "Instagram", text: "i", href: "#" },
                { label: "YouTube", text: "y", href: "#" },
                { label: "LinkedIn", text: "in", href: "#" },
                { label: "WhatsApp", text: "w", href: "https://wa.me/905356417189" },
              ].map((social) => (
                <a
                  key={social.label}
                  aria-label={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-sm font-bold uppercase text-[#111] transition-all hover:bg-[#f4b400] hover:text-black"
                >
                  {social.text}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#171717]">
          <div className="mx-auto w-full max-w-6xl px-5 py-6 text-center md:px-8">
            <p className="text-xl text-white/45">© Gold Küpeşte | 1995 - {new Date().getFullYear()}. Sitedeki içerikler izinsiz kopyalanamaz.</p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-6 text-4xl font-semibold text-[#f4b400]">
              <a href="https://www.kupestepleksi.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#ffd24a]">www.kupestepleksi.com</a>
              <a href="https://www.pleksimerdivenkorkuluklar.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#ffd24a]">www.pleksimerdivenkorkuluklar.com</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <motion.a
        href="https://wa.me/905356417189"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.93 }}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_4px_24px_rgba(37,211,102,0.45)]"
      >
        <svg className="h-7 w-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </motion.a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </div>
  );
}
