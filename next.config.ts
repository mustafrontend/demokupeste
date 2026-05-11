import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.goldkupeste.com",
      },
    ],
  },
  headers: async () => {
    return [
      {
        source: "/sitemap.xml",
        headers: [
          {
            key: "Content-Type",
            value: "application/xml",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600",
          },
        ],
      },
      {
        source: "/robots.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600",
          },
        ],
      },
    ];
  },
  redirects: async () => {
    return [
      // Eski URL'leri yeni URL'lere yönlendir (gerekirse)
      {
        source: "/kupeste",
        destination: "/kupeste-modelleri",
        permanent: true,
      },
      // Eski sitemap'leri ana sitemap'e yönlendir
      // → Google Search Console'da "başarısız" olarak işaretlenir ve kaldırılır
      {
        source: "/page-sitemap.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/sitemap_index.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
