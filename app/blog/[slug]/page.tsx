import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import { BLOG_POSTS, getBlogPost } from "../../lib/blog";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Yazı Bulunamadı",
      robots: "noindex, nofollow",
    };
  }

  const canonical = `https://www.pleksimerdivenkorkuluklar.com/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords.join(", "),
    alternates: {
      canonical,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: canonical,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      images: [
        {
          url: `https://www.pleksimerdivenkorkuluklar.com${post.coverImage}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [`https://www.pleksimerdivenkorkuluklar.com${post.coverImage}`],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: [`https://www.pleksimerdivenkorkuluklar.com${post.coverImage}`],
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Gold Küpeşte",
      logo: {
        "@type": "ImageObject",
        url: "https://www.pleksimerdivenkorkuluklar.com/photo/logo.png",
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.pleksimerdivenkorkuluklar.com/blog/${post.slug}`,
    },
    keywords: post.keywords.join(", "),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: "https://www.pleksimerdivenkorkuluklar.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://www.pleksimerdivenkorkuluklar.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://www.pleksimerdivenkorkuluklar.com/blog/${post.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-[#151515]">
      <Navbar activePath="/blog" />

      <main className="mx-auto w-full max-w-4xl px-5 py-10 md:px-8 md:py-14">
        <nav className="mb-6 text-sm text-[#777]">
          <Link href="/" className="hover:text-[#d99f00]">Ana Sayfa</Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:text-[#d99f00]">Blog</Link>
        </nav>

        <article className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
          <div className="relative h-72 md:h-96">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>

          <div className="p-6 md:p-10">
            <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-[#777]">
              <span>{post.publishedAt}</span>
              <span>•</span>
              <span>{post.readingTime}</span>
              <span>•</span>
              <span>{post.author}</span>
            </div>

            <h1 className="text-3xl font-black leading-tight text-[#111] md:text-4xl">{post.title}</h1>
            <p className="mt-4 text-[16px] leading-8 text-[#555]">{post.description}</p>

            <div className="mt-8 space-y-5 text-[16px] leading-8 text-[#444]">
              {post.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-[#f4b400]/25 bg-[#f4b400]/8 p-5">
              <p className="text-sm font-semibold text-[#c78f00]">İhtiyacınıza Uygun Çözüm</p>
              <p className="mt-2 text-[15px] leading-7 text-[#555]">
                Projenize uygun pleksi küpeşte, pirinç korkuluk veya şeffaf korkuluk çözümü için keşif ve teklif talep edebilirsiniz.
              </p>
              <a href="tel:+905356417189" className="mt-4 inline-flex rounded-full bg-[#f4b400] px-5 py-2.5 text-sm font-bold text-white">
                Hemen Ara: +90 535 641 71 89
              </a>
            </div>
          </div>
        </article>
      </main>

      <Script
        id="blog-article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Script
        id="blog-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </div>
  );
}
