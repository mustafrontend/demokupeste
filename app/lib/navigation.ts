export type Lang = "tr" | "en";

export interface SubMenuItem {
  label: string;
  href: string;
}

export interface MenuItem {
  label: string;
  href: string;
  subItems?: SubMenuItem[];
}

export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
  dropdown?: MenuItem[];
}

export interface NavContent {
  topBarText: string;
  addressText: string;
  searchPlaceholder: string;
  callButtonText: string;
  servicePhone: string;
  mobilePhone: string;
  email: string;
  serviceLabel: string;
  mobileLabel: string;
  emailLabel: string;
  blog: string;
  contact: string;
  home: string;
  menuAriaLabel: string;
  langSwitch: string;
  links: NavLink[];
}

const navigation: Record<Lang, NavContent> = {
  tr: {
    topBarText: "Gold Küpeşte # Firmamız 1995'ten beri pleksi küpeşte uygulamaları yapmaktadır.",
    addressText: "Yukarı Dudullu, Nato Yolu Cad. No: 106 Ümraniye / İSTANBUL",
    searchPlaceholder: "Ürün ara...",
    callButtonText: "HEMEN ARAYIN",
    servicePhone: "+90 (216) 364 88 06",
    mobilePhone: "+90 (535) 641 71 89",
    email: "goldkupeste@gmail.com",
    serviceLabel: "Müşteri Hizmetleri",
    mobileLabel: "Mobil Hat",
    emailLabel: "Eposta Desteği",
    blog: "Blog",
    contact: "İletişim Bilgileri",
    home: "Ana Sayfa",
    menuAriaLabel: "Menüyü aç/kapat",
    langSwitch: "EN",
    links: [
      { label: "KÜPEŞTE MODELLERİ", href: "/kupeste-modelleri", dropdown: [
          {
            label: "Pleksi Küpeşte",
            href: "/kupeste-modelleri/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri",
            subItems: [
              { label: "Pleksi Küpeşte Modelleri ve Pleksi Küpeşte Sistemleri", href: "/kupeste-modelleri/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri#modeller" },
              { label: "Pleksi Küpeşte Dikme ve Küpeşte Ayak Modelleri", href: "/kupeste-modelleri/pleksi-kupeste-dikme-ayak-modelleri" },
              { label: "Pleksi Küpeşte Sistemleri ve Pleksi Küpeşte Malzeme Satışı", href: "/kupeste-modelleri/pleksi-kupeste-sistemleri-ve-pleksi-kupeste-malzeme-satisi" },
            ],
          },
          {
            label: "Pleksi Merdiven Korkuluk Sistemleri ve Pleksi Küpeşte Malzemeleri Satışı",
            href: "/kupeste-modelleri/klasik-pleksi-korkuluk",
            subItems: [
              { label: "Pleksi Merdiven Korkuluğu", href: "/kupeste-modelleri/pleksi-merdiven-korkulugu" },
            ],
          },
          {
            label: "Pleksi Korkuluk",
            href: "/kupeste-modelleri/pleksi-korkuluk-modelleri",
            subItems: [
              { label: "Pleksi Merdiven Korkuluk Modelleri ve Modern Korkuluk Sistemleri", href: "/kupeste-modelleri/pleksi-merdiven-korkuluk" },
              { label: "Pleksi Korkuluk Modelleri", href: "/kupeste-modelleri/pleksi-korkuluk-modelleri" },
              { label: "Şeffaf Pleksi Merdiven Korkuluk Modelleri ve Sistemleri - İmalat ve Satış", href: "/kupeste-modelleri/seffaf-pleksi-merdiven-korkuluk-modelleri-ve-sistemleri-imalat-ve-montaj" },
            ],
          },
          {
            label: "Pleksi Korkuluk Dikme Ayak Modelleri ve Pleksi Küpeşte Sistemleri İmalat ve Satış",
            href: "/kupeste-modelleri/pleksi-korkuluk-dikme-ayak-modelleri-ve-pleksi-kupeste-sistemleri-imalat-ve-satis",
          },
          {
            label: "Pleksi Korkuluk Modelleri ve Pleksi Merdiven Korkuluk Sistemleri",
            href: "/kupeste-modelleri/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri",
          },
          {
            label: "Pirinç Küpeşte",
            href: "/kupeste-modelleri/pirinc-kupeste",
            subItems: [
              { label: "Pirinç Küpeşte Modelleri ve Sistemleri", href: "/kupeste-modelleri/pirinc-kupeste" },
              { label: "Pirinç Merdiven Korkuluğu", href: "/kupeste-modelleri/pirinc-merdiven-korkulugu" },
              { label: "Pirinç Pleksi Küpeşte", href: "/kupeste-modelleri/pirinc-pleksi-kupeste" },
              { label: "Pirinç Merdiven Korkuluk", href: "/kupeste-modelleri/pirinc-merdiven-korkuluk" },
              { label: "Pirinç Korkuluk", href: "/kupeste-modelleri/pirinc-korkuluk" },
            ],
          },
          {
            label: "Küpeşte Modelleri",
            href: "/kupeste-modelleri",
            subItems: [
              { label: "Pleksi Cam Korkuluk", href: "/kupeste-modelleri/pleksi-cam-korkuluk" },
              { label: "Şeffaf Korkuluk", href: "/kupeste-modelleri/seffaf-korkuluk" },
              { label: "Şeffaf Merdiven Korkuluk", href: "/kupeste-modelleri/seffaf-merdiven-korkuluk" },
              { label: "Kristal Korkuluk", href: "/kupeste-modelleri/kristal-korkuluk" },
              { label: "Kare Pleksi Korkuluk", href: "/kupeste-modelleri/kare-pleksi-korkuluk" },
              { label: "Kare Pleksi Küpeşte", href: "/kupeste-modelleri/kare-pleksi-kupeste" },
              { label: "Saydam Korkuluk", href: "/kupeste-modelleri/saydam-korkuluk" },
              { label: "Saydam Merdiven Korkuluk", href: "/kupeste-modelleri/saydam-merdiven-korkuluk" },
              { label: "Buzlu Korkuluk", href: "/kupeste-modelleri/buzlu-korkuluk" },
              { label: "Işıltılı Korkuluk", href: "/kupeste-modelleri/isiltili-korkuluk" },
              { label: "Sade Pleksi Korkuluk", href: "/kupeste-modelleri/sade-pleksi-korkuluk" },
              { label: "Topuz Ayak Korkuluk", href: "/kupeste-modelleri/topuz-ayak-korkuluk" },
              { label: "Cam Korkuluk", href: "/kupeste-modelleri/cam-korkuluk" },
            ],
          },
          {
            label: "Malzeme ve Satış",
            href: "/kupeste-modelleri/pleksi-korkuluk-malzeme-satisi",
            subItems: [
              { label: "Pleksi Korkuluk Malzeme Satışı", href: "/kupeste-modelleri/pleksi-korkuluk-malzeme-satisi" },
              { label: "Pirinç Korkuluk Malzeme Satışı", href: "/kupeste-modelleri/pirinc-korkuluk-malzeme-satisi" },
            ],
          },
          {
            label: "İmalat ve Montaj",
            href: "/kupeste-modelleri/korkuluk-imlat-ve-montaj",
            subItems: [
              { label: "Korkuluk İmalat ve Montaj", href: "/kupeste-modelleri/korkuluk-imlat-ve-montaj" },
            ],
          },
          {
            label: "Fiyatlar",
            href: "/kupeste-modelleri/korkuluk-fiyatlari",
            subItems: [
              { label: "Korkuluk Fiyatları", href: "/kupeste-modelleri/korkuluk-fiyatlari" },
              { label: "Korkuluk Modelleri ve Fiyatları", href: "/kupeste-modelleri/korkuluk-modelleri-ve-fiyatlari" },
            ],
          },
        ],
      },
      { label: "YARARLI BİLGİLER", href: "/yararli-bilgiler" },
      { label: "BLOG", href: "/blog" },
      { label: "İLETİŞİM BİLGİLERİ", href: "/iletisim-bilgileri" },
    ],
  },
  en: {
    topBarText: "Gold Küpeste # Since 1995 we have been delivering premium plexiglass handrail applications.",
    addressText: "Yukari Dudullu, Nato Road Ave. No: 106 Umraniye / ISTANBUL",
    searchPlaceholder: "Search products...",
    callButtonText: "CALL NOW",
    servicePhone: "+90 (216) 364 88 06",
    mobilePhone: "+90 (535) 641 71 89",
    email: "goldkupeste@gmail.com",
    serviceLabel: "Customer Service",
    mobileLabel: "Mobile Line",
    emailLabel: "Email Support",
    blog: "Blog",
    contact: "Contact Info",
    home: "Home",
    menuAriaLabel: "Toggle menu",
    langSwitch: "TR",
    links: [
      { label: "HANDRAIL MODELS", href: "/kupeste-modelleri", dropdown: [
          {
            label: "Plexiglass Handrail",
            href: "/kupeste-modelleri/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri",
            subItems: [
              { label: "Plexiglass Handrail Models & Plexiglass Handrail Systems", href: "/kupeste-modelleri/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri#modeller" },
              { label: "Plexiglass Post & Handrail Bracket Models", href: "/kupeste-modelleri/pleksi-kupeste-dikme-ayak-modelleri" },
              { label: "Plexiglass Handrail Systems & Material Sales", href: "/kupeste-modelleri/pleksi-kupeste-sistemleri-ve-pleksi-kupeste-malzeme-satisi" },
            ],
          },
          {
            label: "Plexiglass Staircase Railing Systems & Plexiglass Handrail Materials",
            href: "/kupeste-modelleri/klasik-pleksi-korkuluk",
            subItems: [
              { label: "Plexiglass Staircase Railing", href: "/kupeste-modelleri/pleksi-merdiven-korkulugu" },
            ],
          },
          {
            label: "Plexiglass Railing",
            href: "/kupeste-modelleri/pleksi-korkuluk-modelleri",
            subItems: [
              { label: "Plexiglass Staircase Railing Models & Modern Railing Systems", href: "/kupeste-modelleri/pleksi-merdiven-korkuluk" },
              { label: "Plexiglass Railing Models", href: "/kupeste-modelleri/pleksi-korkuluk-modelleri" },
              { label: "Transparent Plexiglass Staircase Railing Models & Systems - Manufacturing & Sales", href: "/kupeste-modelleri/seffaf-pleksi-merdiven-korkuluk-modelleri-ve-sistemleri-imalat-ve-montaj" },
            ],
          },
          {
            label: "Plexiglass Railing Post Foot Models & Plexiglass Handrail Systems Manufacturing & Sales",
            href: "/kupeste-modelleri/pleksi-korkuluk-dikme-ayak-modelleri-ve-pleksi-kupeste-sistemleri-imalat-ve-satis",
          },
          {
            label: "Plexiglass Railing Models & Plexiglass Staircase Railing Systems",
            href: "/kupeste-modelleri/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri",
          },
          {
            label: "Brass Handrail",
            href: "/kupeste-modelleri/pirinc-kupeste",
            subItems: [
              { label: "Brass Handrail Models & Systems", href: "/kupeste-modelleri/pirinc-kupeste" },
              { label: "Brass Staircase Railing", href: "/kupeste-modelleri/pirinc-merdiven-korkulugu" },
              { label: "Brass Plexiglass Handrail", href: "/kupeste-modelleri/pirinc-pleksi-kupeste" },
              { label: "Brass Staircase Railing", href: "/kupeste-modelleri/pirinc-merdiven-korkuluk" },
              { label: "Brass Railing", href: "/kupeste-modelleri/pirinc-korkuluk" },
            ],
          },
          {
            label: "Handrail Models",
            href: "/kupeste-modelleri",
            subItems: [
              { label: "Plexiglass Glass Railing", href: "/kupeste-modelleri/pleksi-cam-korkuluk" },
              { label: "Transparent Railing", href: "/kupeste-modelleri/seffaf-korkuluk" },
              { label: "Transparent Staircase Railing", href: "/kupeste-modelleri/seffaf-merdiven-korkuluk" },
            ],
          },
        ],
      },
      { label: "USEFUL INFO", href: "/yararli-bilgiler" },
      { label: "BLOG", href: "/blog" },
      { label: "CONTACT INFO", href: "/iletisim-bilgileri" },
    ],
  },
};

export default navigation;
