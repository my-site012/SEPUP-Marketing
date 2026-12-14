"use client";

import React from "react";
import { BRAND, SERVICE_AREAS } from "@/lib/constants";
import ContactForm from "@/components/ContactForm";
import { useCmsSettings } from "@/components/CmsContext";

export default function ContactSection() {
  const cms = useCmsSettings();
  const heading = cms?.contactHeading || "Let's Talk About Your Business.";
  const description =
    cms?.contactDescription ||
    "Whether you need a full marketing strategy, a new website, or ongoing hands-on management, we're here to help you scale with confidence.";
  const phoneTel = cms?.phoneTel || BRAND.phoneTel;
  const phoneDisplay = cms?.phoneDisplay || BRAND.phoneDisplay;
  const email = cms?.email || BRAND.email;
  const address = cms?.address || BRAND.address;
  const hours = cms?.hours || BRAND.hours;
  const whatsappLink = cms?.whatsappLink || BRAND.whatsappLink;
  return (
    <section className="w-full py-space-2xl bg-slate-50" id="contact">
      <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
          {/* Left Column: Contact Information & Canadian Hub */}
          <div className="lg:col-span-5 flex flex-col gap-space-sm">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 text-[#0d9488] font-label-eyebrow text-xs uppercase font-bold tracking-widest mb-2">
                Get In Touch
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-on-surface tracking-tight leading-snug">
                {heading}
              </h2>
              <p className="font-body-lead text-body-lead text-on-surface-variant mt-2">
                {description}
              </p>
            </div>

            {/* Direct Contacts */}
            <div className="flex flex-col gap-3 pt-1">
              {/* Phone Line */}
              <a
                className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-teal-500/15 shadow-sm hover:shadow-md transition-all group"
                href={`tel:${phoneTel}`}
              >
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0d9488] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    call
                  </span>
                </div>
                <div>
                  <p className="font-label-eyebrow text-[11px] text-on-surface-variant uppercase font-semibold">
                    Direct Phone Line (Canada)
                  </p>
                  <p className="font-headline-sm text-[16px] text-on-surface font-semibold group-hover:text-[#0d9488] transition-colors">
                    {phoneDisplay}
                  </p>
                </div>
              </a>

              {/* WhatsApp Direct Line */}
              <a
                className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#25D366]/30 shadow-sm hover:shadow-md transition-all group"
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="w-12 h-12 rounded-xl bg-[#dcfce7] text-[#16a34a] flex items-center justify-center shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 448 512"
                    className="w-5 h-5 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                  </svg>
                </div>
                <div>
                  <p className="font-label-eyebrow text-[11px] text-on-surface-variant uppercase font-semibold">
                    WhatsApp Chat
                  </p>
                  <p className="font-headline-sm text-[16px] text-on-surface font-semibold group-hover:text-[#16a34a] transition-colors">
                    {phoneDisplay} (Quick Response)
                  </p>
                </div>
              </a>

              {/* Email Line */}
              <a
                className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#4ecdc4]/20 shadow-sm hover:shadow-md transition-all group"
                href={`mailto:${email}`}
              >
                <div className="w-12 h-12 rounded-xl bg-[#ccfbf1] text-[#0d9488] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    mail
                  </span>
                </div>
                <div>
                  <p className="font-label-eyebrow text-[11px] text-on-surface-variant uppercase font-semibold">
                    Official Email
                  </p>
                  <p className="font-headline-sm text-[16px] text-on-surface font-semibold group-hover:text-[#0d9488] transition-colors">
                    {email}
                  </p>
                </div>
              </a>

              {/* Physical Office Address */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-slate-100 text-on-surface flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[22px] text-primary" aria-hidden="true">
                    location_city
                  </span>
                </div>
                <div>
                  <p className="font-label-eyebrow text-[11px] text-on-surface-variant uppercase font-semibold">
                    Business Address
                  </p>
                  <p className="font-body-md text-[14px] text-on-surface font-medium leading-relaxed">
                    {address}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px] text-slate-400">schedule</span>
                    <span>Business Hours: {hours}</span>
                  </p>
                </div>
              </div>

              {/* Google Map Card */}
              <div className="rounded-2xl overflow-hidden border border-teal-500/20 shadow-md bg-white">
                <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-[#0d9488]">location_on</span>
                    <span className="font-label-md text-xs font-bold text-on-surface">Mississauga Headquarters</span>
                  </div>
                  <a
                    href={BRAND.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#0d9488] hover:bg-teal-50 transition-colors shadow-2xs"
                  >
                    <span>View on Google Maps</span>
                    <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                  </a>
                </div>
                <div className="relative w-full h-[200px]">
                  <iframe
                    title="Step Up Marketing Office Location Mississauga"
                    src="https://maps.google.com/maps?q=3504+Hurontario+St,+Mississauga,+ON+L5B+0B9,+Canada&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>

            {/* Service Areas Summary */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <h3 className="font-label-md text-xs text-on-surface font-bold uppercase tracking-wider">
                Service Areas &amp; Locations
              </h3>
              <div className="space-y-2 text-xs text-slate-600">
                <div>
                  <p className="font-bold text-slate-900 mb-1">Local Focus (In-Person / On-Site Shoots):</p>
                  <p>Mississauga, Toronto, Brampton, Oakville, Milton, Vaughan, Markham &amp; the Greater Toronto Area (GTA).</p>
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <p className="font-bold text-slate-900 mb-1">Across Canada (Online &amp; Remote):</p>
                  <p>Remote strategy, web development, SEO, and paid ad management across Ontario, British Columbia, Alberta, and Canada-wide.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Consultation Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
