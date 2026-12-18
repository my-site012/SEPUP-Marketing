import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CaseStudyGallery from "@/components/CaseStudyGallery";
import LiveWebsiteShowcase from "@/components/LiveWebsiteShowcase";
import { CASE_STUDIES } from "@/lib/caseStudiesData";
import { getCmsData } from "@/lib/cmsStore";
import { BRAND } from "@/lib/constants";

export const dynamic = "force-dynamic";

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
  const cms = await getCmsData();
  const cs = cms.caseStudies.find((item) => item.slug === params.slug);
  if (!cs) return {};

  return {
    title: {
      absolute: cs.metaTitle || `${cs.clientName} Case Study | Step Up Marketing`,
    },
    description: cs.metaDescription || cs.summary,
    alternates: {
      canonical: `https://www.stepupmarketing.ca/case-studies/${cs.slug}`,
    },
    openGraph: {
      title: cs.metaTitle || `${cs.clientName}: ${cs.headline}`,
      description: cs.metaDescription || cs.summary,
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

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyPageProps) {
  const cms = await getCmsData();
  const list = cms.caseStudies;
  const cs = list.find((item) => item.slug === params.slug);
  if (!cs) {
    notFound();
  }

  const currentIndex = list.findIndex((item) => item.slug === cs.slug);
  const prevStudy = list[(currentIndex - 1 + list.length) % list.length];
  const nextStudy = list[(currentIndex + 1) % list.length];
  const relatedStudies = [
    list[(currentIndex + 1) % list.length],
    list[(currentIndex + 2) % list.length],
  ];

  return (
    <>
      <Header />
      <main className="w-full pt-20 pb-20 md:pb-0 bg-surface">
        {/* 1. HERO SECTION */}
        <section className="relative w-full py-12 lg:py-20 bg-[#090d1a] text-white overflow-hidden border-b border-white/10">
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(78,205,196,0.18),transparent_55%)] pointer-events-none"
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
              <span className="text-teal-300 font-semibold">{cs.clientName}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left: Title & Metadata */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 text-xs font-bold uppercase tracking-wider">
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

                <div className="flex flex-wrap items-center gap-4">
                  {cs.logo && (
                    <div className="px-4 py-2.5 rounded-2xl bg-white shadow-md shrink-0">
                      <Image
                        src={cs.logo}
                        alt={`${cs.clientName} logo`}
                        width={170}
                        height={60}
                        className="h-11 sm:h-12 w-auto object-contain"
                      />
                    </div>
                  )}
                  <p className="text-sm sm:text-base font-bold text-teal-300 uppercase tracking-wider">
                    {cs.clientName}
                  </p>
                </div>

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

                {/* Quick Actions */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="#gallery"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-slate-900 via-slate-800 to-[#0f766e] text-white font-bold text-xs shadow-md hover:opacity-95 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      photo_library
                    </span>
                    <span>View {cs.gallery.length} Visuals &amp; Proof</span>
                  </a>
                  {cs.websiteUrl && (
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
                  )}
                </div>
              </div>

              {/* Right: Hero Visual */}
              <div className="lg:col-span-5">
                <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900 group">
                  <Image
                    src={cs.heroImage}
                    alt={cs.heroImageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                    <span className="px-3 py-1 rounded-full bg-slate-950/75 backdrop-blur-md font-bold border border-white/15">
                      {cs.featuredMetric.value}
                    </span>
                  </div>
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
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-teal-400/30 transition-colors"
                >
                  <p className="text-[11px] font-bold uppercase tracking-widest text-teal-300">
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

        {/* QUICK SECTION JUMP BAR */}
        <div className="w-full bg-white border-b border-slate-200/80">
          <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin py-3 flex flex-wrap items-center gap-2 sm:gap-4 text-xs font-bold">
            <span className="text-slate-400 uppercase tracking-wider mr-1">
              Jump to:
            </span>
            <a
              href="#problem"
              className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-[#0284c7] transition-colors"
            >
              01 Problem
            </a>
            <a
              href="#solution"
              className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-[#0d9488] transition-colors"
            >
              02 Solution
            </a>
            <a
              href="#impact"
              className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 transition-colors"
            >
              03 Impact
            </a>
            <a
              href="#gallery"
              className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-700 transition-colors"
            >
              04 Full Visual Gallery ({cs.gallery.length})
            </a>
            {cs.websiteUrl && (
              <a
                href="#live-website"
                className="px-3 py-1.5 rounded-full bg-teal-50 hover:bg-teal-100 text-[#0d9488] transition-colors"
              >
                05 Live Website Preview
              </a>
            )}
          </div>
        </div>

        {/* 3. PROBLEM / SOLUTION / RESULTS + STICKY SIDEBAR */}
        <section className="w-full py-16 lg:py-20 bg-surface">
          <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Main Editorial Timeline Column: Problem > Solution > Impact with supporting graphics */}
              <div className="lg:col-span-8 space-y-8">
                {/* 01 Problem */}
                <div
                  id="problem"
                  className="scroll-mt-28 p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-white via-white to-sky-50/50 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-[#0284c7] text-xs font-bold uppercase tracking-wider mb-4 border border-sky-200/60">
                    <span className="material-symbols-outlined text-[16px]">
                      flag
                    </span>
                    <span>01 &bull; Problem</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
                    The Challenge
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed mb-5">
                    {cs.problem}
                  </p>
                  <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80">
                    <Image
                      src={cs.heroImage}
                      alt={cs.heroImageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* 02 Solution */}
                <div
                  id="solution"
                  className="scroll-mt-28 p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-white via-white to-teal-50/50 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-[#0d9488] text-xs font-bold uppercase tracking-wider mb-4 border border-teal-200/60">
                    <span className="material-symbols-outlined text-[16px]">
                      lightbulb
                    </span>
                    <span>02 &bull; Solution</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
                    What We Built &amp; Executed
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed mb-5">
                    {cs.solution}
                  </p>
                  {(() => {
                    const solImg =
                      cs.gallery.find((g) => g.src !== cs.heroImage && g.src !== cs.gallery[0]?.src) ||
                      cs.gallery[1];
                    if (!solImg) return null;
                    return (
                      <figure className="mb-5 rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/80">
                        <Image
                          src={solImg.src}
                          alt={solImg.alt}
                          width={1200}
                          height={750}
                          className="w-full h-auto max-h-[380px] object-contain"
                        />
                        <figcaption className="px-4 py-2.5 text-xs font-semibold text-slate-600 border-t border-slate-200/60">
                          {solImg.caption}
                        </figcaption>
                      </figure>
                    );
                  })()}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                    {cs.services.map((srv) => (
                      <span
                        key={srv}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-50/70 text-[#0d9488] text-xs font-bold border border-teal-200/60"
                      >
                        <span className="material-symbols-outlined text-[14px]">
                          check_circle
                        </span>
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 03 Impact */}
                <div
                  id="impact"
                  className="scroll-mt-28 p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-[#0f3d3e] text-white border border-slate-800 shadow-lg"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-400/25">
                    <span className="material-symbols-outlined text-[16px]">
                      trending_up
                    </span>
                    <span>03 &bull; Impact</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-white mb-3">
                    Measurable Impact &amp; Proof
                  </h2>
                  <p className="text-base text-slate-300 leading-relaxed mb-6">
                    {cs.results}
                  </p>
                  {cs.gallery[0] && (
                    <figure className="mb-6 rounded-2xl overflow-hidden bg-white/5 border border-white/15">
                      <Image
                        src={cs.gallery[0].src}
                        alt={cs.gallery[0].alt}
                        width={1200}
                        height={750}
                        className="w-full h-auto max-h-[380px] object-contain bg-white"
                      />
                      <figcaption className="px-4 py-2.5 text-xs font-semibold text-slate-300 border-t border-white/10">
                        {cs.gallery[0].caption}
                      </figcaption>
                    </figure>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t border-white/10">
                    {cs.kpis.slice(0, 3).map((kpi) => (
                      <div
                        key={kpi.label}
                        className="p-3.5 rounded-2xl bg-white/5 border border-white/10"
                      >
                        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                          {kpi.label}
                        </p>
                        <p className="text-xl font-extrabold text-white mt-0.5">
                          {kpi.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky Sidebar */}
              <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                <div className="p-7 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                        Client Overview
                      </p>
                      <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                        {cs.clientName}
                      </h3>
                    </div>
                    {cs.logo && (
                      <div className="px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 shrink-0">
                        <Image
                          src={cs.logo}
                          alt={`${cs.clientName} logo`}
                          width={90}
                          height={32}
                          className="h-7 w-auto object-contain"
                        />
                      </div>
                    )}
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
                            <span className="material-symbols-outlined text-[16px] text-[#0d9488]">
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
                          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-teal-50 text-xs font-bold text-slate-800 hover:text-[#0d9488] border border-slate-200/80 transition-colors"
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
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-slate-900 via-slate-800 to-[#0f766e] text-white font-bold text-xs shadow-md hover:opacity-95 transition-opacity"
                    >
                      <span>Book a Free Consultation</span>
                      <span className="material-symbols-outlined text-[16px]">
                        arrow_forward
                      </span>
                    </Link>
                    <a
                      href={BRAND.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs transition-colors"
                    >
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 4. INTERACTIVE CAMPAIGN & WORK GALLERY */}
        <section
          id="gallery"
          className="scroll-mt-20 w-full py-14 lg:py-20 bg-slate-50 border-y border-slate-200/80"
        >
          <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <span className="font-label-eyebrow text-label-eyebrow text-[#0d9488] uppercase tracking-widest font-bold">
                  Visual Proof &amp; Creative Gallery
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Campaign Screenshots &amp; Creative Work
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Click any screenshot or creative asset below to zoom in and inspect full details.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs shrink-0">
                <span className="material-symbols-outlined text-[16px] text-[#0d9488]">
                  zoom_in
                </span>
                <span>Interactive Lightbox Enabled</span>
              </span>
            </div>

            <CaseStudyGallery items={cs.gallery} clientName={cs.clientName} />
          </div>
        </section>

        {/* 4.5 LIVE WEBSITE EMBED (for clients with websiteUrl) */}
        {cs.websiteUrl && (
          <LiveWebsiteShowcase url={cs.websiteUrl} clientName={cs.clientName} />
        )}

        {/* 5. PREV / NEXT & RELATED CASE STUDIES */}
        <section className="w-full py-16 bg-surface">
          <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin space-y-10">
            {/* Prev / Next Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href={`/case-studies/${prevStudy.slug}`}
                className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all flex items-center gap-4"
              >
                <span className="p-2.5 rounded-full bg-slate-100 group-hover:bg-teal-50 text-slate-700 group-hover:text-[#0d9488] transition-colors">
                  <span className="material-symbols-outlined text-[20px]">
                    arrow_back
                  </span>
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Previous Case Study
                  </p>
                  <p className="text-sm font-extrabold text-slate-900 group-hover:text-[#0d9488] transition-colors">
                    {prevStudy.clientName}
                  </p>
                </div>
              </Link>

              <Link
                href={`/case-studies/${nextStudy.slug}`}
                className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all flex items-center justify-between gap-4 text-right sm:flex-row-reverse"
              >
                <span className="p-2.5 rounded-full bg-slate-100 group-hover:bg-teal-50 text-slate-700 group-hover:text-[#0d9488] transition-colors">
                  <span className="material-symbols-outlined text-[20px]">
                    arrow_forward
                  </span>
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Next Case Study
                  </p>
                  <p className="text-sm font-extrabold text-slate-900 group-hover:text-[#0d9488] transition-colors">
                    {nextStudy.clientName}
                  </p>
                </div>
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0d9488] hover:underline"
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
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d9488]">
                      {rel.clientName} &bull; {rel.industry}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-[#0d9488] transition-colors leading-snug">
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
