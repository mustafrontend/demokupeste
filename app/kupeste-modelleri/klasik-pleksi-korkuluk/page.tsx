import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { DetailFooter, DetailNavbar } from "../components/DetailChrome";

export const metadata: Metadata = {
  title: "Klasik Pleksi Korkuluk",
  description:
    "Klasik pleksi korkuluk modeli: şeffaf panel, UV dayanım ve ölçüye özel üretim seçenekleriyle modern küpeşte çözümü.",
  alternates: {
    canonical: "/kupeste-modelleri/klasik-pleksi-korkuluk",
  },
};

const GALLERY = [
  "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-47.jpg",
  "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-49.jpg",
  "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-60.jpg",
  "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-61.jpg",
  "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-62.jpg",
  "/photo/pleksi-korkuluk-modelleri-ve-pleksi-merdiven-korkuluk-sistemleri/pleksi-topuzlar-63.jpg",
];

export default function KlasikPleksiKorkulukPage() {
  return (
    <>
      <DetailNavbar />
      <main className="min-h-screen bg-[#f8f8f8] text-[#1b1b1b]">
      <section className="relative overflow-hidden bg-[#111111]">
        <Image
          src={GALLERY[0]}
          alt="Klasik pleksi korkuluk modeli"
          fill
          className="object-cover opacity-25"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/65 to-[#111111]/20" />
        <div className="relative mx-auto max-w-[1200px] px-4 py-16 md:px-6 md:py-24">
          <Link href="/kupeste-modelleri" className="text-sm text-white/80 hover:text-white">
            ← Küpeşte Modellerine Dön
          </Link>
          <h1 className="mt-4 text-3xl font-black text-white md:text-5xl">Klasik Pleksi Korkuluk</h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/80">
            Klasik pleksi korkuluk modeli, modern iç mekanlarda şeffaflık ve güvenliği aynı çizgide birleştirir.
            Merdiven boşluklarında ferah bir etki oluşturur, mekanın mevcut ışığını kesmeden estetik bütünlük sağlar.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-6 px-4 py-10 md:grid-cols-3 md:px-6">
        <article className="rounded-xl bg-white p-5 ring-1 ring-black/5 md:col-span-2">
          <h2 className="text-2xl font-bold">Model Detayları</h2>
          <p className="mt-4 text-[15px] leading-7 text-[#565656]">
            Bu modelde kullanılan yüksek geçirgenlikli pleksi panel, düzenli bakım uygulandığında uzun yıllar parlaklığını
            korur. Özellikle villa, dubleks daire ve showroom projelerinde hem güvenlik hem görsel değer üretmek için tercih edilir.
          </p>
          <p className="mt-3 text-[15px] leading-7 text-[#565656]">
            Ölçüye özel imalat sayesinde küpeşte yüksekliği, profil kalınlığı ve bağlantı detayları proje ihtiyaçlarına göre
            uyarlanır. Keşif sonrası hazırlanan teknik öneri ile üretim ve montaj adımları hızla planlanır.
          </p>

          <h3 className="mt-6 text-lg font-bold">Teknik Özellikler</h3>
          <ul className="mt-3 grid gap-2 text-sm text-[#555] sm:grid-cols-2">
            <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">UV dayanımlı pleksi panel</li>
            <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">8 mm ve üzeri panel seçeneği</li>
            <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">Ölçüye özel modüler üretim</li>
            <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">Parlak veya mat yüzey opsiyonu</li>
          </ul>

          <h3 className="mt-8 text-lg font-bold">Proje Fotoğrafları</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((src, i) => (
              <article key={`${src}-${i}`} className="overflow-hidden rounded-lg bg-[#f6f6f6] ring-1 ring-black/5">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={src}
                    alt={`Klasik pleksi korkuluk görsel ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              </article>
            ))}
          </div>

          <h3 className="mt-10 text-xl font-bold">Detaylı Uygulama Bilgisi</h3>
          <p className="mt-4 text-[15px] leading-8 text-[#4f4f4f]">
            Klasik pleksi korkuluk çözümleri, modern mimari çizgiyi bozmadan güvenli merdiven hattı oluşturmak isteyen projeler için
            en dengeli seçeneklerden biridir. Bu modelde şeffaf panel yapısı sayesinde mekanın doğal ışık akışı korunur ve alan
            olduğundan daha ferah algılanır. Özellikle dubleks daire, villa ve showroom gibi görsel etki gerektiren alanlarda klasik
            pleksi korkuluk tasarımları dekoratif avantaj sağlar.
          </p>
          <p className="mt-3 text-[15px] leading-8 text-[#4f4f4f]">
            Klasik pleksi korkuluk seçilirken mekan dinamiği, insan yoğunluğu ve estetik beklenti göz önüne alınmalıdır. Panel kalınlığı,
            dikme aralığı, bağlantı tipi ve montaj yüzeyi proje özelliklerine göre belirlenerek uzun ömürlü bir sistem kurulur.
            Detaylı inceleme, doğru materyal seçimi ve profesyonel montaj sayesinde müşteri memnuniyeti ve teknik başarı birlikte elde edilir.
          </p>

          <h3 className="mt-10 text-xl font-bold">Sık Sorulan Sorular</h3>
          <div className="mt-4 space-y-3">
            <article className="rounded-lg border border-black/10 bg-[#fcfcfc] p-4">
              <h4 className="text-sm font-bold text-[#1f1f1f]">Klasik pleksi korkuluk sararma yapar mı?</h4>
              <p className="mt-2 text-sm leading-7 text-[#555]">Kaliteli malzeme ve doğru bakım ile sararma riski minimuma iner, ürün uzun yıllar estetik görünümünü korur.</p>
            </article>
          </div>
        </article>

        <aside className="space-y-4 rounded-xl bg-white p-5 ring-1 ring-black/5">
          <h3 className="text-lg font-bold">Hızlı İletişim</h3>
          <p className="text-sm leading-6 text-[#666]">
            Projenize uygun model, fiyat ve teslim süresi bilgisi için bizi doğrudan arayabilirsiniz.
          </p>

          <a
            href="tel:+902163648806"
            className="block overflow-hidden rounded-xl bg-gradient-to-b from-[#ff1f2f] to-[#b1001f] px-5 py-4 text-white shadow-[0_10px_30px_rgba(177,0,31,0.25)] transition-transform hover:-translate-y-0.5"
          >
            <p className="text-xs uppercase tracking-[0.12em] text-white/80">Müşteri Hizmetleri</p>
            <p className="mt-1 text-3xl font-black tracking-wide">0216 364 88 06</p>
          </a>

          <a
            href="tel:+905356417189"
            className="block overflow-hidden rounded-xl bg-gradient-to-b from-[#ff1f2f] to-[#b1001f] px-5 py-4 text-white shadow-[0_10px_30px_rgba(177,0,31,0.25)] transition-transform hover:-translate-y-0.5"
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
