import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { DetailFooter, DetailNavbar } from "../components/DetailChrome";

export const metadata: Metadata = {
  title: "Klasik Pirinç Küpeşte",
  description:
    "Klasik pirinç küpeşte modeli: premium görünüm, el işçiligi detayları ve projeye özel üretim ile lüks korkuluk çözümü.",
  alternates: {
    canonical: "/kupeste-modelleri/klasik-pirinc-kupeste",
  },
};

const GALLERY = [
  "/photo/pirinc-korkuluk/20180315_134805_HDR-e1555924046778-768x1024.jpg",
  "/photo/pirinc-korkuluk/20180315_134930_HDR-e1555923957551-768x1024.jpg",
  "/photo/pirinc-korkuluk/20180315_135658_HDR-e1555924001253-768x1024.jpg",
  "/photo/pirinc-korkuluk/2c191b877a1dbd77ee9046776d71da71.jpg",
  "/photo/pirinc-korkuluk/84f84fab0a979a55908afe1397bbaf38.jpg",
  "/photo/pirinc-korkuluk/9b208113024718655b4e1fa8aed6ef6c.jpg",
];

export default function KlasikPirincKupestePage() {
  return (
    <>
      <DetailNavbar />
      <main className="min-h-screen bg-[#f8f8f8] text-[#1b1b1b]">
      <section className="relative overflow-hidden bg-[#111111]">
        <Image
          src={GALLERY[0]}
          alt="Klasik pirinç küpeşte modeli"
          fill
          className="object-cover opacity-25"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/92 via-[#111111]/70 to-[#111111]/25" />
        <div className="relative mx-auto max-w-[1200px] px-4 py-16 md:px-6 md:py-24">
          <Link href="/kupeste-modelleri" className="text-sm text-white/80 hover:text-white">
            ← Küpeşte Modellerine Dön
          </Link>
          <h1 className="mt-4 text-3xl font-black text-white md:text-5xl">Klasik Pirinç Küpeşte</h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/80">
            Klasik pirinç küpeşte modeli, sıcak metal tonları ve işçilik kalitesiyle mekana prestijli bir görünüm kazandırır.
            Özellikle lobi, villa, restoran ve davet alanlarında dekoratif etkiyi belirgin biçimde yükseltir.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-6 px-4 py-10 md:grid-cols-3 md:px-6">
        <article className="rounded-xl bg-white p-5 ring-1 ring-black/5 md:col-span-2">
          <h2 className="text-2xl font-bold">Model Detayları</h2>
          <p className="mt-4 text-[15px] leading-7 text-[#565656]">
            Pirinç yüzeyin parlak ve etkileyici karakteri, mekanın algılanan kalitesini doğrudan artırır.
            Klasik ve modern tasarım dilleriyle birlikte kullanılabildiği için farklı iç mimari projelere uyum sağlar.
          </p>
          <p className="mt-3 text-[15px] leading-7 text-[#565656]">
            Doğru profil seçimi ve düzenli yüzey bakımı ile uzun yıllar estetik görünüm korunur. Proje bazlı ölçülendirme
            sayesinde merdiven hattı, balkon ve galeri boşluklarında güvenli ve dengeli bir uygulama elde edilir.
          </p>

          <h3 className="mt-6 text-lg font-bold">Teknik Özellikler</h3>
          <ul className="mt-3 grid gap-2 text-sm text-[#555] sm:grid-cols-2">
            <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">Altın tonlu pirinç kaplama</li>
            <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">El işçiligi detay seçenekleri</li>
            <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">Korozyon dayanım desteği</li>
            <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">Proje bazlı ölçü üretimi</li>
          </ul>

          <h3 className="mt-8 text-lg font-bold">Proje Fotoğrafları</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((src, i) => (
              <article key={`${src}-${i}`} className="overflow-hidden rounded-lg bg-[#f6f6f6] ring-1 ring-black/5">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={src}
                    alt={`Klasik pirinç küpeşte görsel ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              </article>
            ))}
          </div>

          <h3 className="mt-10 text-xl font-bold">Klasik Pirinç Küpeşte Kapsamlı Bilgiler</h3>
          <p className="mt-4 text-[15px] leading-8 text-[#4f4f4f]">
            Klasik pirinç küpeşte modelleri, lüks ve zamansız bir iç mimari etkisi oluşturmak isteyen projelerde güçlü bir tercih olarak
            öne çıkar. Pirinç yüzeyin sıcak tonu, merdiven hattına değer katan bir odak noktası oluştururken, doğru üretim detayı sayesinde
            güvenlik standartları da korunur. Bu nedenle model tercihinde yalnızca estetik değil, profil kesiti ve montaj tekniği gibi
            teknik kriterler de dikkate alınmalıdır.
          </p>
          <p className="mt-3 text-[15px] leading-8 text-[#4f4f4f]">
            Arama görünürlüğü açısından pirinç küpeşte fiyatları, pirinç merdiven korkuluğu, lüks küpeşte modelleri ve özel üretim pirinç korkuluk gibi
            arama niyetleri yüksek dönüşüm potansiyeli taşır. Sayfa içinde uygulama süreci, bakım önerileri ve proje görselleriyle desteklenen
            uzun içerik yapısı, kullanıcının güvenini artırır ve teklif alma aksiyonuna geçişi hızlandırır.
          </p>

          <h3 className="mt-10 text-xl font-bold">Sık Sorulan Sorular</h3>
          <div className="mt-4 space-y-3">
            <article className="rounded-lg border border-black/10 bg-[#fcfcfc] p-4">
              <h4 className="text-sm font-bold text-[#1f1f1f]">Pirinç küpeşte bakımında nelere dikkat edilmeli?</h4>
              <p className="mt-2 text-sm leading-7 text-[#555]">Yüzeye uygun temizleyici kullanmak ve düzenli bakım yapmak, parlak görünümün uzun süre korunmasını sağlar.</p>
            </article>
          </div>
        </article>

        <aside className="rounded-xl bg-white p-5 ring-1 ring-black/5">
          <h3 className="text-lg font-bold">Hızlı İşlem</h3>
          <p className="mt-2 text-sm leading-6 text-[#666]">
            Pirinç model için güncel fiyat, teslim süresi ve uygulama bilgilerini aynı gün içinde öğrenebilirsiniz.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <a href="tel:+905356417189" className="rounded-lg bg-[#f4b400] px-4 py-2.5 text-center text-sm font-bold text-white">
              Fiyat Al
            </a>
            <a href="https://wa.me/905356417189" className="rounded-lg border border-[#25D366] px-4 py-2.5 text-center text-sm font-bold text-[#25D366]">
              WhatsApp Bilgi Al
            </a>
          </div>
        </aside>
      </section>
      </main>
      <DetailFooter />
    </>
  );
}
