import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/lib/caseStudiesData";
import { BRAND } from "@/lib/constants";

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({
    slug: cs.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) return {};

  return {
    title: {
      absolute: `${cs.clientName} Case Study | Step Up Marketing`,
    },
    description: cs.summary,
    alternates: {
      canonical: `https://www.stepupmarketing.ca/case-studies/${cs.slug}`,
    },
    openGraph: {
      title: `${cs.clientName}: ${cs.headline}`,
      description: cs.summary,
      url: `https://www.stepupmarketing.ca/case-studies/${cs.slug}`,
      siteName: BRAND.name,
      images: [
        {
          url: cs.heroImage,
          alt: cs.heroImageAlt,
        },
      ],
    },
  };
}

export default function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) {
    notFound();
  }

  const currentIndex = CASE_STUDIES.findIndex((item) => item.slug === cs.slug);
  const relatedStudies = [
    CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length],
    CASE_STUDIES[(currentIndex + 2) % CASE_STUDIES.length],
  ];

  return (
    <>
      <Header />
      <main className="w-full pt-20 pb-20 md:pb-0 bg-surface">
        {/* 1. HERO SECTION */}
        <section className="relative w-full py-12 lg:py-20 bg-[#090d1a] text-white overflow-hidden border-b border-white/10">
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,63,94,0.22),transparent_55%)] pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(20,184,166,0.14),transparent_55%)] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-slate-400 mb-6"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/case-studies"
                className="hover:text-white transition-colors"
              >
                Case Studies
              </Link>
              <span>/</span>
              <span className="text-rose-300 font-semibold">{cs.clientName}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left: Title & Metadata */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/30 text-xs font-bold uppercase tracking-wider">
                    Case Study {cs.number}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-slate-200 border border-white/15 text-xs font-semibold">
                    {cs.industry}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/15 text-teal-300 border border-teal-400/25 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                    {cs.location}
                  </span>
                </div>

                <p className="text-sm sm:text-base font-bold text-rose-400 uppercase tracking-wider">
                  {cs.clientName}
                </p>

                <h1 className="font-headline-xl text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                  {cs.headline}
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  {cs.summary}
                </p>

                {/* Service Tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {cs.services.map((srv) => (
                    <span
                      key={srv}
                      className="px-3 py-1.5 rounded-lg bg-white/10 text-slate-200 text-xs font-semibold border border-white/10"
                    >
                      {srv}
                    </span>
                  ))}
                </div>

                {cs.websiteUrl && (
                  <div className="pt-2">
                    <a
                      href={cs.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-950 font-bold text-xs hover:bg-slate-100 transition-colors shadow-md"
                    >
                      <span>Visit Live Website</span>
                      <span
                        className="material-symbols-outlined text-[16px]"
                        aria-hidden="true"
                      >
                        open_in_new
                      </span>
                    </a>
                  </div>
                )}
              </div>

              {/* Right: Hero Visual */}
              <div className="lg:col-span-5">
                <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900">
                  <Image
                    src={cs.heroImage}
                    alt={cs.heroImageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. VERIFIED KPI STRIP */}
        <section className="w-full py-10 bg-slate-950 text-white border-b border-slate-800">
          <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                cs.kpis.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
              } gap-5`}
            >
              {cs.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                  <p className="text-[11px] font-bold uppercase tracking-widest text-rose-300">
                    {kpi.label}
                  </p>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5 tracking-tight">
                    {kpi.value}
                  </p>
                  {kpi.note && (
                    <p className="text-xs text-slate-400 mt-1.5">{kpi.note}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. PROBLEM / SOLUTION / RESULTS + STICKY SIDEBAR */}
        <section className="w-full py-16 lg:py-20 bg-surface">
          <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Main Editorial Column */}
              <div className="lg:col-span-8 space-y-10">
                {/* The Problem */}
                <div className="p-7 sm:p-9 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-[#e11d48] text-xs font-bold uppercase tracking-wider mb-4">
                    <span className="material-symbols-outlined text-[16px]">
                      flag
                    </span>
                    <span>The Problem</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
                    Understanding the Business Challenge
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {cs.problem}
                  </p>
                </div>

                {/* The Solution */}
                <div className="p-7 sm:p-9 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-[#0d9488] text-xs font-bold uppercase tracking-wider mb-4">
                    <span className="material-symbols-outlined text-[16px]">
                      lightbulb
                    </span>
                    <span>The Solution</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
                    Strategy &amp; Hands-On Execution
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {cs.solution}
                  </p>
                </div>

                {/* The Results */}
                <div className="p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-slate-800 shadow-lg">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-400/25">
                    <span className="material-symbols-outlined text-[16px]">
                      trending_up
                    </span>
                    <span>The Results</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-white mb-3">
                    Measurable Outcomes &amp; Impact
                  </h2>
                  <p className="text-base text-slate-300 leading-relaxed">
                    {cs.results}
                  </p>
                </div>
              </div>

              {/* Sticky Sidebar (inspired by tbkcreative.com/our-work/heemans/) */}
              <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                <div className="p-7 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-6">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Client Overview
                    </p>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                      {cs.clientName}
                    </h3>
                  </div>

                  <div className="space-y-4 border-t border-slate-100 pt-5 text-sm">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Industry
                      </p>
                      <p className="font-semibold text-slate-800 mt-0.5">
                        {cs.industry}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Market / Location
                      </p>
                      <p className="font-semibold text-slate-800 mt-0.5">
                        {cs.location}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Services Provided
                      </p>
                      <ul className="space-y-1.5">
                        {cs.services.map((srv) => (
                          <li
                            key={srv}
                            className="flex items-center gap-2 text-slate-700 font-medium"
                          >
                            <span className="material-symbols-outlined text-[16px] text-[#e11d48]">
                              check_circle
                            </span>
                            <span>{srv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {cs.externalLinks && cs.externalLinks.length > 0 && (
                    <div className="border-t border-slate-100 pt-5 space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Project Links
                      </p>
                      {cs.externalLinks.map((ext) => (
                        <a
                          key={ext.url}
                          href={ext.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-rose-50 text-xs font-bold text-slate-800 hover:text-[#e11d48] border border-slate-200/80 transition-colors"
                        >
                          <span>{ext.label}</span>
                          <span className="material-symbols-outlined text-[16px]">
                            open_in_new
                          </span>
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="border-t border-slate-100 pt-5 space-y-3">
                    <p className="text-sm font-bold text-slate-900">
                      {cs.ctaText}
                    </p>
                    <Link
                      href="/contact"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#f87b7b] via-[#fb7185] to-[#f43f5e] text-white font-bold text-xs shadow-md hover:opacity-95 transition-opacity"
                    >
                      <span>Book a Free Consultation</span>
                      <span className="material-symbols-outlined text-[16px]">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 4. CAMPAIGN & WORK GALLERY */}
        <section className="w-full py-14 lg:py-20 bg-slate-50 border-y border-slate-200/80">
          <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
            <div className="max-w-2xl mb-10">
              <span className="font-label-eyebrow text-label-eyebrow text-[#e11d48] uppercase tracking-widest font-bold">
                Visual Proof &amp; Creative Gallery
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Campaign Screenshots &amp; Creative Work
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Real campaign dashboards, ad creatives, and social assets from our work with {cs.clientName}.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {cs.gallery.map((item, idx) => (
                <figure
                  key={`${item.src}-${idx}`}
                  className={`rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-lg transition-shadow ${
                    item.span === "full" ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="relative w-full bg-slate-100 flex items-center justify-center overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={1400}
                      height={900}
                      className="w-full h-auto max-h-[620px] object-contain"
                    />
                  </div>
                  <figcaption className="px-6 py-4 border-t border-slate-100 text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#e11d48] shrink-0" />
                    <span>{item.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 5. RELATED CASE STUDIES */}
        <section className="w-full py-16 bg-surface">
          <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-label-eyebrow text-label-eyebrow text-[#0d9488] uppercase tracking-widest font-bold">
                  Explore More Work
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  More Case Studies
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#e11d48] hover:underline"
              >
                <span>View All Case Studies</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {relatedStudies.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/case-studies/${rel.slug}`}
                  className="group rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 hover:shadow-xl hover:border-slate-300 transition-all"
                >
                  <div className="relative w-full sm:w-44 aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                    <Image
                      src={rel.heroImage}
                      alt={rel.heroImageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 180px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#e11d48]">
                      {rel.clientName} &bull; {rel.industry}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-[#e11d48] transition-colors leading-snug">
                      {rel.headline}
                    </h3>
                    <p className="text-xs font-bold text-slate-500 pt-1 inline-flex items-center gap-1">
                      <span>View Case Study</span>
                      <span className="material-symbols-outlined text-[15px] group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
