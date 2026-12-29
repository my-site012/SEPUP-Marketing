"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { CaseStudyGalleryItem } from "@/lib/caseStudiesData";

interface CaseStudyGalleryProps {
  items: CaseStudyGalleryItem[];
  clientName: string;
}

export default function CaseStudyGallery({
  items,
  clientName,
}: CaseStudyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);

  const prev = useCallback(() => {
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + items.length) % items.length
    );
  }, [items.length]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, prev, next]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {items.map((item, idx) => (
          <figure
            key={`${item.src}-${idx}`}
            className={`group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 ${
              item.span === "full" ? "md:col-span-2" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="relative w-full bg-slate-100 flex items-center justify-center overflow-hidden cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#0d9488]"
              aria-label={`Expand image: ${item.caption}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={1400}
                height={900}
                quality={90}
                sizes={item.span === "full" ? "(max-width: 768px) 100vw, 1360px" : "(max-width: 768px) 100vw, 660px"}
                className="w-full h-auto max-h-[600px] object-contain group-hover:scale-[1.015] transition-transform duration-500"
              />
              {/* Hover Zoom Badge */}
              <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg border border-white/15">
                <span className="material-symbols-outlined text-[15px]">
                  zoom_in
                </span>
                <span>Click to Expand</span>
              </span>
            </button>

            <figcaption className="px-6 py-4 border-t border-slate-100 text-xs sm:text-sm font-semibold text-slate-700 flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#e11d48] shrink-0" />
                <span>{item.caption}</span>
              </span>
              <span className="text-[11px] font-bold text-slate-400 shrink-0">
                {idx + 1} / {items.length}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Interactive Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${clientName} visual preview`}
          onClick={close}
        >
          {/* Top Bar */}
          <div
            className="w-full max-w-6xl flex items-center justify-between text-white mb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold border border-white/15">
                {activeIndex + 1} of {items.length}
              </span>
              <p className="text-xs sm:text-sm font-semibold text-slate-200 line-clamp-1">
                {activeItem.caption}
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close preview"
            >
              <span className="material-symbols-outlined text-[22px]">close</span>
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative w-full max-w-6xl flex-1 flex items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={prev}
                className="absolute left-2 sm:left-4 z-10 p-2.5 sm:p-3 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-white/15 shadow-xl transition-colors"
                aria-label="Previous image"
              >
                <span className="material-symbols-outlined text-[22px]">
                  chevron_left
                </span>
              </button>
            )}

            <div className="relative w-full h-full max-h-[78vh] flex items-center justify-center">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                width={1800}
                height={1200}
                className="max-h-[78vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl bg-white/5"
              />
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={next}
                className="absolute right-2 sm:right-4 z-10 p-2.5 sm:p-3 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-white/15 shadow-xl transition-colors"
                aria-label="Next image"
              >
                <span className="material-symbols-outlined text-[22px]">
                  chevron_right
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
