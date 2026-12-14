import React from "react";
import Link from "next/link";
import { BRAND } from "@/lib/constants";
import type { CmsSiteSettings } from "@/lib/cmsTypes";

interface CTASectionProps {
  settings?: CmsSiteSettings;
}

export default function CTASection({ settings }: CTASectionProps) {
  const heading = settings?.ctaHeading || "Need a Hand With Your Marketing?";
  const description =
    settings?.ctaDescription ||
    "Tell us where your business is right now. We'll give you an honest look at what's working, what isn't, and a practical plan that fits your budget.";
  const whatsappLink = settings?.whatsappLink || BRAND.whatsappLink;
  return (
    <section className="w-full py-space-xl bg-surface">
      <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
        <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-[#0f3d3e] p-8 sm:p-12 lg:p-16 text-white overflow-hidden shadow-2xl border border-slate-800">
          {/* Ambient Light Logo-Color Glows */}
          <div 
            className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#4ecdc4]/20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div 
            className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#fbbf24]/15 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-3xl flex flex-col items-start gap-space-sm">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-teal-300 font-label-eyebrow text-xs uppercase tracking-widest border border-white/15 font-bold">
              Let&apos;s Work Together
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[40px] text-white font-black tracking-tight leading-[1.2]">
              {heading}
            </h2>

            <p className="font-body-lead text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-3.5 sm:py-4 rounded-full bg-white text-slate-900 hover:bg-teal-50 font-label-lg text-sm shadow-lg hover:shadow-xl font-bold transition-all duration-200"
              >
                <span>Book a Free Call</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-label-lg text-sm transition-all duration-200 border border-white/20 font-semibold"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
