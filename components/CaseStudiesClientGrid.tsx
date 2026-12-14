"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CASE_STUDIES,
  CASE_STUDY_CATEGORIES,
  CaseStudyCategory,
  CaseStudyItem,
} from "@/lib/caseStudiesData";

interface CaseStudiesClientGridProps {
  items?: CaseStudyItem[];
}

export default function CaseStudiesClientGrid({
  items,
}: CaseStudiesClientGridProps) {
  const allStudies = items && items.length > 0 ? items : CASE_STUDIES;
  const [activeCategory, setActiveCategory] = useState<CaseStudyCategory>("All");

  const filtered =
    activeCategory === "All"
      ? allStudies
      : allStudies.filter((item) => item.category === activeCategory);

  const showSpotlight = activeCategory === "All" && filtered.length > 0;
  const spotlightItem = showSpotlight ? filtered[0] : null;
  const gridItems = showSpotlight ? filtered.slice(1) : filtered;

  return (
    <div className="space-y-12">
      {/* Interactive Filter Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {CASE_STUDY_CATEGORIES.map((category) => {
          const count =
            category === "All"
              ? allStudies.length
              : allStudies.filter((c) => c.category === category).length;
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 border ${
                isActive
                  ? "bg-slate-900 text-white border-slate-900 shadow-md scale-[1.02]"
                  : "bg-white text-slate-700 border-slate-200 hover:border-teal-300 hover:bg-teal-50/50"
              }`}
            >
              <span>{category}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                  isActive
                    ? "bg-white/15 text-white"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Featured Spotlight Case Study (Multi-Image Visual Collage + Problem > Solution > Impact) */}
      {spotlightItem && (
        <Link
          href={`/case-studies/${spotlightItem.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl bg-gradient-to-br from-teal-50/80 via-white to-amber-50/60 border border-slate-200 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
        >
          {/* Left: Company Logo Stage + Supporting Visual Thumbnails */}
          <div className="lg:col-span-6 p-4 sm:p-5 flex flex-col gap-3 bg-slate-900/5">
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm flex items-center justify-center p-8">
              {spotlightItem.logo ? (
                <Image
                  src={spotlightItem.logo}
                  alt={`${spotlightItem.clientName} logo`}
                  width={420}
                  height={200}
                  className="max-h-36 sm:max-h-44 w-auto object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              ) : (
                <Image
                  src={spotlightItem.heroImage}
                  alt={spotlightItem.heroImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              )}
              <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4ecdc4] animate-pulse" />
                Featured Case Study
              </span>
            </div>

            {/* 3 Supporting Thumbnails right on the listing page */}
            <div className="grid grid-cols-3 gap-2.5">
              {spotlightItem.gallery.slice(0, 3).map((g, idx) => (
                <div
                  key={`${g.src}-${idx}`}
                  className="relative aspect-[16/10] rounded-xl overflow-hidden bg-white border border-slate-200/80 shadow-xs"
                >
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(max-width: 1024px) 33vw, 16vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Problem > Solution > Impact */}
          <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between space-y-5">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-extrabold uppercase tracking-wider text-[#0d9488]">
                    {spotlightItem.clientName}
                  </span>
                  <span className="text-slate-300">&bull;</span>
                  <span className="text-slate-600 font-semibold">
                    {spotlightItem.industry}
                  </span>
                </div>
                {spotlightItem.logo && (
                  <div className="px-3 py-1.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                    <Image
                      src={spotlightItem.logo}
                      alt={`${spotlightItem.clientName} logo`}
                      width={110}
                      height={36}
                      className="h-6 w-auto object-contain"
                    />
                  </div>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug group-hover:text-[#0d9488] transition-colors">
                {spotlightItem.headline}
              </h2>

              {/* Problem > Solution > Impact mini-flow */}
              <div className="space-y-2 pt-1 text-xs sm:text-sm">
                <div className="p-3 rounded-xl bg-white/90 border border-slate-200/80">
                  <span className="font-extrabold text-[#0284c7] uppercase text-[10px] tracking-wider mr-2">
                    Problem &rarr;
                  </span>
                  <span className="text-slate-600 line-clamp-2">
                    {spotlightItem.problem}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white/90 border border-slate-200/80">
                  <span className="font-extrabold text-[#0d9488] uppercase text-[10px] tracking-wider mr-2">
                    Solution &rarr;
                  </span>
                  <span className="text-slate-600 line-clamp-2">
                    {spotlightItem.solution}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-teal-50/80 border border-teal-200/80">
                  <span className="font-extrabold text-[#0f766e] uppercase text-[10px] tracking-wider mr-2">
                    Impact &rarr;
                  </span>
                  <span className="text-slate-800 font-medium line-clamp-2">
                    {spotlightItem.results}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                {spotlightItem.kpis.slice(0, 2).map((kpi) => (
                  <div key={kpi.label}>
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                      {kpi.label}
                    </p>
                    <p className="text-lg sm:text-xl font-extrabold text-[#5eead4]">
                      {kpi.value}
                    </p>
                  </div>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-slate-900 text-xs font-extrabold group-hover:bg-teal-50 transition-colors">
                <span>View Full Story</span>
                <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Case Studies Grid with Multi-Image Previews & Problem > Solution > Impact */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {gridItems.map((item) => {
          const previewThumbs = item.gallery
            .filter((g) => g.src !== item.heroImage)
            .slice(0, 2);

          return (
            <Link
              key={item.slug}
              href={`/case-studies/${item.slug}`}
              className="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-[0_4px_24px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:border-teal-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Company Logo Thumbnail Stage */}
                <div className="p-3 pb-0 bg-gradient-to-br from-slate-50 via-teal-50/30 to-sky-50/30">
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-slate-200/80 flex items-center justify-center p-6">
                    {item.logo ? (
                      <Image
                        src={item.logo}
                        alt={`${item.clientName} logo`}
                        width={320}
                        height={160}
                        className="max-h-28 sm:max-h-32 w-auto object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center px-4">
                        <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-50 to-sky-50 border border-teal-200/70 flex items-center justify-center text-lg font-extrabold text-[#0d9488] mb-2.5 shadow-2xs">
                          {item.clientName
                            .split(" ")
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join("")}
                        </span>
                        <span className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight leading-snug">
                          {item.clientName}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 mt-0.5">
                          {item.industry}
                        </span>
                      </div>
                    )}

                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-white text-[11px] font-bold tracking-wider">
                      {item.number}
                    </span>

                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-100/95 text-[11px] font-bold text-slate-800 border border-slate-200/80">
                      {item.industry}
                    </span>

                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-slate-600 text-[11px] font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {item.location}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900/80 text-white text-[10px] font-semibold">
                        <span className="material-symbols-outlined text-[12px]">
                          photo_library
                        </span>
                        {item.gallery.length}
                      </span>
                    </div>
                  </div>

                  {/* Supporting Visual Thumbnails Row */}
                  {previewThumbs.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {previewThumbs.map((thumb, idx) => (
                        <div
                          key={`${thumb.src}-${idx}`}
                          className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/70"
                        >
                          <Image
                            src={thumb.src}
                            alt={thumb.alt}
                            fill
                            sizes="(max-width: 768px) 50vw, 18vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#0d9488]">
                      {item.clientName}
                    </p>
                    {item.logo && (
                      <div className="px-2 py-1 rounded-lg bg-slate-50 border border-slate-200/80 shrink-0">
                        <Image
                          src={item.logo}
                          alt={`${item.clientName} logo`}
                          width={80}
                          height={28}
                          className="h-5 w-auto object-contain"
                        />
                      </div>
                    )}
                  </div>

                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug group-hover:text-[#0d9488] transition-colors">
                    {item.headline}
                  </h2>

                  {/* Problem > Solution > Impact Pills */}
                  <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                    <p className="line-clamp-1">
                      <span className="font-bold text-[#0284c7]">Problem: </span>
                      {item.problem}
                    </p>
                    <p className="line-clamp-1">
                      <span className="font-bold text-[#0d9488]">Solution: </span>
                      {item.solution}
                    </p>
                    <p className="line-clamp-1">
                      <span className="font-bold text-slate-900">Impact: </span>
                      {item.results}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 pb-6 pt-2 mt-auto">
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-slate-50 via-teal-50/40 to-sky-50/40 border border-slate-200/80 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                      {item.featuredMetric.label}
                    </p>
                    <p
                      className={`text-sm font-extrabold mt-0.5 ${item.featuredMetric.accentColor}`}
                    >
                      {item.featuredMetric.value}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 group-hover:text-[#0d9488] transition-colors shrink-0">
                    <span>View Case Study</span>
                    <span
                      className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
