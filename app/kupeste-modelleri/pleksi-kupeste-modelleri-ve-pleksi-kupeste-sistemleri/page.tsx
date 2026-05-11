import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DetailFooter, DetailNavbar } from "../components/DetailChrome";

export const metadata: Metadata = {
  title: "Pleksi Küpeşte Modelleri ve Pleksi Küpeşte Sistemleri",
  description:
    "Pleksi küpeşte modelleri ve sistemleri: modern tasarım, ölçüye özel üretim, keşif ve profesyonel montaj hizmeti.",
  alternates: {
    canonical: "/kupeste-modelleri/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri",
  },
};

const GALLERY = [
  "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-1-367x367.jpg",
  "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-13-367x367.jpg",
  "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-15-367x367.jpg",
  "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-17-367x367.jpg",
  "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-18-367x367.jpg",
  "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-20-367x367.jpg",
];

export default function PleksiKupesteModelleriPage() {
  return (
    <>
      <DetailNavbar activePath="/kupeste-modelleri/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri" />
      <main className="min-h-screen bg-[#f8f8f8] text-[#1b1b1b]">
        <section className="relative overflow-hidden bg-[#111111]">
          <Image
            src={GALLERY[0]}
            alt="Pleksi küpeşte modelleri"
            fill
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/60 to-[#111111]/20" />
          <div className="relative mx-auto max-w-[1200px] px-4 py-16 md:px-6 md:py-24">
            <Link href="/kupeste-modelleri" className="text-sm text-white/80 hover:text-white">
              ← Küpeşte Modellerine Dön
            </Link>
            <h1 className="mt-4 text-3xl font-black text-white md:text-5xl">
              Pleksi Küpeşte Modelleri ve Pleksi Küpeşte Sistemleri
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/85">
              Pleksi küpeşte sistemleri, merdiven ve galeri boşluklarında hem güvenlik hem modern görünüm sağlar.
              Ölçüye özel üretim ve doğru profil seçimiyle konut, ofis ve ticari projelerde estetik bir sonuç elde edilir.
            </p>
          </div>
        </section>

        <section id="modeller" className="mx-auto max-w-[1200px] px-4 py-10 md:px-6">
          <div className="rounded-xl bg-white p-6 ring-1 ring-black/5">
            <h2 className="text-2xl font-bold">Pleksi Küpeşte Modelleri</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#555]">
              Uygulama alanına göre şeffaf, yarı şeffaf veya renkli panel seçenekleriyle model belirlenir.
              Merdiven eğimi, küpeşte yüksekliği ve bağlantı noktaları projeye göre optimize edilerek uzun ömürlü bir sistem kurulur.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GALLERY.map((src, i) => (
                <article key={`${src}-${i}`} className="overflow-hidden rounded-lg bg-[#f6f6f6] ring-1 ring-black/5">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={src}
                      alt={`Pleksi küpeşte model ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <p className="px-3 py-2 text-sm font-medium text-[#444]">Pleksi Küpeşte {i + 1}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1200px] gap-6 px-4 pb-12 md:grid-cols-3 md:px-6">
          <article id="dikme" className="rounded-xl bg-white p-5 ring-1 ring-black/5 md:col-span-2">
            <h3 className="text-xl font-bold">Pleksi Küpeşte Dikme ve Ayak Modelleri</h3>
            <p className="mt-3 text-[15px] leading-7 text-[#565656]">
              Dikme ve ayak parçaları sistemin taşıyıcı omurgasını oluşturur. Paslanmaz veya pirinç detaylarla
              birlikte kullanılan pleksi paneller, proje tipine göre farklı kesitlerde uygulanabilir.
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-[#555] sm:grid-cols-2">
              <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">8 mm ve üzeri panel seçenekleri</li>
              <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">Ölçüye özel dikme aralığı planı</li>
              <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">Parlak, mat veya renkli yüzey alternatifi</li>
              <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">İç ve dış mekan uyumlu çözümler</li>
            </ul>

            <h3 className="mt-10 text-xl font-bold">Pleksi Küpeşte İçin Kapsamlı Bilgiler</h3>
            <p className="mt-4 text-[15px] leading-8 text-[#4f4f4f]">
              Pleksi küpeşte modelleri arayan kullanıcıların en çok merak ettiği başlıklar; model farkları, fiyatı etkileyen unsurlar,
              montaj süresi ve bakım detaylarıdır. Bu nedenle içerikte yalnızca teknik terimler değil, gerçek uygulamaya dönük açıklamalar
              paylaşmak gerekir. Doğru içerik yapısı sayesinde ziyaretçi, teklif aşamasına geçmeden önce hangi modelin kendi mekanına uygun
              olduğunu daha net anlar ve karar süreci hızlanır.
            </p>
            <p className="mt-3 text-[15px] leading-8 text-[#4f4f4f]">
              Arama görünürlüğü açısından pleksi küpeşte, pleksi merdiven korkuluğu, şeffaf korkuluk ve modern küpeşte sistemleri gibi
              anahtar kelimelerin doğal bir akışta kullanılması önemlidir. Ancak anahtar kelime yoğunluğu tek başına yeterli değildir;
              özgün görsel içerik, teknik açıklama, kullanıcı sorularına cevap veren başlıklar ve net çağrı aksiyonları birlikte sunulmalıdır.
              Bu yaklaşım, organik görünürlükle birlikte dönüşüm kalitesini de artırır.
            </p>
            <p className="mt-3 text-[15px] leading-8 text-[#4f4f4f]">
              Uygulama tarafında ise sistemin ömrünü belirleyen ana faktörler; doğru profil kalınlığı, bağlantı noktalarının mühendislik
              prensiplerine uygun yerleşimi ve montaj hassasiyetidir. Özellikle yüksek sirkülasyonlu alanlarda düşük kalite malzeme seçimi,
              kısa vadede maliyet avantajı sağlıyor gibi görünse de uzun vadede bakım ve yenileme maliyeti doğurur. Bu yüzden proje başında
              kalite standardını netleştirmek kritik bir adımdır.
            </p>

            <h3 className="mt-10 text-xl font-bold">Sık Sorulan Sorular</h3>
            <div className="mt-4 space-y-3">
              <article className="rounded-lg border border-black/10 bg-[#fcfcfc] p-4">
                <h4 className="text-sm font-bold text-[#1f1f1f]">Pleksi küpeşte fiyatları hangi kriterlere göre değişir?</h4>
                <p className="mt-2 text-sm leading-7 text-[#555]">Metraj, panel kalınlığı, profil seçimi, montaj zorluğu ve özel tasarım detayları fiyatı belirleyen ana unsurlardır.</p>
              </article>
              <article className="rounded-lg border border-black/10 bg-[#fcfcfc] p-4">
                <h4 className="text-sm font-bold text-[#1f1f1f]">Pleksi küpeşte dış mekanda kullanılabilir mi?</h4>
                <p className="mt-2 text-sm leading-7 text-[#555]">Uygun malzeme seçimi ve doğru montaj ile hem iç hem dış mekanda uzun ömürlü kullanım sağlanabilir.</p>
              </article>
            </div>
          </article>

          <aside id="malzeme" className="rounded-xl bg-white p-5 ring-1 ring-black/5">
            <h3 className="text-lg font-bold">Pleksi Küpeşte Sistemleri ve Malzeme Satışı</h3>
            <p className="mt-2 text-sm leading-6 text-[#666]">
              Türkiye geneline malzeme tedariği ve uygulama desteği sağlıyoruz. Projeniz için ürün listesi,
              keşif planı ve güncel fiyat bilgisini aynı gün paylaşabiliriz.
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
