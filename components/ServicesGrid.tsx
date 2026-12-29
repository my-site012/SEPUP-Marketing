"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { SERVICES_DATA } from "@/lib/servicesData";

export default function ServicesGrid() {
  const [openId, setOpenId] = useState<string>(SERVICES[0]?.id || "");

  return (
    <section
      className="w-full py-space-2xl bg-gradient-to-br from-teal-50/60 via-white to-amber-50/40 border-y border-slate-200/70"
      id="services"
    >
      <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Heading + Visual Showcase */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div>
              <span className="font-label-eyebrow text-label-eyebrow text-[#0d9488] uppercase tracking-widest font-bold">
                Services We Offer
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-slate-900 tracking-tight leading-snug mt-1">
                Everything Your Brand Needs To Move Forward.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                We work alongside business owners across Mississauga and the GTA to manage social media, create websites, run ads that convert, and show up where your customers are looking.
              </p>
            </div>

            {/* Relevant Service Visuals */}
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <Image
                  src="/case-studies/hazel-nails-and-spa/drive/hazel-instagram-posts.jpg"
                  alt="Social media creative design"
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 48vw, 260px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <Image
                  src="/case-studies/two-boys-and-a-toolkit/drive/2b1t-pressure-washing.webp"
                  alt="Local service marketing"
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 48vw, 260px"
                  className="object-cover"
                />
              </div>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-md transition-colors"
            >
              <span>View All 11 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right Column: Expandable Service Dropdown / Accordion List */}
          <div className="lg:col-span-7 divide-y divide-slate-200 rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
            {SERVICES.map((service) => {
              const isOpen = openId === service.id;
              const detail = SERVICES_DATA.find((d) => d.slug === service.id);
              const imgSrc =
                service.id === "social-media-management"
                  ? "/case-studies/real-estate-agent/drive/take-on-estate.jpg"
                  : detail?.heroImage;

              return (
                <div key={service.id} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : service.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50/80 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-base sm:text-lg font-bold text-slate-900">
                        {service.title}
                      </span>
                      <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0d9488] text-[10px] font-bold uppercase tracking-wider">
                        {service.badge}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#0d9488]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-slate-50/50">
                      <div className="sm:col-span-8 space-y-3">
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                          <Link
                            href={`/services/${service.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0d9488] hover:underline"
                          >
                            <span>Explore {service.shortTitle}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                          <span className="text-xs text-slate-400">&bull;</span>
                          <span className="text-xs font-semibold text-slate-600">
                            {service.pricingNote}
                          </span>
                        </div>
                      </div>
                      {imgSrc && (
                        <div className="sm:col-span-4 relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 bg-white">
                          <Image
                            src={imgSrc}
                            alt={service.title}
                            fill
                            quality={90}
                            sizes="(max-width: 640px) 100vw, 220px"
                            className="object-cover"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
