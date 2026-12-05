"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Globe, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";
import { WhatsAppIcon } from "./SocialBrandIcons";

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
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl transition-all duration-300">
        {/* Soft ProMedia Crimson Reading Progress Bar */}
        <div className="h-[2.5px] w-full bg-slate-100/80">
          <div
            className="h-full rounded-e-full bg-[#E24A4A] transition-[width] duration-200 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Official ProMedia Logo */}
          <a
            href="#top"
            className="group flex items-center gap-3.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E24A4A]/40"
            aria-label="ProMedia Home"
          >
            <Image
              src={COMPANY_INFO.logo}
              alt="ProMedia Official Logo"
              width={118}
              height={44}
              className="h-10 w-auto object-contain transition-opacity duration-300 group-hover:opacity-90 sm:h-11"
              priority
            />
            <span className="hidden h-5 w-px bg-slate-200 sm:block" />
            <span className="hidden text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase sm:block">
              {t(COMPANY_INFO.tagline)}
            </span>
          </a>

          {/* Fluid Pill-Soft Desktop Navigation */}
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
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-300 ease-out ${
                    isActive
                      ? "bg-slate-100/90 text-slate-950"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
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

          {/* Soft Rounded Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-50/80 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-all duration-300 ease-out hover:border-slate-300 hover:bg-white hover:text-slate-950"
              aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}
            >
              <Globe className="h-3.5 w-3.5 text-[#E24A4A]" strokeWidth={1.75} aria-hidden="true" />
              <span>{locale === "en" ? "العربية" : "English"}</span>
            </button>

            <a
              href="#contact"
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-[#E24A4A] px-5 py-2 text-xs font-bold tracking-[0.04em] text-white shadow-sm shadow-[#E24A4A]/20 transition-all duration-300 ease-out hover:bg-[#C93B3B] hover:shadow-md hover:shadow-[#E24A4A]/25 sm:inline-flex"
            >
              <span>{locale === "ar" ? "ابدأ حملتك" : "Work With Us"}</span>
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={2} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-slate-50/80 text-slate-800 transition-colors duration-200 hover:bg-slate-100 xl:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[78px] bottom-0 z-40 overflow-y-auto bg-white/98 px-6 py-8 backdrop-blur-xl xl:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[52px] items-center justify-between rounded-2xl px-4 py-3 text-base font-bold text-slate-900 transition-colors duration-200 hover:bg-slate-50 hover:text-[#E24A4A]"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#E24A4A]">{item.num}</span>
                  <span>{t(item.label)}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 rtl:-scale-x-100" strokeWidth={1.75} />
              </a>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[50px] items-center justify-center rounded-full bg-[#E24A4A] px-6 py-3 text-sm font-bold text-white shadow-sm shadow-[#E24A4A]/20"
            >
              {t(COMPANY_INFO.hero.secondaryCta)}
            </a>
            <a
              href={COMPANY_INFO.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 px-6 py-3 text-sm font-bold text-slate-800"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>WhatsApp · {COMPANY_INFO.contact.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
