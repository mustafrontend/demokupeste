import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pleksimerdivenkorkuluklar.com"),
  title: {
    default: "Gold Küpeşte - Pleksi & Pirinç Korkuluk Çözümleri | İstanbul",
    template: "%s | Gold Küpeşte",
  },
  description:
    "1995'ten beri İstanbul'da pleksi korkuluk, pirinç korkuluk, merdiven korkuluğu, cam korkuluk sistemi ve küpeşte tasarımı. Profesyonel montaj, hızlı keşif ve teklif.",
  keywords: "pleksi korkuluk, pirinç korkuluk, merdiven korkuluğu, korkuluk, küpeşte, İstanbul, cam korkuluk, şeffaf korkuluk, korkuluk modelleri, korkuluk fiyatları",
  robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  openGraph: {
    title: "Gold Küpeşte - Profesyonel Korkuluk Çözümleri",
    description:
      "Pleksi, pirinç ve cam korkuluk sistemleri. Modern tasarım, güvenli uygulama, profesyonel montaj.",
    url: "https://www.pleksimerdivenkorkuluklar.com",
    type: "website",
    locale: "tr_TR",
    siteName: "Gold Küpeşte",
    images: [
      {
        url: "https://www.pleksimerdivenkorkuluklar.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Gold Küpeşte Korkuluk Sistemleri",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gold Küpeşte - Korkuluk Çözümleri",
    description: "Pleksi, pirinç ve cam korkuluk sistemleri İstanbul'da",
    creator: "@goldkupeste",
    images: ["https://www.pleksimerdivenkorkuluklar.com/og-image.jpg"],
  },
  alternates: {
    canonical: "https://www.pleksimerdivenkorkuluklar.com",
    languages: {
      "tr-TR": "https://www.pleksimerdivenkorkuluklar.com",
      "en-US": "https://www.pleksimerdivenkorkuluklar.com/en",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/photo/logo.png", type: "image/png" },
    ],
    shortcut: ["/favicon.png"],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png" }],
  },
  other: {
    "mobile-web-app-capable": "yes",
    "mobile-web-app-status-bar-style": "black",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black",
    "msapplication-TileColor": "#f4b400",
    "geo.region": "TR-34",
    "geo.placename": "Ümraniye, İstanbul",
    "geo.position": "41.0167;29.1244",
    ICBM: "41.0167, 29.1244",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.pleksimerdivenkorkuluklar.com/#organization",
  "name": "Gold Küpeşte",
  "image": "https://www.pleksimerdivenkorkuluklar.com/photo/logo.png",
  "logo": "https://www.pleksimerdivenkorkuluklar.com/photo/logo.png",
  "description": "1995'ten beri pleksi, pirinç ve cam küpeşte, korkuluk sistemleri, tasarım, ölçülendirme ve montaj hizmeti.",
  "url": "https://www.pleksimerdivenkorkuluklar.com",
  "telephone": "+90-216-364-88-06",
  "email": "goldkupeste@gmail.com",
  "priceRange": "$$",
  "currenciesAccepted": "TRY",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Yukarı Dudullu, Nato Yolu Cad. No: 106",
    "addressLocality": "Ümraniye",
    "addressRegion": "İstanbul",
    "postalCode": "34755",
    "addressCountry": "TR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 41.0167,
    "longitude": 29.1244
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "İstanbul"
    },
    {
      "@type": "City",
      "name": "Ankara"
    },
    {
      "@type": "City",
      "name": "İzmir"
    },
    {
      "@type": "Country",
      "name": "TR"
    }
  ],
  "foundingDate": "1995",
  "foundingLocation": "İstanbul, Türkiye",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Service",
    "telephone": "+90-216-364-88-06",
    "email": "goldkupeste@gmail.com"
  },
  "sameAs": [
    "https://www.instagram.com/goldkupeste",
    "https://www.facebook.com/goldkupeste"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${manrope.variable} ${sora.variable} h-full antialiased`}>
      <head>
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
