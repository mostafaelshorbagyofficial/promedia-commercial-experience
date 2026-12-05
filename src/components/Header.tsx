"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Globe, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";

const NAV_ITEMS = [
  { id: "top", num: "01", label: { en: "ProMedia", ar: "بروميديا" } },
  { id: "services", num: "02", label: { en: "Capabilities", ar: "الخدمات" } },
  { id: "leadership", num: "03", label: { en: "Leadership", ar: "القيادة" } },
  { id: "impact", num: "04", label: { en: "Impact", ar: "التأثير" } },
  { id: "videos", num: "05", label: { en: "Showcase", ar: "الفيديوهات" } },
  { id: "projects", num: "06", label: { en: "Projects", ar: "المشاريع" } },
  { id: "contact", num: "07", label: { en: "Contact", ar: "تواصل" } },
];

export function Header() {
  const { locale, toggleLocale, t } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState("top");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);

      const pos = window.scrollY + 200;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= pos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-xl">
      {/* ProMedia Crimson Reading Progress Indicator */}
      <div className="h-[3px] w-full bg-slate-100">
        <div
          className="h-full bg-[#E24A4A] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official ProMedia Logo */}
        <a
          href="#top"
          className="group flex items-center gap-3.5 focus-visible:outline-none"
          aria-label="ProMedia Home"
        >
          <Image
            src={COMPANY_INFO.logo}
            alt="ProMedia Official Logo"
            width={118}
            height={44}
            className="h-10 w-auto object-contain sm:h-11"
            priority
          />
          <span className="hidden h-6 w-px bg-slate-200 sm:block" />
          <span className="hidden text-[11px] font-bold tracking-[0.16em] text-slate-500 uppercase sm:block">
            {t(COMPANY_INFO.tagline)}
          </span>
        </a>

        {/* Numbered Editorial Desktop Navigation */}
        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "text-slate-950"
                    : "text-slate-500 hover:text-slate-950"
                }`}
              >
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? "font-bold text-[#E24A4A]" : "text-slate-400"
                  }`}
                >
                  {item.num}
                </span>
                <span>{t(item.label)}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 transition-colors hover:border-slate-400 hover:bg-white"
            aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}
          >
            <Globe className="h-3.5 w-3.5 text-[#E24A4A]" aria-hidden="true" />
            <span>{locale === "en" ? "العربية" : "English"}</span>
          </button>

          <a
            href="#contact"
            className="hidden min-h-[40px] items-center gap-1.5 bg-[#E24A4A] px-4 py-2 text-xs font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#C93B3B] sm:inline-flex"
          >
            <span>{locale === "ar" ? "ابدأ حملتك" : "Work With Us"}</span>
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-slate-200 bg-slate-50 text-slate-900 xl:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Navigation Drawer (rendered outside <header> so backdrop-blur doesn't trap fixed positioning) */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[79px] bottom-0 z-40 overflow-y-auto border-t border-slate-200 bg-white px-6 py-8 xl:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[52px] items-center justify-between border-b border-slate-100 py-3 text-base font-bold text-slate-900 transition-colors hover:text-[#E24A4A]"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#E24A4A]">{item.num}</span>
                  <span>{t(item.label)}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 rtl:-scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center justify-center bg-[#E24A4A] px-5 py-3 text-sm font-bold text-white"
            >
              {t(COMPANY_INFO.hero.secondaryCta)}
            </a>
            <a
              href={COMPANY_INFO.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-center border border-slate-300 px-5 py-3 text-sm font-bold text-slate-800"
            >
              WhatsApp · {COMPANY_INFO.contact.whatsappDisplay}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
