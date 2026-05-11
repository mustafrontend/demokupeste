"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";
import { BLOG_POSTS } from "../lib/blog";

/* ─── Animated counter ─── */
function useCounter(target: number, duration = 1.6, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

/* ─── Stat card ─── */
function StatCard({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const count = useCounter(value, 1.5, inView);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-2xl border border-[#f4b400]/20 bg-white p-6 text-center shadow-[0_8px_32px_rgba(244,180,0,0.08)]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#f4b400]/5 to-transparent" />
      <div className="display relative text-4xl font-bold text-[#f4b400]">
        {count}{suffix}
      </div>
      <div className="relative mt-1 text-sm font-medium text-[#666]">{label}</div>
    </motion.div>
  );
}

/* ─── 3D tilt card ─── */
/* ─── Cinematic product card ─── */
const PRODUCTS = [
  {
    label: "PLEKSİ KÜPEŞTE",
    title: "Işık ve Modernlik",
    desc: "Işık geçirgen pleksi yapısıyla mekânınıza açıklık ve modern his katın. İç ve dış mekânda şık, güvenli çözüm.",
    tag: "En Çok Tercih Edilen",
    accent: "#f4b400",
    image: "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-1-367x367.jpg",
    stat: "500+ model",
  },
  {
    label: "PİRİNÇ KÜPEŞTE",
    title: "Zamansız Lüks",
    desc: "Pirinç yüzeyin altın sıcaklığı ile lüks mekânları taçlandırın. Oksidasyona karşı dayanıklı, ömür boyu şıklık.",
    tag: "Premium Seçim",
    accent: "#b8860b",
    image: "/photo/pirinc-korkuluk/20180315_134930_HDR-e1555923957551-768x1024.jpg",
    stat: "300+ model",
  },
  {
    label: "PASLANMAZ KORKULUK",
    title: "Sonsuz Dayanım",
    desc: "316 kalite paslanmaz çelik ile dış mekânda yıllarca mükemmel görünüm. Mat veya parlak yüzey seçeneği.",
    tag: "Dış Mekan Uzmanı",
    accent: "#f4b400",
    image: "/photo/pleksi-merdiven-korkulugu/pleksi-korkuluk-slider-1-367x367.jpg",
    stat: "200+ model",
  },
];

const HOME_AUTO_SHOWCASE = [
  {
    title: "Pleksi Zarafet",
    subtitle: "Işığı çoğaltan modern çizgi",
    image: "/photo/pleksi-kupeste-modelleri-ve-pleksi-kupeste-sistemleri/pleksi-kupeste-20-367x367.jpg",
    accent: "#f4b400",
  },
  {
    title: "Pirinç Asalet",
    subtitle: "Premium dokunuş, güçlü karakter",
    image: "/photo/pirinc-korkuluk/20180315_134930_HDR-e1555923957551-768x1024.jpg",
    accent: "#d99f00",
  },
  {
    title: "Şeffaf Ferahlık",
    subtitle: "Mekana nefes veren görünüm",
    image: "/photo/seffaf-korkuluk/pleksi-kupeste-16-1.jpg",
    accent: "#f4b400",
  },
  {
    title: "Merdiven Estetiği",
    subtitle: "Her adımda dengeli tasarım",
    image: "/photo/pleksi-merdiven-korkulugu/IMG-20170814-WA0023-367x367.jpg",
    accent: "#f4b400",
  },
];

function AutoShowcaseRail() {
  const loopItems = [...HOME_AUTO_SHOWCASE, ...HOME_AUTO_SHOWCASE];

  return (
    <div className="relative mt-10 overflow-hidden rounded-3xl border border-[#f4b400]/12 bg-white/80 p-3 shadow-[0_10px_36px_rgba(0,0,0,0.06)]">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#fafafa] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#fafafa] to-transparent" />

      <motion.div
        animate={{ x: ["-50%", "0%"] }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
        className="flex w-max gap-4"
      >
        {loopItems.map((item, index) => (
          <article
            key={`${item.title}-${index}`}
            className="group relative h-[180px] w-[290px] shrink-0 overflow-hidden rounded-2xl"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              quality={95}
              className="object-cover [filter:contrast(1.06)_saturate(1.08)_brightness(1.02)] transition-transform duration-700 group-hover:scale-105"
              sizes="290px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/52 via-black/18 to-black/0" />
            <div
              className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-white"
              style={{ backgroundColor: item.accent }}
            >
              HOME-1 STYLE
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <h4 className="text-base font-bold tracking-tight">{item.title}</h4>
              <p className="mt-1 text-xs text-white/85">{item.subtitle}</p>
            </div>
          </article>
        ))}
      </motion.div>
    </div>
  );
}

function CinematicProductCard({ product, index }: { product: typeof PRODUCTS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 280, damping: 28 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 280, damping: 28 });
  const scale = useSpring(1, { stiffness: 280, damping: 28 });

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current!.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.93 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay: index * 0.16, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d", perspective: 1200 }}
      onMouseMove={onMove}
      onMouseEnter={() => scale.set(1.04)}
      onMouseLeave={() => { x.set(0); y.set(0); scale.set(1); }}
      className="group cursor-pointer"
    >
      {/* Card */}
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-[0_8px_40px_rgba(0,0,0,0.09)] transition-shadow duration-500 group-hover:shadow-[0_24px_70px_rgba(244,180,0,0.14)]">
        {/* Top accent line */}
        <div className="absolute inset-x-0 top-0 z-10 h-[3px]" style={{ background: `linear-gradient(90deg, transparent 0%, ${product.accent} 40%, ${product.accent} 60%, transparent 100%)` }} />

        {/* Photo area — 3D depth layer */}
        <div className="relative h-64 overflow-hidden">
          <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
            <Image
              src={product.image}
              alt={product.label}
              fill
              quality={95}
              sizes="(max-width:768px) 100vw, 33vw"
              className="object-cover object-center [filter:contrast(1.08)_saturate(1.08)_brightness(1.02)]"
            />
          </div>
          {/* Photo overlay gradient — bottom fade into card */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/72 via-white/5 to-transparent" />

          {/* Tag pill — positioned on photo */}
          <div className="absolute left-4 top-4 z-10">
            <span className="rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.18em] uppercase text-white shadow-md"
              style={{ backgroundColor: product.accent }}>
              {product.tag}
            </span>
          </div>
        </div>

        {/* Text body */}
        <div className="px-6 pb-6 pt-3">
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: product.accent }}>
            {product.label}
          </p>
          <h4 className="mt-1 text-2xl font-extrabold tracking-tight text-[#111]">{product.title}</h4>
          <p className="mt-3 text-sm leading-relaxed text-[#666]">{product.desc}</p>

          {/* Bottom row */}
          <div className="mt-5 flex items-center justify-between border-t border-[#f0f0f0] pt-4">
            <span className="text-xs font-semibold text-[#bbb]">{product.stat}</span>
            <motion.span
              className="flex items-center gap-1.5 text-xs font-bold transition-all duration-300 group-hover:gap-2.5"
              style={{ color: product.accent }}
            >
              Detaylı İncele
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Process step ─── */
function ProcessStep({ number, title, text, delay }: { number: string; title: string; text: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex gap-4"
    >
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4b400] text-sm font-bold text-white shadow-[0_4px_16px_rgba(244,180,0,0.35)]">
          {number}
        </div>
        <div className="mt-2 w-px flex-1 bg-gradient-to-b from-[#f4b400]/40 to-transparent" />
      </div>
      <div className="pb-8">
        <h5 className="display font-semibold text-black">{title}</h5>
        <p className="mt-1 text-sm text-[#666]">{text}</p>
      </div>
    </motion.div>
  );
}

/* ─── Main page ─── */
export default function AnimatedPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  /* Hero parallax */
  const { scrollY } = useScroll();
  const heroImageY = useTransform(scrollY, [0, 600], [0, 120]);
  const heroTextY = useTransform(scrollY, [0, 600], [0, -60]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  const heroEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-[#161616]">
      <Navbar activePath="/" />

      <main>
        {/* ── Hero ── */}
        <section
          ref={heroRef}
          className="relative isolate w-full overflow-hidden"
          style={{ height: "calc(100vh - 120px)", minHeight: 560 }}
        >
          {/* Full-width background video with parallax */}
          <motion.div style={{ y: heroImageY }} className="absolute inset-0 will-change-transform">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover object-center [filter:contrast(1.08)_saturate(1.12)_brightness(0.96)]"
            >
              <source src="/videos/hero2.mp4" type="video/mp4" />
              <source src="/videos/hero.mp4" type="video/mp4" />
            </video>
          </motion.div>

          {/* Cinematic overlays to keep text crisp on moving background */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/62 via-black/35 to-black/14" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/46 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_32%,rgba(244,180,0,0.14),transparent_40%)]" />
          {/* Bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/25 to-transparent" />

          {/* Content overlay */}
          <motion.div
            style={{ y: heroTextY, opacity: heroOpacity }}
            className="relative flex h-full items-center"
          >
            <div className="mx-auto w-full   pr-7 pl-11 md:pr-10 md:pl-16 lg:pl-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: heroEase }}
                className="max-w-[700px]"
              >
                <motion.span
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: heroEase }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/28 px-4 py-1.5 text-[10px] font-bold tracking-[0.25em] text-white/92"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f4b400]" />
                  ÜCRETSİZ KEŞİF | 24 SAATTE TEKLİF
                </motion.span>

                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.14, ease: heroEase }}
                  className="mt-5 text-[2.55rem] font-extrabold leading-[1.03] tracking-[-0.02em] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.45)] md:text-[5.2rem]"
                >
                  Mekana değer katan
                  <span className="block text-[#f4b400]">premium küpeşte</span>
                  <span className="text-white">sistemleri</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.64, delay: 0.2, ease: heroEase }}
                  className="mt-5 max-w-[560px] text-[15px] font-normal leading-[1.75] text-white/88 md:text-[17px]"
                >
                  Pleksi, pirinç, paslanmaz ve cam korkuluk çözümlerinde keşif,
                  projelendirme, imalat ve montajı tek çizgide birleştiriyoruz. İstanbul
                  genelinde hızlı keşif ve net fiyatlandırma ile çalışıyoruz.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.62, delay: 0.26, ease: heroEase }}
                  className="mt-7 flex flex-wrap gap-3"
                >
                  <motion.a
                    whileHover={{ scale: 1.03, boxShadow: "0 14px 36px rgba(244,180,0,0.45)" }}
                    whileTap={{ scale: 0.97 }}
                    href="tel:+905356417189"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#f4b400] px-7 py-3.5 text-[13px] font-bold tracking-wide text-white shadow-[0_8px_28px_rgba(244,180,0,0.45)]"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    Hemen Fiyat Teklifi Al
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.2)" }}
                    whileTap={{ scale: 0.97 }}
                    href="/kupeste-modelleri/korkuluk-modelleri-ve-fiyatlari"
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-[13px] font-semibold tracking-wide text-white backdrop-blur-md transition-all"
                  >
                    Modeller ve Fiyatları Gör
                    <span className="text-[#ff9900]">↓</span>
                  </motion.a>
                </motion.div>

                {/* Inline stat badges */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.58, delay: 0.34, ease: heroEase }}
                  className="mt-7 flex flex-wrap gap-3"
                >
                  {[
                    { value: "1000+", label: "Model" },
                    { value: "31 Yıl", label: "Deneyim" },
                    { value: "24s", label: "Teklif Dönüşü" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-white/18 bg-black/30 px-4 py-3 backdrop-blur-md md:px-5">
                      <div className="text-[1.85rem] font-extrabold tracking-tight text-white md:text-2xl">{s.value}</div>
                      <div className="mt-0.5 text-[11px] font-medium tracking-wide text-white/60 uppercase">{s.label}</div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 md:flex"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-8 w-5 rounded-full border-2 border-white/40 flex items-start justify-center pt-1.5"
            >
              <div className="h-1.5 w-1 rounded-full bg-white/60" />
            </motion.div>
          </motion.div>
        </section>

        {/* Marquee strip */}
        <div className="overflow-hidden border-y border-[#f4b400]/12 bg-[#f4b400]/4 py-3">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="flex whitespace-nowrap"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="flex items-center gap-6 px-6 text-[13px] font-semibold tracking-wide text-[#f4b400]">
                <span>PLEKSİ KÜPEŞTE</span>
                <span className="text-[#f4b400]/40">✦</span>
                <span>PİRİNÇ KÜPEŞTE</span>
                <span className="text-[#f4b400]/40">✦</span>
                <span>PASLANMAZ KORKULUK</span>
                <span className="text-[#f4b400]/40">✦</span>
                <span>CAM KORKULUK</span>
                <span className="text-[#f4b400]/40">✦</span>
                <span>MERDİVEN SİSTEMLERİ</span>
                <span className="text-[#f4b400]/40">✦</span>
              </span>
            ))}
          </motion.div>
        </div>

        {/* ── Stats ── */}
        <section className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            <StatCard value={1000} suffix="+" label="Farklı Model" delay={0} />
            <StatCard value={31} suffix="" label="Yıl Deneyim" delay={0.12} />
            <StatCard value={24} suffix="s" label="Teklif Dönüşü" delay={0.24} />
          </div>
        </section>

        {/* ── Products — 3D Photo Cards ── */}
        <section id="urunler" className="relative overflow-hidden py-28">
          {/* Subtle warm background */}
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 120% 80% at 50% 0%, rgba(244,180,0,0.05) 0%, transparent 55%), #fafafa" }} />

          <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
            {/* Section header */}
            <div className="mb-20 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="inline-block text-[10px] font-bold tracking-[0.4em] text-[#f4b400] uppercase">
                  — Ürün Koleksiyonu —
                </span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[#111] md:text-5xl"
              >
                Dayanıklı, estetik ve
                <span className="bg-gradient-to-r from-[#f4b400] to-[#ffd24a] bg-clip-text text-transparent"> uzun ömürlü</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#888] md:text-base"
              >
                Her malzeme kendi estetiğinde mükemmel. Sizin için en uygun çözümü birlikte belirleyelim.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, delay: 0.28 }}
              >
                <AutoShowcaseRail />
              </motion.div>
            </div>

            {/* Cards grid */}
            <div className="grid gap-7 md:grid-cols-3">
              {PRODUCTS.map((product, i) => (
                <CinematicProductCard key={product.label} product={product} index={i} />
              ))}
            </div>

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-14 flex justify-center"
            >
              <motion.a
                whileHover={{ scale: 1.04, boxShadow: "0 16px 48px rgba(244,180,0,0.35)" }}
                whileTap={{ scale: 0.97 }}
                href="tel:+905356417189"
                className="inline-flex items-center gap-3 rounded-full bg-[#f4b400] px-9 py-4 text-sm font-bold tracking-wide text-white shadow-[0_8px_28px_rgba(244,180,0,0.3)] transition-shadow"
              >
                Tüm Modelleri İncele
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* ── Google Reviews ── */}
        <section className="mx-auto w-full max-w-6xl px-5 pb-6 pt-10 md:px-8">
          {/* Google Reviews header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-4">
              {/* Google G logo */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#e0e0e0] bg-white shadow-sm">
                <svg viewBox="0 0 48 48" className="h-7 w-7">
                  <path fill="#4285F4" d="M46.145 24.5c0-1.617-.146-3.168-.418-4.655H24v8.808h12.418c-.536 2.886-2.163 5.33-4.609 6.973v5.8h7.463c4.363-4.018 6.873-9.93 6.873-16.926z"/>
                  <path fill="#34A853" d="M24 48c6.24 0 11.472-2.068 15.297-5.6l-7.463-5.8c-2.068 1.384-4.71 2.204-7.834 2.204-6.023 0-11.123-4.068-12.94-9.533H3.37v5.99C7.178 42.525 15.013 48 24 48z"/>
                  <path fill="#FBBC04" d="M11.06 29.27A14.945 14.945 0 0 1 10.5 24c0-1.843.313-3.628.56-5.27V12.74H3.37A23.99 23.99 0 0 0 0 24c0 3.864.92 7.52 2.556 10.74l8.504-5.47z"/>
                  <path fill="#EA4335" d="M24 9.533c3.394 0 6.44 1.167 8.836 3.458l6.618-6.618C35.466 2.365 30.234 0 24 0 15.013 0 7.178 5.475 3.37 13.26l8.69 5.47C13.877 13.6 18.977 9.533 24 9.533z"/>
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-[#202124]">4.9</span>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(s => (
                      <svg key={s} className="h-5 w-5 text-[#fbbc04]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[#70757a]">Google&apos;da 124 yorum</p>
              </div>
            </div>

            {/* Social media buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                href="#" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#e0e0e0] bg-white px-4 py-2 text-xs font-semibold text-[#1877f2] shadow-sm hover:shadow-md transition-shadow"
              >
                <svg className="h-4 w-4" fill="#1877f2" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </motion.a>
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                href="#" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#e0e0e0] bg-white px-4 py-2 text-xs font-semibold text-[#e1306c] shadow-sm hover:shadow-md transition-shadow"
              >
                <svg className="h-4 w-4" fill="url(#igGrad)" viewBox="0 0 24 24">
                  <defs>
                    <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f09433"/>
                      <stop offset="25%" stopColor="#e6683c"/>
                      <stop offset="50%" stopColor="#dc2743"/>
                      <stop offset="75%" stopColor="#cc2366"/>
                      <stop offset="100%" stopColor="#bc1888"/>
                    </linearGradient>
                  </defs>
                  <path fill="url(#igGrad)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                Instagram
              </motion.a>
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                href="#" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#e0e0e0] bg-white px-4 py-2 text-xs font-semibold text-[#ff0000] shadow-sm hover:shadow-md transition-shadow"
              >
                <svg className="h-4 w-4" fill="#ff0000" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YouTube
              </motion.a>
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                href="#" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#e0e0e0] bg-white px-4 py-2 text-xs font-semibold text-[#25d366] shadow-sm hover:shadow-md transition-shadow"
              >
                <svg className="h-4 w-4" fill="#25d366" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </motion.a>
            </div>
          </motion.div>

          {/* Review cards — Google style */}
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { name: "Ahmet Y.", date: "2 hafta önce", stars: 5, avatar: "AY", color: "#4285F4", text: "Pleksi merdiven korkulukları gerçekten mükemmel çıktı. Ekip çok profesyoneldi, montaj günü her şey tertemiz teslim edildi. Kesinlikle tavsiye ediyorum!" },
              { name: "Fatma K.", date: "1 ay önce", stars: 5, avatar: "FK", color: "#34A853", text: "Pirinç küpeşte modelini seçtik, harika göründü. Aynı gün teklif aldık, fiyatlar çok uygundu. Üretim kalitesi beklentinin üzerinde." },
              { name: "Murat D.", date: "3 hafta önce", stars: 5, avatar: "MD", color: "#EA4335", text: "Cam korkuluk sistemi için başvurdum. Ölçü, üretim, montaj süreçlerinin hepsi kusursuzdu. Gold Küpeşte ile çalışmak büyük bir keyif." },
            ].map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-[#e8eaed] bg-white p-5 shadow-[0_1px_6px_rgba(32,33,36,0.1)] hover:shadow-[0_4px_16px_rgba(32,33,36,0.15)] transition-shadow"
              >
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                      style={{ backgroundColor: r.color }}
                    >
                      {r.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#202124]">{r.name}</p>
                      <p className="text-xs text-[#70757a]">{r.date}</p>
                    </div>
                  </div>
                  {/* Google G */}
                  <svg viewBox="0 0 48 48" className="h-5 w-5 shrink-0">
                    <path fill="#4285F4" d="M46.145 24.5c0-1.617-.146-3.168-.418-4.655H24v8.808h12.418c-.536 2.886-2.163 5.33-4.609 6.973v5.8h7.463c4.363-4.018 6.873-9.93 6.873-16.926z"/>
                    <path fill="#34A853" d="M24 48c6.24 0 11.472-2.068 15.297-5.6l-7.463-5.8c-2.068 1.384-4.71 2.204-7.834 2.204-6.023 0-11.123-4.068-12.94-9.533H3.37v5.99C7.178 42.525 15.013 48 24 48z"/>
                    <path fill="#FBBC04" d="M11.06 29.27A14.945 14.945 0 0 1 10.5 24c0-1.843.313-3.628.56-5.27V12.74H3.37A23.99 23.99 0 0 0 0 24c0 3.864.92 7.52 2.556 10.74l8.504-5.47z"/>
                    <path fill="#EA4335" d="M24 9.533c3.394 0 6.44 1.167 8.836 3.458l6.618-6.618C35.466 2.365 30.234 0 24 0 15.013 0 7.178 5.475 3.37 13.26l8.69 5.47C13.877 13.6 18.977 9.533 24 9.533z"/>
                  </svg>
                </div>

                {/* Stars */}
                <div className="mt-3 flex gap-0.5">
                  {Array.from({ length: r.stars }).map((_, s) => (
                    <svg key={s} className="h-4 w-4 text-[#fbbc04]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>

                {/* Review text */}
                <p className="mt-3 text-sm leading-relaxed text-[#3c4043]">{r.text}</p>

                {/* Helpful row */}
                <div className="mt-4 flex items-center gap-4 text-xs text-[#70757a]">
                  <span>Faydalı</span>
                  <button className="flex items-center gap-1 hover:text-[#202124] transition-colors">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905C11 6.67 9.5 8.5 8 9v11m0 0H4a2 2 0 01-2-2v-9a2 2 0 012-2h4" />
                    </svg>
                    Beğen
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View all reviews CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 flex justify-center"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#dadce0] bg-white px-6 py-2.5 text-sm font-medium text-[#1a73e8] hover:bg-[#f8f9fa] transition-colors shadow-sm"
            >
              <svg viewBox="0 0 48 48" className="h-4 w-4">
                <path fill="#4285F4" d="M46.145 24.5c0-1.617-.146-3.168-.418-4.655H24v8.808h12.418c-.536 2.886-2.163 5.33-4.609 6.973v5.8h7.463c4.363-4.018 6.873-9.93 6.873-16.926z"/>
                <path fill="#34A853" d="M24 48c6.24 0 11.472-2.068 15.297-5.6l-7.463-5.8c-2.068 1.384-4.71 2.204-7.834 2.204-6.023 0-11.123-4.068-12.94-9.533H3.37v5.99C7.178 42.525 15.013 48 24 48z"/>
                <path fill="#FBBC04" d="M11.06 29.27A14.945 14.945 0 0 1 10.5 24c0-1.843.313-3.628.56-5.27V12.74H3.37A23.99 23.99 0 0 0 0 24c0 3.864.92 7.52 2.556 10.74l8.504-5.47z"/>
                <path fill="#EA4335" d="M24 9.533c3.394 0 6.44 1.167 8.836 3.458l6.618-6.618C35.466 2.365 30.234 0 24 0 15.013 0 7.178 5.475 3.37 13.26l8.69 5.47C13.877 13.6 18.977 9.533 24 9.533z"/>
              </svg>
              Tüm Google Yorumlarını Gör
            </motion.a>
          </motion.div>
        </section>

        {/* ── Process ── */}
        <section className="bg-gradient-to-b from-[#fafafa] to-white py-20">
          <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
            <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:items-center">
              <div>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="text-xs font-semibold tracking-[0.3em] text-[#f4b400]"
                >
                  ÇALIŞMA SÜRECİ
                </motion.p>
                <motion.h2
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="display mt-3 text-3xl font-bold leading-snug text-black md:text-4xl"
                >
                  Sizi dinleyerek
                  <span className="text-[#f4b400]"> hayata geçiriyoruz</span>
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-4 text-[#666]"
                >
                  Aynı gün ön teklif, net ölçü ile kesin fiyat sunuyoruz.
                </motion.p>
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  href="tel:+905356417189"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f4b400] px-7 py-3.5 text-sm font-bold text-white shadow-[0_8px_28px_rgba(244,180,0,0.3)]"
                >
                  Şimdi Fiyat Sor
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.a>
              </div>

              <div>
                <ProcessStep number="1" title="Ücretsiz Keşif" text="Yerinize geliyoruz, ihtiyaçlarınızı yerinde tespit ediyoruz." delay={0} />
                <ProcessStep number="2" title="Model & Malzeme Seçimi" text="Geniş model kataloğumuzdan bütçenize uygun seçenek sunuyoruz." delay={0.12} />
                <ProcessStep number="3" title="Özel Ölçü Üretim" text="Her proje bize özel; standart değil, sizin için üretilir." delay={0.24} />
                <ProcessStep number="4" title="Temiz Montaj & Teslim" text="Ekibimiz alanı temiz bırakır, garantili teslim yaparız." delay={0.36} />
              </div>
            </div>
          </div>
        </section>

        {/* ── Bold CTA Banner ── */}
        <section className="relative overflow-hidden">
          <div
            className="relative py-24"
            style={{
              background: "linear-gradient(135deg, #f4b400 0%, #ffd24a 50%, #f4b400 100%)",
              backgroundSize: "200% 200%",
              animation: "gradientShift 5s ease infinite",
            }}
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full bg-white/10"
                  style={{
                    width: `${80 + i * 40}px`,
                    height: `${80 + i * 40}px`,
                    top: `${10 + i * 15}%`,
                    left: `${5 + i * 15}%`,
                    animation: `floatY ${4 + i * 0.8}s ease-in-out infinite ${i * 0.4}s`,
                  }}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto max-w-3xl px-5 text-center"
            >
              <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-white/70">
                BUGÜN BAŞLAYIN
              </p>
              <h2 className="display text-4xl font-bold leading-tight text-white md:text-5xl">
                Hayalinizdeki merdiveni
                <br />birlikte tasarlayalım
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-white/80">
                31 yıllık deneyim ve 1000+ model seçeneğiyle, mekanınıza en uygun
                 küpeşte çözümünü ücretsiz keşifle sunuyoruz.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <motion.a
                  whileHover={{ scale: 1.06, backgroundColor: "#fff", color: "#f4b400" }}
                  whileTap={{ scale: 0.97 }}
                  href="tel:+905356417189"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#f4b400] shadow-[0_12px_36px_rgba(0,0,0,0.15)] transition-colors"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  0535 641 71 89
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.15)" }}
                  whileTap={{ scale: 0.97 }}
                  href="#urunler"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-sm font-bold text-white transition-colors"
                >
                  Koleksiyonu Gör
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Neden Bizi Tercih Etmelisiniz ── */}
        <section className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-black text-[#151515] md:text-4xl">Neden Bizi Tercih Etmelisiniz?</h2>
            <p className="mt-3 text-[15px] leading-7 text-[#666]">
              31 yıllık tecrübe ve 1000+ başarılı proje ile İstanbul'da korkuluk sistemlerinde lider konumdayız
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {[
              { icon: "✨", title: "Modern ve Şık Tasarım", desc: "Her mekana uyum sağlayan estetik korkuluk modelleri ve profesyonel tasarım danışmanlığı" },
              { icon: "⚙️", title: "Dayanıklı ve Uzun Ömürlü Malzeme", desc: "Premium kaliteli pleksi, pirinç ve paslanmaz çelik ile 15-25 yıl garantili hizmet" },
              { icon: "🧹", title: "Kolay Temizlenebilir Yüzey", desc: "Düzenli bakım ile parlaklığını koruyan ve sadece su ile temizlenebilen çözümler" },
              { icon: "☀️", title: "Mekânı Ferah Gösteren Şeffaf Yapı", desc: "Işık geçirgenliği sayesinde dar alanlara bile açıklık ve modernlik hissi kazandırma" },
              { icon: "🏢", title: "İç ve Dış Mekan Kullanımı", desc: "Villa, apartman, ofis, AVM ve dış mekan projeleri için uygun çok yönlü çözümler" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-xl border border-[#f4b400]/20 bg-gradient-to-br from-white to-[#f4b400]/5 p-5"
              >
                <div className="text-2xl">{item.icon}</div>
                <h3 className="mt-3 font-bold text-[#151515]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#666]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Hakkımızda (Compact) ── */}
        <section className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-black text-[#151515]">Firmamız Hakkında</h2>
              <div className="mt-6 space-y-4 text-[15px] leading-8 text-[#4f4f4f]">
                <p>
                  <strong>Gold Küpeşte</strong>, merdiven korkuluk sistemleri konusunda <strong>1995 yılından beri</strong> faaliyet gösteren köklü bir firmadır. 
                    İstanbul'da pleksi korkuluk, pirinç korkuluk, şeffaf küpeşte modelleri ve dekoratif korkuluk çözümleri alanında uzmanlaşmış durumda olan biz,
                  kaliteli malzeme, sağlam işçilik ve müşteri memnuniyetini ön planda tutarak birçok projeye imza attık.
                </p>
                <p>
                  Müşterilerimize <strong>pleksi merdiven korkulukları, pirinç korkuluk sistemleri, şeffaf korkuluk çözümleri, küpeşte ve aksesuar sistemleri</strong> 
                  konularında profesyonel üretim ve montaj hizmeti sunuyoruz. Her projede estetik, güvenli ve dayanıklı çözümler üretmek temel prensiplerimizdir.
                </p>
                <p>
                  <strong>İstanbul'da pleksi merdiven korkuluk, pleksi korkuluk sistemleri, pleksi küpeşte modelleri üretim ve montaj hizmeti</strong> sunmakta olan 
                  firmamız, 31 yılda elde ettiği tecrübeyle her projeye özel çözümler tasarlayıp uygulamaktadır.
                </p>
              </div>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href="tel:+905356417189"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f4b400] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_28px_rgba(244,180,0,0.3)]"
              >
                Ücretsiz Keşif Talep Et
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {[
                { label: "Kuruluş Yılı", value: "1995" },
                { label: "Başarılı Proje", value: "1000+" },
                { label: "Korkuluk Modeli", value: "1000+" },
                { label: "Profesyonel Ekip", value: "50+" },
                { label: "Google Puanı", value: "4.9/5" },
                { label: "Müşteri Memnuniyeti", value: "100%" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-center gap-4 rounded-lg bg-gradient-to-r from-[#f4b400]/10 to-transparent p-4"
                >
                  <div className="h-12 w-12 rounded-full bg-[#f4b400] flex items-center justify-center text-white font-bold">
                    {stat.value.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm text-[#999]">{stat.label}</p>
                    <p className="font-bold text-[#151515]">{stat.value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── Pleksi Merdiven Korkuluk Detaylı Bölüm ── */}
        <section className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-[#f4b400]/20 bg-gradient-to-br from-white via-white to-[#f4b400]/5 p-8 md:p-12"
          >
            <div className="mb-2 inline-block rounded-full bg-[#f4b400]/10 px-4 py-1.5 text-xs font-bold text-[#f4b400]">
              EN ÇOK TERCİH EDİLEN MODEL
            </div>
            <h2 className="mt-4 text-3xl font-black text-[#151515] md:text-4xl">Pleksi Merdiven Korkuluk</h2>
            <p className="mt-3 text-[15px] leading-7 text-[#666]">
              Şeffaf yapısıyla mekânlara ferahlık kazandırırken sağlam yapısıyla güvenli kullanım sağlayan modern korkuluk çözümü
            </p>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-[#151515]">Pleksi Merdiven Korkuluğu Tercih Edilmesi Gereken Yerleri:</h3>
                  <ul className="mt-4 space-y-3 text-[14px] text-[#4f4f4f]">
                    {[
                      "Dubleks evler ve modern konut projeleri",
                      "Villa merdivenleri ve iç mekân tasarımı",
                      "Ofis ve işyeri merdivenleri",
                      "Alışveriş merkezleri (AVM) ve galeri alanları",
                      "Otel, restoran ve kafe merdivenleri",
                      "Şirket binalaları ve yönetim merkezleri",
                      "Showroom ve ticari vitrinler",
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-1 shrink-0 h-1.5 w-1.5 rounded-full bg-[#f4b400]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-[#151515]">Pleksi Korkuluk Sistemlerinin Avantajları:</h3>
                  <div className="mt-3 space-y-2 text-[14px] text-[#4f4f4f]">
                    {[
                      "Şeffaf ve modern görünüm",
                      "Dayanıklı yapı ve 15-25 yıl ömür",
                      "Hafif malzeme, kolay kurulum",
                      "Kolay bakım ve temizlik",
                      "UV korumalı, solmayan renk",
                      "İç ve dış mekân uygulamalarında güvenle kullanılabilir",
                      "Acil durumlarda kırıntısız kırılma özelliği",
                    ].map((item, i) => (
                      <div key={i} className="flex gap-3">
                        <span className="text-[#f4b400]">✓</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-xl bg-white p-6 shadow-[0_8px_32px_rgba(244,180,0,0.1)]">
                  <h3 className="font-bold text-[#151515] mb-4">Neler Yapıyoruz?</h3>
                  <div className="space-y-4 text-[14px] text-[#4f4f4f]">
                    <p>
                      <strong>Pleksi cam korkuluk sistemleri</strong>, cam görünümüne sahip ancak daha hafif ve dayanıklı bir korkuluk çözümüdür. 
                      Modern mimari projelerde estetik görünümü sayesinde sıklıkla tercih edilmektedir.
                    </p>
                    <p>
                      Firmamız <strong>İstanbul'da</strong> projeye özel ölçülerde üretim yaparak estetik ve kaliteli çözümler sunmaktadır. 
                      Her projede kaliteli malzeme kullanarak güvenli ve sağlam korkuluk sistemleri üretmek temel prensiplerimiz arasındadır.
                    </p>
                    <p>
                      <strong>1995 yılından bu yana</strong> sektörde edindiğimiz tecrübe sayesinde pleksi küpeşte modelleri, merdiven korkuluk sistemleri 
                      ve dekoratif korkuluk uygulamaları konusunda müşterilerimize en uygun çözümleri sunmaktayız.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#f4b400]/30 bg-[#f4b400]/5 p-6">
                  <p className="text-sm font-semibold text-[#f4b400] mb-2">💡 PROFESYONEL TÖNERİ</p>
                  <p className="text-[14px] leading-6 text-[#4f4f4f]">
                    Korkuluk seçiminde mekan dinamiği, insan yoğunluğu ve estetik beklenti göz önüne alınmalıdır. 
                    Doğru tercih ile ömür boyu memnuniyet sağlanır.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-4 md:px-8">
          <article className="rounded-2xl border border-black/10 bg-white p-6 md:p-8">
              <h2 className="text-2xl font-black text-[#151515] md:text-3xl">Küpeşte ve Korkuluk Sistemleri Hakkında Kapsamlı Bilgiler</h2>
            
              <div className="mt-8 space-y-6 text-[15px] leading-8 text-[#4f4f4f]">
                <div>
                  <h3 className="font-bold text-[#151515] mb-3">Müşterilerimize Sunduğumuz Hizmetler</h3>
                  <p>
                    <strong>Gold Küpeşte</strong> bünyesinde hizmet veren firmamız, merdiven korkuluk sistemleri konusunda uzun yıllardır faaliyet göstermektedir. 
                    Müşterilerimize pleksi merdiven korkulukları, pirinç korkuluk sistemleri, şeffaf korkuluk çözümleri, küpeşte ve aksesuar sistemleri 
                    konularında kaliteli üretim ve montaj hizmeti sunuyoruz. Müşteri memnuniyetini ön planda tutarak her projede estetik, güvenli ve dayanıklı çözümler üretmekteyiz.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-[#151515] mb-3">1995'ten Beri Korkuluk Sistemleri Alanında Öncü</h3>
                  <p>
                    Gold Küpeşte, merdiven korkuluk sistemleri alanında uzun yıllara dayanan tecrübesi ile hizmet veren köklü bir firmadır. 
                    1995 yılından bu yana pleksi merdiven korkuluk, pleksi küpeşte sistemleri ve dekoratif korkuluk çözümleri alanında faaliyet göstermekteyiz. 
                    Kurulduğumuz günden bu yana kaliteli malzeme, sağlam işçilik ve müşteri memnuniyetini ön planda tutarak birçok projeye imza attık.
                  </p>
                  <p className="mt-4">
                    Firmamız özellikle pleksi merdiven korkuluk sistemleri, pleksi küpeşte modelleri ve modern korkuluk çözümleri konusunda uzmanlaşmıştır. 
                    Şeffaf pleksi malzemenin estetik görünümü sayesinde merdivenlere modern ve dekoratif bir görünüm kazandıran korkuluk sistemleri üretmekteyiz. 
                    Pleksi korkuluk sistemleri hem dayanıklı hem de uzun ömürlü olması nedeniyle günümüzde villa, apartman, iş yeri ve modern konut projelerinde sıkça tercih edilmektedir.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-[#151515] mb-3">Profesyonel Üretim, İmalat ve Montaj Hizmeti</h3>
                  <p>
                    Gold Küpeşte olarak müşterilerimizin ihtiyaçlarına uygun çözümler sunmak amacıyla pleksi korkuluk sistemlerinin imalatı, montajı ve uygulamasını 
                    profesyonel ekiplerimiz ile gerçekleştirmekteyiz. Her projede kaliteli malzeme kullanarak güvenli ve sağlam korkuluk sistemleri üretmek temel prensiplerimiz arasındadır.
                  </p>
                  <p className="mt-4">
                    Sektörde edindiğimiz tecrübe sayesinde pleksi küpeşte modelleri, merdiven korkuluk sistemleri ve dekoratif korkuluk uygulamaları konusunda müşterilerimize 
                    en uygun çözümleri sunmaktayız. <strong>İstanbul</strong>'da pleksi merdiven korkuluk, pleksi korkuluk sistemleri, pleksi küpeşte modelleri üretim ve montaj 
                    hizmeti vermekteyiz. Modern çağımızdaki sektörel yeniliklerin takipçisi olmakla beraber, her tür küpeşte ve merdiven korkulukları sistemleri, imalat, montaj, 
                    projelendirme ve uygulamacısıyız.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-[#151515] mb-3">Hizmet Anlayışımız: Kalite ile Müşteri Memnuniyeti</h3>
                  <p>
                    Hizmet anlayışımız kalitemizle müşteriyi memnun etmektir. Her tür projelerinizde bizi aramanızı öneriyoruz. Hizmetimizden ve kalitemizden 
                    memnun olacağınızdan emin olabilirsiniz. Gold Küpeşte olarak hedefimiz, modern tasarımlar ve kaliteli işçilik ile müşterilerimize güvenli 
                    ve estetik korkuluk sistemleri sunmaktır.
                  </p>
                </div>

                <div className="mt-8 rounded-xl bg-gradient-to-r from-[#f4b400]/10 to-transparent border border-[#f4b400]/30 p-6">
                  <p className="text-sm font-semibold text-[#f4b400] mb-2">✓ UZMAN DANIŞMANLIK</p>
                  <p className="text-[14px] leading-6 text-[#4f4f4f]">
                    Ücretsiz keşif, detaylı teklif ve teknik danışmanlık hizmetlerimizle projelerinize en uygun küpeşte ve korkuluk çözümünü 
                    birlikte tasarlarız. 31 yıllık deneyim ve 1000+ başarılı uygulama ile garantili hizmet sunarız.
                  </p>
                </div>

                <div className="mt-10 border-t border-black/10 pt-8">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <h3 className="text-xl font-extrabold text-[#151515]">Öne Çıkan Blog Yazıları</h3>
                    <Link href="/blog" className="text-sm font-bold text-[#d99f00] hover:text-[#f4b400]">
                      Tüm Yazılar →
                    </Link>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    {BLOG_POSTS.slice(0, 4).map((post) => (
                      <article key={post.slug} className="rounded-xl border border-black/10 bg-[#fcfcfc] p-4">
                        <div className="mb-2 text-xs text-[#8a8a8a]">{post.publishedAt} • {post.readingTime}</div>
                        <h4 className="text-[17px] font-bold leading-7 text-[#1f1f1f]">{post.title}</h4>
                        <p className="mt-2 text-[14px] leading-6 text-[#5a5a5a]">{post.excerpt}</p>
                        <Link href={`/blog/${post.slug}`} className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#d99f00] hover:text-[#f4b400]">
                          Yazıyı Oku
                          <span>→</span>
                        </Link>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
          </article>
        </section>
      </main>

      {/* ── Footer ── */}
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

      {/* ── Floating CTA ── */}
      <motion.a
        href="tel:+905356417189"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-[#f4b400] px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_36px_rgba(244,180,0,0.45)]"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#f4b400] opacity-30" style={{ animation: "pulseRing 2s ease-out infinite" }} />
        <svg className="relative h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
        </svg>
        <span className="relative">Tek Dokunuşla Ara</span>
      </motion.a>
    </div>
  );
}
