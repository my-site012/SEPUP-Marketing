import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, ArrowRight, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    absolute: "Thank You | Step Up Marketing",
  },
  description:
    "Thank you for contacting Step Up Marketing. Our team will review your inquiry and get back to you shortly.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <>
      <Header />
      <main className="w-full pt-28 pb-24 bg-surface flex-1 flex items-center">
        <div className="max-w-3xl mx-auto px-margin-mobile lg:px-margin w-full">
          <div className="rounded-3xl bg-gradient-to-br from-white via-teal-50/40 to-sky-50/40 border border-slate-200 shadow-xl p-8 sm:p-12 text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 text-[#0d9488] text-xs font-bold uppercase tracking-wider border border-teal-200/70">
                Inquiry Received
              </span>
              <h1 className="font-headline-xl text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Thank You! We&apos;ve Got Your Message.
              </h1>
              <p className="text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
                We appreciate you reaching out to Step Up Marketing. Garvita or a member of our team will review your details and follow up within 1 business day.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-colors"
              >
                <span>Explore Our Case Studies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={BRAND.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-teal-50 text-slate-800 border border-slate-200 font-bold text-sm shadow-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#16a34a]" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
