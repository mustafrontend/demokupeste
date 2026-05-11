"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type GalleryLightboxProps = {
  images: string[];
  title: string;
};

export default function GalleryLightbox({ images, title }: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const open = (index: number) => setActiveIndex(index);
  const close = () => setActiveIndex(null);

  const showPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + images.length) % images.length);
  };

  const showNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % images.length);
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  return (
    <>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        {images.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => open(idx)}
            className="group overflow-hidden rounded-xl bg-white ring-1 ring-black/7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            aria-label={`${title} görsel ${idx + 1} büyüt`}
          >
            <div className="relative aspect-[5/4] bg-[#f2f2f2]">
              <Image
                src={src}
                alt={`${title} görsel ${idx + 1}`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 33vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="pointer-events-none absolute bottom-2 right-2 rounded bg-black/55 px-2 py-1 text-[11px] font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Büyüt
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-3 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Görsel önizleme"
          onClick={close}
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              close();
            }}
            className="absolute right-4 top-4 rounded-md bg-white/15 px-3 py-2 text-sm font-semibold text-white hover:bg-white/25"
            aria-label="Kapat"
          >
            Kapat
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrev();
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-white/25 md:left-6"
            aria-label="Önceki görsel"
          >
            <span aria-hidden="true">‹</span>
          </button>

          <div
            className="relative h-[70vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={images[activeIndex]}
              alt={`${title} büyük görsel ${activeIndex + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-white/25 md:right-6"
            aria-label="Sonraki görsel"
          >
            <span aria-hidden="true">›</span>
          </button>

          <div className="absolute bottom-4 rounded bg-black/40 px-3 py-1 text-sm text-white">
            {activeIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
