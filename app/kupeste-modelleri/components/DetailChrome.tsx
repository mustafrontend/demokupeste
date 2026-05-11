import Link from "next/link";

import Navbar from "../../components/Navbar";

export function DetailNavbar({ activePath = "/kupeste-modelleri" }: { activePath?: string }) {
  return <Navbar activePath={activePath} />;
}

export function DetailFooter() {
  return (
    <footer className="border-t border-[#1b1b1b] bg-[#060606] text-white/75">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 md:grid-cols-2 md:px-8">
        <div>
          <h3 className="text-3xl font-semibold tracking-tight text-[#f4b400]">Yakından Tanıyın</h3>
          <p className="mt-5 max-w-xl text-[17px] leading-9 text-white/55">
            Gold Küpeşte olarak 1995&apos;ten bu yana pleksi, pirinç, paslanmaz ve cam
            küpeşte sistemlerinde üretim, projelendirme ve montaj hizmeti sunuyoruz.
            Estetik ve güvenliği bir arada sunan çözümler için uzman ekibimizle yanınızdayız.
          </p>
          <Link href="/kupeste-modelleri" className="mt-4 inline-block text-xl font-semibold text-white transition-colors hover:text-[#f4b400]">
            Tümünü Oku →
          </Link>
          <div className="mt-4">
            <Link href="/site-haritasi" className="text-base font-semibold text-white/80 transition-colors hover:text-[#f4b400]">
              Site Haritası
            </Link>
          </div>
        </div>

        <div>
          <p className="text-4xl font-bold uppercase tracking-wide text-white">Müşteri Hizmetleri</p>
          <a href="tel:+902163648806" className="mt-2 block text-5xl font-black leading-tight text-white transition-colors hover:text-[#f4b400]">
            +90 (216) 364 88 06
          </a>
          <a href="tel:+905356417189" className="mt-6 block text-3xl text-white/65 transition-colors hover:text-white">
            Mobil: +90 (535) 641 71 89
          </a>
          <a href="mailto:goldkupeste@gmail.com" className="mt-2 inline-flex items-center gap-2 text-3xl text-white transition-colors hover:text-[#f4b400]">
            <span className="text-[#f4b400]">✉</span>
            goldkupeste@gmail.com
          </a>

          <div className="mt-8 flex flex-wrap gap-3">
            {[
              { label: "Facebook", text: "f", href: "#" },
              { label: "Instagram", text: "i", href: "#" },
              { label: "YouTube", text: "y", href: "#" },
              { label: "LinkedIn", text: "in", href: "#" },
              { label: "WhatsApp", text: "w", href: "https://wa.me/905356417189" },
            ].map((social) => (
              <a
                key={social.label}
                aria-label={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-sm font-bold uppercase text-[#111] transition-all hover:bg-[#f4b400] hover:text-black"
              >
                {social.text}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#171717]">
        <div className="mx-auto w-full max-w-6xl px-5 py-6 text-center md:px-8">
          <p className="text-xl text-white/45">© Gold Küpeşte | 1995 - {new Date().getFullYear()}. Sitedeki içerikler izinsiz kopyalanamaz.</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-6 text-4xl font-semibold text-[#f4b400]">
            <a href="https://www.kupestepleksi.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#ffd24a]">www.kupestepleksi.com</a>
            <a href="https://www.pleksimerdivenkorkuluklar.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#ffd24a]">www.pleksimerdivenkorkuluklar.com</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
