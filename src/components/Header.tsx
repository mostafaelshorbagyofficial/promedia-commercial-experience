"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Globe, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";

const NAV_ITEMS = [
  { href: "#services", label: { en: "Services", ar: "خدماتنا" } },
  { href: "#leadership", label: { en: "Leadership", ar: "القيادة" } },
  { href: "#impact", label: { en: "Impact", ar: "التأثير" } },
  { href: "#videos", label: { en: "Showcase", ar: "الفيديوهات" } },
  { href: "#projects", label: { en: "Projects", ar: "المشاريع" } },
  { href: "#contact", label: { en: "Contact", ar: "تواصل معنا" } },
];

export function Header() {
  const { locale, toggleLocale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#f4f1ea]/10 bg-[#070709]/90 backdrop-blur-md"
          : "bg-gradient-to-b from-[#070709]/90 via-[#070709]/50 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official ProMedia Brand Lockup */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a97e]"
          aria-label="ProMedia Home"
        >
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-[#c8a97e]/30 bg-[#101014] p-1">
            <Image
              src={COMPANY_INFO.logo}
              alt="ProMedia Official Logo"
              width={36}
              height={36}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-[0.22em] text-[#f4f1ea] uppercase">
              {locale === "ar" ? "بروميديا" : "PROMEDIA"}
            </span>
            <span className="text-[10px] tracking-[0.18em] text-[#c8a97e] uppercase">
              {t(COMPANY_INFO.tagline)}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-[0.14em] text-[#a6a095] uppercase transition-colors hover:text-[#f4f1ea] focus-visible:outline-none focus-visible:text-[#c8a97e]"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#f4f1ea]/15 bg-[#101014]/80 px-3 py-1.5 text-xs font-medium text-[#f4f1ea] transition-colors hover:border-[#c8a97e]/60 hover:text-[#c8a97e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a97e]"
            aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}
          >
            <Globe className="h-3.5 w-3.5 text-[#c8a97e]" aria-hidden="true" />
            <span>{locale === "en" ? "العربية" : "EN"}</span>
          </button>

          <a
            href="#contact"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-sm bg-[#c8a97e] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#070709] uppercase transition-colors hover:bg-[#e2caa3] sm:inline-flex"
          >
            <span>{locale === "ar" ? "ابدأ حملتك" : "Start a Campaign"}</span>
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#f4f1ea]/15 bg-[#101014]/90 text-[#f4f1ea] lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto border-t border-[#f4f1ea]/10 bg-[#070709]/98 px-6 py-8 backdrop-blur-lg lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between border-b border-[#f4f1ea]/10 py-3 text-base font-medium text-[#f4f1ea] transition-colors hover:text-[#c8a97e]"
              >
                <span>{t(item.label)}</span>
                <ArrowUpRight className="h-4 w-4 text-[#c8a97e] rtl:-scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#c8a97e] px-5 py-3 text-sm font-semibold tracking-[0.1em] text-[#070709] uppercase"
            >
              {t(COMPANY_INFO.hero.secondaryCta)}
            </a>
            <a
              href={COMPANY_INFO.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-center rounded-sm border border-[#c8a97e]/40 px-5 py-3 text-sm font-medium text-[#f4f1ea]"
            >
              WhatsApp · {COMPANY_INFO.contact.whatsappDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
