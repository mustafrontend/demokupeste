import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import Navbar from "../components/Navbar";
import { BLOG_POSTS } from "../lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Gold Küpeşte blog içerikleri: pleksi küpeşte, merdiven korkuluk fiyatları, pirinç korkuluk bakımı ve modern korkuluk sistemleri hakkında uzman rehberler.",
  alternates: {
    canonical: "https://www.pleksimerdivenkorkuluklar.com/blog",
  },
  openGraph: {
    title: "Gold Küpeşte Blog | Küpeşte ve Korkuluk Rehberleri",
    description:
      "Pleksi, pirinç, cam ve şeffaf korkuluk sistemleri hakkında güncel ve detaylı blog yazıları.",
    url: "https://www.pleksimerdivenkorkuluklar.com/blog",
    type: "website",
    images: [
      {
        url: "https://www.pleksimerdivenkorkuluklar.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Gold Küpeşte Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gold Küpeşte Blog",
    description: "Küpeşte ve korkuluk sistemleri hakkında uzman içerikler",
    images: ["https://www.pleksimerdivenkorkuluklar.com/og-image.jpg"],
  },
};

const blogCollectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Gold Küpeşte Blog",
  url: "https://www.pleksimerdivenkorkuluklar.com/blog",
  hasPart: BLOG_POSTS.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: `https://www.pleksimerdivenkorkuluklar.com/blog/${post.slug}`,
    datePublished: post.publishedAt,
  })),
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#f7f7f7] text-[#151515]">
      <Navbar activePath="/blog" />

      <main>
        <section className="relative overflow-hidden bg-[#111111]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(244,180,0,0.18),transparent_45%)]" />
          <div className="relative mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#f4b400]">GOLD KÜPEŞTE BLOG</p>
            <h1 className="mt-3 text-4xl font-black leading-tight text-white md:text-5xl">Küpeşte ve Korkuluk Rehberleri</h1>
            <p className="mt-5 max-w-3xl text-[16px] leading-8 text-white/75">
              İstanbul pleksi küpeşte, korkuluk sistemleri, malzeme seçimi, fiyat analizi ve profesyonel montaj süreçleri hakkında
              uzman içeriklerle proje kararlarınızı kolaylaştırın.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <div className="grid gap-6 md:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
                <div className="relative h-56">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-2 flex items-center gap-3 text-xs text-[#777]">
                    <span>{post.publishedAt}</span>
                    <span>•</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h2 className="text-xl font-extrabold leading-8 text-[#151515]">{post.title}</h2>
                  <p className="mt-3 text-[15px] leading-7 text-[#555]">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#d99f00] transition-colors hover:text-[#f4b400]"
                  >
                    Yazıyı Oku
                    <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Script
        id="blog-collection-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogCollectionSchema) }}
      />
    </div>
  );
}
