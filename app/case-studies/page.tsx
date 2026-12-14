import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import CaseStudiesClientGrid from "@/components/CaseStudiesClientGrid";
import { BRAND } from "@/lib/constants";
import { getCmsData } from "@/lib/cmsStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: "Case Studies & Client Work | Step Up Marketing",
  },
  description:
    "Real businesses. Real challenges. Explore how Step Up Marketing helps brands across Ontario and Canada build visibility, generate leads, and turn strategy into measurable outcomes.",
  alternates: {
    canonical: "https://www.stepupmarketing.ca/case-studies",
  },
  openGraph: {
    title: "Case Studies & Project Showcases | Step Up Marketing",
    description:
      "Explore our client work across automotive, home services, real estate, healthcare, and beauty brands.",
    url: "https://www.stepupmarketing.ca/case-studies",
    siteName: BRAND.name,
  },
};

const AGGREGATE_HIGHLIGHTS = [
  { value: "8", label: "Client Case Studies" },
  { value: "1.8M+", label: "Organic Views Driven" },
  { value: "769K+", label: "Ad Impressions" },
  { value: "205+", label: "Verified Leads & Conversions" },
];

export default async function CaseStudiesPage() {
  const cms = await getCmsData();

  return (
    <>
      <Header />
      <main className="w-full pt-20 pb-20 md:pb-0 bg-surface">
        {/* HERO SECTION */}
        <section className="relative w-full py-16 lg:py-22 bg-[#090d1a] border-b border-white/10 overflow-hidden text-white">
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(78,205,196,0.18),transparent_60%)] pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 -right-24 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-margin-mobile lg:px-margin text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#4ecdc4]/20 text-teal-200 font-label-eyebrow text-[11px] uppercase tracking-wider border border-teal-500/30 mb-4 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#4ecdc4] animate-pulse" />
              Our Work &bull; Case Studies &amp; Project Showcases
            </span>

            <h1 className="font-headline-xl text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mt-2 max-w-4xl mx-auto leading-[1.1]">
              Real Businesses. Real Challenges. Practical Marketing.
            </h1>

            <p className="font-body-lead text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mt-5 leading-relaxed">
              Explore how Step Up Marketing helps brands build visibility, reach the right audiences, and connect creative work to measurable outcomes.
            </p>

            {/* Aggregate Impact Strip */}
            <div className="mt-10 max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {AGGREGATE_HIGHLIGHTS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-[11px] sm:text-xs font-semibold text-slate-400 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-slate-900 via-slate-800 to-[#0f766e] text-white font-bold text-xs sm:text-sm shadow-lg hover:opacity-95 transition-opacity"
              >
                Start Your Growth Project
              </Link>
              <a
                href={BRAND.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-white/20 transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* FILTERABLE CASE STUDY GRID */}
        <section className="w-full py-16 lg:py-20 bg-surface">
          <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
            <CaseStudiesClientGrid items={cms.caseStudies} />
          </div>
        </section>

        {/* CTA BANNER */}
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
