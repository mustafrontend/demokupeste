import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { BLOG_POSTS } from "../lib/blog";

export const metadata: Metadata = {
  title: "Site Haritası",
  description:
    "Gold Küpeşte site haritası: tüm önemli sayfalar, blog yazıları ve ürün rehberleri tek sayfada.",
  alternates: {
    canonical: "https://www.pleksimerdivenkorkuluklar.com/site-haritasi",
  },
};

const IMPORTANT_PAGES = [
  {
    href: "/",
    title: "Ana Sayfa",
    text: "Gold Küpeşte hizmetlerinin genel tanıtımı, öne çıkan modeller ve iletişim alanı.",
  },
  {
    href: "/kupeste-modelleri",
    title: "Küpeşte Modelleri",
    text: "Pleksi, pirinç, cam ve şeffaf korkuluk sistemlerinin tüm model ve kategori listesi.",
  },
  {
    href: "/blog",
    title: "Blog",
    text: "Korkuluk seçimi, fiyatlandırma, bakım ve montaj süreçleri hakkında uzman içerikler.",
  },
  {
    href: "/yararli-bilgiler",
    title: "Yararlı Bilgiler",
    text: "Küpeşte ve korkuluk seçimi, bakım, montaj ve teknik karşılaştırma rehberleri.",
  },
  {
    href: "/iletisim-bilgileri",
    title: "İletişim Bilgileri",
    text: "Adres, telefon, e-posta ve harita üzerinden hızlı ulaşım bilgileri.",
  },
];

export default function SiteMapPage() {
  return (
    <div className="min-h-screen bg-[#f7f7f7] text-[#151515]">
      <Navbar activePath="/site-haritasi" />

      <main className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14">
        <h1 className="text-3xl font-black text-[#111] md:text-4xl">Site Haritası</h1>
        <p className="mt-4 max-w-3xl text-[16px] leading-8 text-[#5a5a5a]">
          Bu sayfada sitedeki önemli bölümlere ve tüm blog yazılarına kolayca ulaşabilirsiniz.
          Her bağlantının kısa açıklaması yer aldığı için aradığınız içeriği hızlıca bulabilirsiniz.
        </p>

        <section className="mt-10 rounded-2xl border border-black/10 bg-white p-6 md:p-8">
          <h2 className="text-2xl font-extrabold text-[#111]">Temel Sayfalar</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {IMPORTANT_PAGES.map((page) => (
              <article key={page.href} className="rounded-xl border border-black/10 bg-[#fcfcfc] p-4">
                <Link href={page.href} className="text-lg font-bold text-[#d99f00] hover:text-[#f4b400]">
                  {page.title}
                </Link>
                <p className="mt-2 text-[15px] leading-7 text-[#555]">{page.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-black/10 bg-white p-6 md:p-8">
          <h2 className="text-2xl font-extrabold text-[#111]">Blog Yazıları</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="rounded-xl border border-black/10 bg-[#fcfcfc] p-4">
                <Link href={`/blog/${post.slug}`} className="text-lg font-bold text-[#d99f00] hover:text-[#f4b400]">
                  {post.title}
                </Link>
                <p className="mt-2 text-[15px] leading-7 text-[#555]">{post.excerpt}</p>
                <div className="mt-2 text-xs text-[#8a8a8a]">{post.publishedAt} • {post.readingTime}</div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
