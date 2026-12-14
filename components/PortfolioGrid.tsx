import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CASE_STUDIES, CaseStudyItem } from "@/lib/caseStudiesData";

interface PortfolioGridProps {
  caseStudies?: CaseStudyItem[];
}

export default function PortfolioGrid({ caseStudies }: PortfolioGridProps) {
  const list = caseStudies && caseStudies.length > 0 ? caseStudies : CASE_STUDIES;
  // Feature the first 6 case studies on the homepage
  const featured = list.slice(0, 6);

  return (
    <section className="w-full py-space-2xl bg-surface" id="portfolio">
      <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm mb-space-xl">
          <div>
            <span className="font-label-eyebrow text-label-eyebrow text-[#0d9488] uppercase tracking-widest font-bold">
              Client Transformations
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-on-surface tracking-tight leading-snug mt-1">
              Case Studies &amp; Real Growth Stories.
            </h2>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl">
              Real businesses. Real challenges. Practical marketing that connects creative work to measurable outcomes across Ontario and Canada.
            </p>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 text-white font-label-lg text-xs sm:text-sm group font-bold hover:bg-slate-800 transition-colors shrink-0 shadow-sm"
          >
            <span>View All {list.length} Case Studies</span>
            <span
              className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </Link>
        </div>

        {/* Featured Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {featured.map((item) => (
            <Link
              key={item.slug}
              href={`/case-studies/${item.slug}`}
              className="group rounded-3xl bg-white border border-slate-200/80 overflow-hidden shadow-[0_4px_24px_-4px_rgba(0,0,0,0.06)] hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:border-slate-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="p-3 pb-0 bg-gradient-to-br from-slate-50 via-teal-50/30 to-sky-50/30">
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-slate-200/80 flex items-center justify-center p-6">
                    {item.logo ? (
                      <Image
                        src={item.logo}
                        alt={`${item.clientName} logo`}
                        width={300}
                        height={150}
                        className="max-h-28 w-auto object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center px-4">
                        <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-50 to-sky-50 border border-teal-200/70 flex items-center justify-center text-lg font-extrabold text-[#0d9488] mb-2 shadow-2xs">
                          {item.clientName
                            .split(" ")
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join("")}
                        </span>
                        <span className="text-base font-extrabold text-slate-900 tracking-tight leading-snug">
                          {item.clientName}
                        </span>
                      </div>
                    )}

                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-100/95 text-[11px] font-bold text-slate-800 border border-slate-200/80">
                      {item.industry}
                    </span>

                    <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1.5 text-slate-600 text-[11px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#0d9488]">
                      {item.clientName}
                    </p>
                    {item.logo && (
                      <div className="px-2 py-1 rounded-lg bg-slate-50 border border-slate-200/80 shrink-0">
                        <Image
                          src={item.logo}
                          alt={`${item.clientName} logo`}
                          width={72}
                          height={24}
                          className="h-5 w-auto object-contain"
                        />
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 leading-snug group-hover:text-[#0d9488] transition-colors">
                    {item.headline}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 mt-auto">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-3">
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
                    <span>Read Story</span>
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
    </section>
  );
}
