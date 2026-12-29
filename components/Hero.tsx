"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HERO_TRUST_ITEMS } from "@/lib/constants";
import type { CmsSiteSettings } from "@/lib/cmsTypes";

interface HeroProps {
  settings?: CmsSiteSettings;
}

export default function Hero({ settings }: HeroProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Website Design & Management",
  });

  const eyebrow = settings?.heroEyebrow || "Mississauga & GTA Digital Marketing";
  const headline = settings?.heroHeadline || "Your Founder-Led";
  const highlight = settings?.heroHighlight || "Outsourced Marketing Department";
  const description =
    settings?.heroDescription ||
    "Honest advice. Strategic thinking. Hands-on execution. Get experienced marketing support without the cost of building an in-house team.";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/thank-you");
  };

  return (
    <section className="relative w-full pt-8 pb-14 lg:pt-14 lg:pb-24 overflow-hidden bg-surface">
      {/* Ambient Radial Glow with Light Logo Colors */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-r from-[#4ecdc4]/20 via-[#fbbf24]/15 to-[#38bdf8]/20 blur-3xl pointer-events-none -z-10 rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Visual Banner Strip + Crisp Copy */}
          <div className="lg:col-span-6 flex flex-col items-start gap-4 z-10">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-teal-50/80 border border-teal-200/70 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ecdc4] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0d9488]" />
              </span>
              <span className="font-label-eyebrow text-label-eyebrow tracking-widest text-[#0f766e] uppercase font-bold">
                {eyebrow}
              </span>
            </div>

            <h1 className="text-[28px] sm:text-4xl lg:text-[44px] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              {headline}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0d9488] via-[#0284c7] to-[#d97706]">
                {highlight}
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] leading-relaxed text-slate-600 max-w-xl">
              {description}
            </p>

            {/* Visual Client Work Banner Images in Hero */}
            <div className="grid grid-cols-3 gap-2.5 w-full pt-1">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <Image
                  src="/case-studies/valet-car-wash/valet-hero.png"
                  alt="Valet Car Wash marketing showcase"
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 640px) 32vw, 220px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <Image
                  src="/case-studies/two-boys-and-a-toolkit/drive/2b1t-pressure-washing.webp"
                  alt="Two Boys and a Toolkit service showcase"
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 640px) 32vw, 220px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <Image
                  src="/case-studies/valet-quick-lube/drive/valet-chatham-03.jpg"
                  alt="Valet Quick Lube local storefront showcase"
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 640px) 32vw, 220px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-teal-50/70 border border-slate-200 hover:border-teal-300 text-slate-800 font-bold text-xs sm:text-sm shadow-sm transition-all"
              >
                <span>Explore Case Studies</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>

            {/* Compact Trust Badges */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 pt-2 text-on-surface-variant">
              {HERO_TRUST_ITEMS.map((item) => (
                <div key={item.label} className="flex items-center gap-1.5 text-xs font-semibold">
                  <span
                    className="material-symbols-outlined text-[16px] material-symbols-filled"
                    style={{ color: item.color }}
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Fillable Quick Consultation Form (Top Section) */}
          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-2 bg-gradient-to-tr from-[#4ecdc4]/20 via-amber-100/25 to-sky-100/30 rounded-[2rem] blur-2xl -z-10" />

            <div className="rounded-3xl border border-slate-200 bg-white shadow-xl p-6 sm:p-8">
              <div className="mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-[#0d9488] text-[11px] font-bold uppercase tracking-wider border border-teal-200/70">
                  Free Discovery Call
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
                  Get a Practical Marketing Plan
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Tell us what you need—we&apos;ll reply within 1 business day.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5" id="hero-lead-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="hero-name" className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      id="hero-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0d9488] outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="hero-phone" className="block text-xs font-bold text-slate-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="hero-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (416) ..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0d9488] outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="hero-email" className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    id="hero-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.ca"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0d9488] outline-none text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="hero-service" className="block text-xs font-bold text-slate-700 mb-1">
                    What do you need help with?
                  </label>
                  <select
                    id="hero-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0d9488] outline-none text-sm"
                  >
                    <option value="Website Design & Management">Website Design &amp; Management</option>
                    <option value="Social Media Management">Social Media Management</option>
                    <option value="Google Ads & Meta Ads">Google Ads &amp; Meta Ads</option>
                    <option value="Google Business Profile / Local SEO">Google Business Profile / Local SEO</option>
                    <option value="Branding & Content Creation">Branding &amp; Content Creation</option>
                    <option value="Full Outsourced Marketing">Full Outsourced Marketing</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all"
                >
                  <span>Book My Free Strategy Call</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
