"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { NAV_ITEMS, BRAND } from "@/lib/constants";
import MobileMenu from "@/components/MobileMenu";
import { useCmsSettings } from "@/components/CmsContext";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const cms = useCmsSettings();
  const logoSrc = cms?.headerLogo || BRAND.headerLogo;
  const logoAlt = cms?.headerLogoAlt || "Step Up Marketing Logo";
  const brandName = cms?.brandName || BRAND.name;
  const navItems = cms?.navItems?.length ? cms.navItems : NAV_ITEMS;
  const phoneTel = cms?.phoneTel || BRAND.phoneTel;
  const ctaText = cms?.headerCtaText || "Let's Talk";
  const ctaHref = cms?.headerCtaHref || "/contact";
  const showAnnouncement = Boolean(cms?.announcementEnabled && cms?.announcementText);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        {showAnnouncement && (
          <div className="w-full bg-slate-900 text-white text-xs font-semibold py-2 px-4 text-center">
            <Link href={cms?.announcementLink || "/contact"} className="hover:underline inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ecdc4]" />
              <span>{cms?.announcementText}</span>
            </Link>
          </div>
        )}
        <div className="h-20 max-w-[1440px] mx-auto px-margin-mobile lg:px-margin flex items-center justify-between gap-gutter">
          {/* Logo & Brand Mark */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group py-1" aria-label="Step Up Marketing Home">
            <div className="relative h-9 w-24 sm:h-10 sm:w-28 md:h-11 md:w-32 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]">
              <Image
                src={logoSrc}
                alt={logoAlt}
                fill
                sizes="(max-width: 640px) 100px, 130px"
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-space-md" aria-label="Main Navigation">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-space-sm shrink-0">
            {/* Quick Call Action for Mobile App feel */}
            <a
              href={`tel:${phoneTel}`}
              className="sm:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-50 text-[#0d9488] border border-teal-200/70 text-xs font-bold active:scale-95 transition-transform shadow-xs"
              aria-label={`Call ${brandName}`}
            >
              <span className="material-symbols-outlined text-[16px]">call</span>
              <span>Call</span>
            </a>

            {/* Desktop CTA Button */}
            <Link
              href={ctaHref}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-slate-900 hover:bg-slate-800 text-white font-label-lg text-label-lg px-6 py-2.5 shadow-md hover:shadow-lg transition-all font-bold"
            >
              {ctaText}
            </Link>

            {/* Hamburger Button for Mobile/Tablet */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className="material-symbols-outlined text-[24px]">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
