"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import navigation, { type Lang, type MenuItem } from "../lib/navigation";

/* ─── Language stored in sessionStorage so it persists across pages ─── */
function useLang(): [Lang, () => void] {
  const [lang, setLang] = useState<Lang>("tr");

  useEffect(() => {
    const saved = sessionStorage.getItem("lang") as Lang | null;
    if (saved === "tr" || saved === "en") setLang(saved);
  }, []);

  const toggle = () => {
    setLang((prev) => {
      const next: Lang = prev === "tr" ? "en" : "tr";
      sessionStorage.setItem("lang", next);
      return next;
    });
  };

  return [lang, toggle];
}

/* ─── Dropdown item with optional 2nd-level fly-out ─── */
function DropdownItem({
  item,
  onClose,
}: {
  item: MenuItem;
  onClose: () => void;
}) {
  const [subOpen, setSubOpen] = useState(false);
  const hasSubItems = item.subItems && item.subItems.length > 0;

  return (
    <li
      className="relative"
      onMouseEnter={() => hasSubItems && setSubOpen(true)}
      onMouseLeave={() => setSubOpen(false)}
    >
      <Link
        href={item.href}
        onClick={onClose}
        className="group relative flex items-center justify-between gap-3 border-b border-[#f4f4f4] px-5 py-3.5 text-sm font-medium text-[#333] transition-colors hover:bg-[#faf8f0]"
        style={{ color: subOpen ? "#d99f00" : "#333" }}
      >
        <span className="absolute left-0 top-0 h-full w-1 scale-y-0 bg-[#f4b400] transition-transform duration-200 group-hover:scale-y-100" />
        <span>{item.label}</span>
        {hasSubItems && (
          <svg
            className="h-3.5 w-3.5 shrink-0 text-[#999] transition-transform duration-200 group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        )}
      </Link>

      {/* 2nd-level fly-out */}
      <AnimatePresence>
        {hasSubItems && subOpen && (
          <motion.ul
            initial={{ opacity: 0, x: 8, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute left-full top-0 z-50 min-w-[300px] overflow-hidden rounded-r-xl border border-[#ececec] bg-white shadow-[0_16px_42px_rgba(0,0,0,0.14)]"
          >
            {item.subItems!.map((sub) => (
              <li key={sub.label}>
                <Link
                  href={sub.href}
                  onClick={onClose}
                  className="block border-b border-[#f4f4f4] px-5 py-3.5 text-sm text-[#333] transition-colors hover:bg-[#faf8f0] hover:text-[#d99f00]"
                >
                  {sub.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

/* ─── Main Navbar ─── */
interface NavbarProps {
  /** highlight the link matching this path */
  activePath?: string;
}

export default function Navbar({ activePath = "/" }: NavbarProps) {
  const PRIMARY = "#f4b400";
  const PRIMARY_DARK = "#d99f00";

  const [lang, toggleLang] = useLang();
  const nav = navigation[lang];

  const [navScrolled, setNavScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopOpenIdx, setDesktopOpenIdx] = useState<number | null>(null);
  const [desktopHoverIdx, setDesktopHoverIdx] = useState<number | null>(null);
  const [mobileExpandedIdx, setMobileExpandedIdx] = useState<number | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close mobile menu on route change */
  const closeMobile = () => {
    setMenuOpen(false);
    setMobileExpandedIdx(null);
  };

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[100] h-[3px] origin-left"
        animate={{ background: `linear-gradient(90deg, ${PRIMARY}, ${PRIMARY_DARK}, ${PRIMARY})` }}
      />

      <motion.header
        animate={{
          backgroundColor: navScrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,1)",
          boxShadow: navScrolled
            ? "0 4px 24px rgba(0,0,0,0.08)"
            : "0 1px 0 rgba(244,180,0,0.24)",
        }}
        transition={{ duration: 0.3 }}
        className="sticky top-[3px] z-50 backdrop-blur-md"
      >
        {/* ── Top info bar ── */}
        <div className="hidden border-b border-black/5 bg-[#efefef] md:block">
          <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between gap-6 px-4 py-2 text-[12px] text-[#767676] md:px-6">
            <p className="truncate">{nav.topBarText}</p>
            <p className="shrink-0">{nav.addressText}</p>
          </div>
        </div>

        {/* ── Logo + contact row ── */}
        <div className="mx-auto flex w-full max-w-[1380px] items-center gap-3 px-4 py-3 md:px-6 lg:py-4">
          <Link href="/" className="relative block h-[64px] w-[220px] shrink-0 md:h-[82px] md:w-[300px]">
            <Image
              src="/photo/logo.png"
              alt="Gold Küpeşte"
              fill
              priority
              className="object-contain object-left"
              sizes="(max-width:768px) 220px, 300px"
            />
          </Link>

          <div className="ml-auto hidden items-center gap-6 lg:flex">
            <div className="flex items-center gap-2.5 text-[#838383]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4b400]/15 text-[#d99f00]">
                <svg className="h-4.5 w-4.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </span>
              <div>
                <p className="text-[19px] font-medium leading-tight tracking-tight text-[#6f6f6f]">{nav.servicePhone}</p>
                <p className="mt-0.5 text-xs">{nav.serviceLabel}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-[#838383]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4b400]/15 text-[#d99f00]">
                <svg className="h-4.5 w-4.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 15a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </span>
              <div>
                <p className="text-[19px] font-medium leading-tight tracking-tight text-[#6f6f6f]">{nav.mobilePhone}</p>
                <p className="mt-0.5 text-xs">{nav.mobileLabel}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-[#838383]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4b400]/15 text-[#d99f00]">
                <svg className="h-4.5 w-4.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M2.94 6.34A2 2 0 014.62 5h10.76a2 2 0 011.68 1.34L10 10.88 2.94 6.34z" />
                  <path d="M2 8.12V14a2 2 0 002 2h12a2 2 0 002-2V8.12l-7.46 4.79a1 1 0 01-1.08 0L2 8.12z" />
                </svg>
              </span>
              <div>
                <p className="text-[22px] font-medium leading-tight tracking-tight text-[#6f6f6f]">{nav.email}</p>
                <p className="mt-0.5 text-xs">{nav.emailLabel}</p>
              </div>
            </div>

            <button
              onClick={toggleLang}
              className="rounded border px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] transition-colors"
              style={{ borderColor: `${PRIMARY}99`, color: PRIMARY_DARK }}
            >
              {nav.langSwitch}
            </button>
          </div>

          {/* Phone CTA — desktop */}
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href="tel:+905356417189"
            className="hidden shrink-0 rounded-sm px-4 py-2.5 text-sm font-semibold tracking-[0.03em] text-white md:block"
            style={{ backgroundColor: PRIMARY_DARK }}
          >
            {nav.callButtonText}
          </motion.a>

          {/* Language switcher — mobile */}
          <button
            onClick={toggleLang}
            className="flex h-9 items-center rounded border px-2.5 text-[11px] font-semibold md:hidden"
            style={{ borderColor: `${PRIMARY}99`, color: PRIMARY_DARK }}
          >
            {nav.langSwitch}
          </button>

          {/* Phone icon — mobile */}
          <motion.a
            whileTap={{ scale: 0.93 }}
            href="tel:+905356417189"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white md:hidden"
            style={{ backgroundColor: PRIMARY_DARK }}
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
          </motion.a>

          {/* Hamburger — mobile */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-9 w-9 shrink-0 flex-col items-center justify-center gap-[5px] md:hidden"
            aria-label={nav.menuAriaLabel}
          >
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}
              className="block h-[2px] w-6 bg-[#111] origin-center"
            />
            <motion.span
              animate={{ opacity: menuOpen ? 0 : 1 }}
              className="block h-[2px] w-6 bg-[#111]"
            />
            <motion.span
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }}
              className="block h-[2px] w-6 bg-[#111] origin-center"
            />
          </button>
        </div>

        {/* ── Desktop nav ── */}
        <nav className="hidden border-t border-black/10 md:block" style={{ backgroundColor: PRIMARY }}>
          <div className="mx-auto w-full max-w-[1380px] px-4 md:px-6">
            <ul className="flex items-center gap-1 text-[13px] font-semibold tracking-[0.02em] text-[#1f1f1f] lg:text-[13.5px]">
              {nav.links.map((link, idx) => {
                const isActive = activePath === link.href || activePath.startsWith(link.href + "/");
                const hasDropdown = link.dropdown && link.dropdown.length > 0;
                const isHovered = desktopHoverIdx === idx;
                const isOpen = desktopOpenIdx === idx;

                return (
                  <li
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => {
                      setDesktopHoverIdx(idx);
                      if (hasDropdown) setDesktopOpenIdx(idx);
                    }}
                    onMouseLeave={() => {
                      setDesktopHoverIdx((prev) => (prev === idx ? null : prev));
                      if (hasDropdown) setDesktopOpenIdx((prev) => (prev === idx ? null : prev));
                    }}
                  >
                    <Link
                      href={link.href}
                      className={`relative flex items-center gap-1.5 rounded-t-md px-4 py-3 transition-colors duration-200 ${
                        isActive ? "bg-white text-[#c78f00]" : "text-[#1f1f1f] hover:bg-white/25"
                      }`}
                    >
                      {link.label}
                      {hasDropdown && (
                        <svg
                          className={`h-3 w-3 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : "rotate-0"}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      )}

                      {(isActive || isHovered) && (
                        <motion.span
                          layoutId="desktop-nav-underline"
                          className="absolute bottom-0 left-2 right-2 h-[2px] rounded-full bg-[#111111]"
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        />
                      )}
                    </Link>

                    {/* 1st-level dropdown */}
                    <AnimatePresence>
                      {hasDropdown && isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.985 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.985 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 top-full z-50 min-w-[360px] overflow-visible rounded-b-2xl border border-[#ececec] bg-white shadow-[0_18px_48px_rgba(0,0,0,0.15)]"
                        >
                          <ul>
                            {link.dropdown!.map((item) => (
                              <DropdownItem
                                key={item.label}
                                item={item}
                                onClose={() => setDesktopOpenIdx(null)}
                              />
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* ── Mobile dropdown ── */}
        <motion.div
          initial={false}
          animate={{ height: menuOpen ? "auto" : 0, opacity: menuOpen ? 1 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden border-t border-[#ececec] md:hidden"
        >
          <nav className="px-4 pb-4 pt-2">
            <ul className="flex flex-col gap-0.5">
              {nav.links.map((link, idx) => {
                const hasDropdown = link.dropdown && link.dropdown.length > 0;
                const expanded = mobileExpandedIdx === idx;

                return (
                  <li key={link.label}>
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        onClick={closeMobile}
                        className="flex-1 rounded-lg px-4 py-3 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#f4b400]/8 hover:text-[#f4b400]"
                        style={{
                          backgroundColor: expanded ? "rgba(244,180,0,0.08)" : "transparent",
                        }}
                      >
                        {link.label}
                      </Link>
                      {hasDropdown && (
                        <button
                          onClick={() =>
                            setMobileExpandedIdx(expanded ? null : idx)
                          }
                          className="flex h-10 w-10 items-center justify-center rounded-lg text-[#888] hover:text-[#f4b400]"
                          style={{ color: expanded ? PRIMARY_DARK : "#888" }}
                          aria-label="Alt menüyü aç"
                        >
                          <motion.svg
                            animate={{ rotate: expanded ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </motion.svg>
                        </button>
                      )}
                    </div>

                    {/* Mobile sub-items (flattened) */}
                    {hasDropdown && expanded && (
                      <motion.ul
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="ml-4 mt-0.5 flex flex-col gap-0.5 border-l-2 pl-3"
                        style={{ borderColor: "rgba(244,180,0,0.25)" }}
                      >
                        {link.dropdown!.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={closeMobile}
                              className="block rounded px-3 py-2 text-[13px] text-[#444] transition-colors hover:text-[#f4b400]"
                            >
                              {item.label}
                            </Link>
                            {/* 2nd level mobile */}
                            {item.subItems && (
                              <ul className="ml-3 flex flex-col gap-0.5 border-l pl-3" style={{ borderColor: "rgba(244,180,0,0.2)" }}>
                                {item.subItems.map((sub) => (
                                  <li key={sub.label}>
                                    <Link
                                      href={sub.href}
                                      onClick={closeMobile}
                                      className="block rounded px-2 py-1.5 text-[12px] text-[#777] transition-colors hover:text-[#f4b400]"
                                    >
                                      {sub.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Mobile search */}
            <div className="mt-3 flex overflow-hidden rounded-lg border border-[#f4b400]/30">
              <input
                type="text"
                placeholder={nav.searchPlaceholder}
                className="flex-1 px-4 py-2.5 text-sm placeholder:text-[#aaa] focus:outline-none"
              />
              <button className="px-4 text-sm font-semibold text-white" style={{ backgroundColor: PRIMARY_DARK }}>
                {lang === "tr" ? "Ara" : "Go"}
              </button>
            </div>
          </nav>
        </motion.div>
      </motion.header>

      {/* Floating WhatsApp button */}
      <motion.a
        href="https://wa.me/905356417189"
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.06, y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="fixed bottom-5 right-5 z-[90] hidden items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(0,0,0,0.22)] md:inline-flex"
        style={{
          background: "linear-gradient(135deg, #1fbf5b 0%, #17a84f 100%)",
        }}
      >
        <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/16">
          <span className="absolute h-8 w-8 rounded-full border border-white/40 animate-ping" />
          <svg className="h-4.5 w-4.5" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <path d="M19.11 17.53c-.28-.14-1.65-.82-1.9-.91-.25-.09-.43-.14-.61.14-.18.28-.7.91-.86 1.09-.16.18-.31.21-.59.07-.28-.14-1.16-.43-2.2-1.36-.81-.72-1.36-1.61-1.52-1.89-.16-.28-.02-.43.12-.57.12-.12.28-.31.41-.46.14-.16.18-.28.27-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.48-.84-2.03-.22-.52-.45-.45-.61-.46l-.52-.01c-.18 0-.46.07-.7.34-.24.28-.92.9-.92 2.2 0 1.3.94 2.56 1.08 2.73.14.18 1.86 2.84 4.5 3.99.63.27 1.12.44 1.5.56.63.2 1.2.17 1.65.1.5-.07 1.65-.67 1.88-1.32.23-.65.23-1.21.16-1.32-.07-.11-.25-.18-.52-.32z" />
            <path d="M16.01 3.2c-7.04 0-12.76 5.72-12.76 12.76 0 2.25.59 4.45 1.71 6.39L3.2 28.8l6.62-1.74a12.7 12.7 0 006.19 1.58h.01c7.03 0 12.77-5.72 12.77-12.76 0-3.41-1.33-6.61-3.75-9.02a12.67 12.67 0 00-9.03-3.66zm0 23.29h-.01a10.56 10.56 0 01-5.38-1.47l-.39-.23-3.93 1.03 1.05-3.83-.25-.4a10.56 10.56 0 01-1.63-5.63c0-5.83 4.74-10.57 10.58-10.57 2.82 0 5.47 1.1 7.46 3.09a10.5 10.5 0 013.09 7.46c0 5.83-4.75 10.57-10.59 10.57z" />
          </svg>
        </span>
        {lang === "tr" ? "WhatsApp Destek" : "WhatsApp Support"}
      </motion.a>
    </>
  );
}
