import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { DetailFooter, DetailNavbar } from "../components/DetailChrome";

export const metadata: Metadata = {
  title: "Renkli Pleksi Küpeşte",
  description:
    "Renkli pleksi küpeşte modelleri: projeye özel renk seçenekleri, modern görünüm ve ölçüye göre üretim avantajı.",
  alternates: {
    canonical: "/kupeste-modelleri/renkli-pleksi-kupeste",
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

export default function RenkliPleksiKupestePage() {
  return (
    <>
      <DetailNavbar />
      <main className="min-h-screen bg-[#f8f8f8] text-[#1b1b1b]">
      <section className="relative overflow-hidden bg-[#111111]">
        <Image
          src={GALLERY[0]}
            alt="Renkli pleksi küpeşte"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/65 to-[#111111]/20" />
        <div className="relative mx-auto max-w-[1200px] px-4 py-16 md:px-6 md:py-24">
          <Link href="/kupeste-modelleri" className="text-sm text-white/80 hover:text-white">
            ← Küpeşte Modellerine Dön
          </Link>
          <h1 className="mt-4 text-3xl font-black text-white md:text-5xl">Renkli Pleksi Küpeşte</h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/80">
            Renkli pleksi küpeşte, iç mimari konseptle uyumlu tonlarda üretilerek projeye güçlü bir karakter kazandırır.
            Konut, ofis ve ticari alanlarda markaya veya dekorasyon temasına göre özel renk uygulanabilir.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-6 px-4 py-10 md:grid-cols-3 md:px-6">
        <article className="rounded-xl bg-white p-5 ring-1 ring-black/5 md:col-span-2">
          <h2 className="text-2xl font-bold">Model Detayları</h2>
          <p className="mt-4 text-[15px] leading-7 text-[#565656]">
            Renkli pleksi yüzeyler, farklı ışık koşullarında mekanın atmosferini destekleyerek dekoratif etkiyi artırır.
            Mat, yarı mat veya parlak yüzey seçenekleriyle istenen stil düzeyi yakalanabilir.
          </p>
          <p className="mt-3 text-[15px] leading-7 text-[#565656]">
            Üretim öncesi renk kartelası üzerinden seçim yapılarak örnek çalışma planlanır. Bu sayede uygulama sonrasında
            sürpriz yaşamadan net bir tasarım çıktısı elde edilir.
          </p>

          <h3 className="mt-6 text-lg font-bold">Teknik Özellikler</h3>
          <ul className="mt-3 grid gap-2 text-sm text-[#555] sm:grid-cols-2">
            <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">20+ renk alternatifi</li>
            <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">Mat ve parlak yüzey seçeneği</li>
            <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">Proje bazlı özel kesim</li>
            <li className="rounded-lg bg-[#f6f6f6] px-3 py-2">Düşük bakım maliyeti</li>
          </ul>

          <h3 className="mt-8 text-lg font-bold">Proje Fotoğrafları</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((src, i) => (
              <article key={`${src}-${i}`} className="overflow-hidden rounded-lg bg-[#f6f6f6] ring-1 ring-black/5">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={src}
                      alt={`Renkli pleksi küpeşte görsel ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              </article>
            ))}
          </div>

          <h3 className="mt-10 text-xl font-bold">Renkli Pleksi Küpeşte İçin Kapsamlı Bilgiler</h3>
          <p className="mt-4 text-[15px] leading-8 text-[#4f4f4f]">
            Renkli pleksi küpeşte sistemleri, yaşam alanlarında yalnızca güvenlik değil aynı zamanda güçlü bir tasarım dili oluşturmak
            isteyen kullanıcılar tarafından tercih edilir. Özellikle iç mimari konsepti belirgin projelerde, doğru renk seçimi mekana
            karakter kazandırır ve görsel bütünlüğü üst seviyeye taşır. Bu yüzden model seçiminde panel tonu, profil rengi ve uygulama
            zemini birlikte ele alınmalıdır.
          </p>
          <p className="mt-3 text-[15px] leading-8 text-[#4f4f4f]">
            Renkli pleksi küpeşte, dekoratif merdiven korkuluğu, özel üretim küpeşte ve modern iç
            mekan korkuluk çözümleri gibi anahtar kelimeleri kullanıcı niyetine uygun cümlelerle işlemek önemlidir. Uzun form içerik,
            özellikle kullanıcıların fiyat, üretim süresi ve bakım gibi sorularını cevapladığında daha yüksek etkileşim üretir ve sayfada
            kalma süresini artırır.
          </p>

          <h3 className="mt-10 text-xl font-bold">Sık Sorulan Sorular</h3>
          <div className="mt-4 space-y-3">
            <article className="rounded-lg border border-black/10 bg-[#fcfcfc] p-4">
                <h4 className="text-sm font-bold text-[#1f1f1f]">Renkli pleksi küpeşte sonradan renk değişimine uygun mudur?</h4>
              <p className="mt-2 text-sm leading-7 text-[#555]">Model tipine göre revizyon seçenekleri değişir, en doğru yöntem uygulama öncesi renk planını netleştirmektir.</p>
            </article>
          </div>
        </article>

        <aside className="rounded-xl bg-white p-5 ring-1 ring-black/5">
          <h3 className="text-lg font-bold">Hızlı İşlem</h3>
          <p className="mt-2 text-sm leading-6 text-[#666]">
            Renk önerisi, örnek görsel ve net fiyat için iletişime geçin. Projenize uygun yönlendirmeyi birlikte yapalım.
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
