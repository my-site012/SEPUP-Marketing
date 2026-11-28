"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CASE_STUDIES,
  CASE_STUDY_CATEGORIES,
  CaseStudyCategory,
} from "@/lib/caseStudiesData";

export default function CaseStudiesClientGrid() {
  const [activeCategory, setActiveCategory] = useState<CaseStudyCategory>("All");

  const filtered =
    activeCategory === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-10">
      {/* Interactive Filter Bar (inspired by tbkcreative.com/our-work/) */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {CASE_STUDY_CATEGORIES.map((category) => {
          const count =
            category === "All"
              ? CASE_STUDIES.length
              : CASE_STUDIES.filter((c) => c.category === category).length;
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 border ${
                isActive
                  ? "bg-slate-950 text-white border-slate-950 shadow-md scale-[1.02]"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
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

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((item) => (
          <Link
            key={item.slug}
            href={`/case-studies/${item.slug}`}
            className="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-[0_4px_24px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:border-slate-300 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Card Image */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
                <Image
                  src={item.heroImage}
                  alt={item.heroImageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent" />

                {/* Number Badge */}
                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-white text-[11px] font-bold tracking-wider border border-white/15">
                  {item.number}
                </span>

                {/* Industry Pill */}
                <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-slate-900 shadow-sm">
                  {item.industry}
                </span>

                {/* Location Tag */}
                <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 text-white/95 text-[11px] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {item.location}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#e11d48]">
                  {item.clientName}
                </p>

                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug group-hover:text-[#e11d48] transition-colors">
                  {item.headline}
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {item.summary}
                </p>

                {/* Service Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.services.slice(0, 3).map((srv) => (
                    <span
                      key={srv}
                      className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold"
                    >
                      {srv}
                    </span>
                  ))}
                  {item.services.length > 3 && (
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[11px] font-semibold">
                      +{item.services.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Card Footer: Verified Metric + View Case Study */}
            <div className="px-6 pb-6 pt-3 mt-auto">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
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

                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 group-hover:text-[#e11d48] transition-colors shrink-0">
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
        ))}
      </div>
    </div>
  );
}
