"use client";

import React, { useState } from "react";
import { Monitor, Smartphone, ExternalLink, Globe } from "lucide-react";

interface LiveWebsiteShowcaseProps {
  url: string;
  clientName: string;
}

export default function LiveWebsiteShowcase({
  url,
  clientName,
}: LiveWebsiteShowcaseProps) {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  return (
    <section
      id="live-website"
      className="scroll-mt-24 w-full py-14 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-teal-50/40 border-b border-slate-200/80"
    >
      <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-label-eyebrow text-label-eyebrow text-[#0d9488] uppercase tracking-widest font-bold">
              <Globe className="w-3.5 h-3.5" />
              <span>Live Website Integration</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Explore the Live {clientName} Website
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Preview the live website directly below or launch it in a new tab.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Desktop / Mobile Switcher */}
            <div className="inline-flex items-center p-1 rounded-full bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  viewport === "desktop"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport("mobile")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  viewport === "mobile"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile</span>
              </button>
            </div>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition-colors"
            >
              <span>Open Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Browser Frame */}
        <div
          className={`mx-auto transition-all duration-300 rounded-3xl border border-slate-200 bg-white shadow-2xl overflow-hidden ${
            viewport === "mobile" ? "max-w-[400px]" : "w-full"
          }`}
        >
          {/* Browser Chrome Header */}
          <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between gap-3 border-b border-slate-800">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>

            <div className="flex-1 max-w-md mx-auto px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-[11px] font-mono text-slate-300 truncate text-center">
              {url}
            </div>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors shrink-0"
              aria-label={`Open ${url} in new tab`}
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Live Iframe */}
          <div className="relative w-full bg-slate-50">
            <iframe
              src={url}
              title={`${clientName} Live Website`}
              loading="lazy"
              className={`w-full border-0 bg-white ${
                viewport === "mobile" ? "h-[640px]" : "h-[540px] sm:h-[620px]"
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
