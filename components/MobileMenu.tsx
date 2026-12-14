"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { NAV_ITEMS, BRAND } from "@/lib/constants";
import { useCmsSettings } from "@/components/CmsContext";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const cms = useCmsSettings();
  const logoSrc = cms?.headerLogo || BRAND.headerLogo;
  const navItems = cms?.navItems?.length ? cms.navItems : NAV_ITEMS;
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation Menu">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-surface shadow-2xl p-6 flex flex-col justify-between z-10 animate-in slide-in-from-right duration-200">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-5 border-b border-teal-500/15">
            <Link href="/" onClick={onClose} className="relative h-8 w-24 shrink-0">
              <Image
                src={logoSrc}
                alt="Step Up Marketing Logo"
                fill
                sizes="100px"
                className="object-contain object-left"
              />
            </Link>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
              aria-label="Close Navigation Menu"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2 pt-6">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={`py-2 px-3 rounded-xl font-label-lg text-label-lg transition-colors ${
                  item.isActive
                    ? "bg-teal-50 text-primary font-bold"
                    : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col gap-4 pt-6 border-t border-teal-500/15">
          <a
            href={`tel:${BRAND.phoneTel}`}
            className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors py-2 px-3"
          >
            <span className="material-symbols-outlined text-[20px] text-primary">call</span>
            <span>{BRAND.phoneDisplay}</span>
          </a>
          <a
            href="#contact"
            onClick={onClose}
            className="w-full text-center rounded-full bg-gradient-to-r from-slate-900 via-slate-800 to-[#0f766e] hover:opacity-95 text-on-primary font-label-lg text-label-lg px-6 py-3 shadow-md hover:shadow-lg transition-all"
          >
            Get Free Consultation
          </a>
        </div>
      </div>
    </div>
  );
}
