"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Globe, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ELHAGAN_PROFILE } from "@/data/elhagan";
import { WhatsAppIcon } from "./SocialBrandIcons";

const NAV_ITEMS = [
  { id: "opening", num: "01", label: { en: "Intro", ar: "المقدمة" } },
  { id: "mohamed", num: "02", label: { en: "Mohamed", ar: "محمد الهجان" } },
  { id: "story", num: "03", label: { en: "Story", ar: "القصة" } },
  { id: "achievements", num: "04", label: { en: "Journey", ar: "المسيرة" } },
  { id: "stats", num: "05", label: { en: "Stats", ar: "الإحصاءات" } },
  { id: "el-turkaya", num: "06", label: { en: "El Turkaya", ar: "التركاية" } },
  { id: "videos", num: "07", label: { en: "Tabasam & More", ar: "تبسّم والفيديوهات" } },
  { id: "contact", num: "08", label: { en: "Collaborate", ar: "تواصل" } },
];

export function Header() {
  const { locale, toggleLocale, t } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState("opening");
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
        {/* Smooth Crimson Reading Progress Bar */}
        <div className="h-[2.5px] w-full bg-slate-100/80">
          <div
            className="h-full rounded-e-full bg-[#E24A4A] transition-[width] duration-200 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Presenting Co-Brand Lockup (ProMedia × Mohamed Elhagan) */}
          <a
            href="#opening"
            className="group flex items-center gap-3 rounded-xl focus-visible:outline-none"
            aria-label="ProMedia Presents Mohamed Elhagan"
          >
            <Image
              src={ELHAGAN_PROFILE.presentingLogo}
              alt="ProMedia Official Logo"
              width={104}
              height={38}
              className="h-8 w-auto object-contain sm:h-9"
              priority
            />
            <span className="h-5 w-px bg-slate-200" />
            <div className="flex flex-col">
              <span className="text-xs font-extrabold tracking-tight text-slate-950 transition-colors group-hover:text-[#E24A4A] sm:text-sm">
                {locale === "ar" ? "محمد الهجان" : "MOHAMED ELHAGAN"}
              </span>
              <span className="text-[10px] font-bold tracking-[0.12em] text-[#E24A4A] uppercase">
                {locale === "ar" ? "تقديم بروميديا" : "Presented by ProMedia"}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-0.5 xl:flex"
            aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-300 ease-out ${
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

          {/* Actions */}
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
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-[#E24A4A] px-5 py-2 text-xs font-bold tracking-[0.04em] text-white shadow-sm shadow-[#E24A4A]/20 transition-all duration-300 ease-out hover:bg-[#C93B3B] sm:inline-flex"
            >
              <span>{locale === "ar" ? "تعاون مع الهجان" : "Collaborate"}</span>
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

      {/* Full-Height Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[78px] bottom-0 z-40 overflow-y-auto bg-white/98 px-6 py-8 backdrop-blur-xl xl:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[50px] items-center justify-between rounded-2xl px-4 py-3 text-base font-bold text-slate-900 transition-colors duration-200 hover:bg-slate-50 hover:text-[#E24A4A]"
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
              {locale === "ar" ? "تعاون مع محمد الهجان" : "Collaborate With Mohamed"}
            </a>
            <a
              href={ELHAGAN_PROFILE.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 px-6 py-3 text-sm font-bold text-slate-800"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>WhatsApp · {ELHAGAN_PROFILE.contact.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
