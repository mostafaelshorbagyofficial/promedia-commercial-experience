"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";
import { SOCIAL_ACCOUNTS } from "@/data/socials";

export function Footer() {
  const { locale, t } = useLanguage();

  return (
    <footer className="border-t border-[#f4f1ea]/10 bg-[#050507] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-sm border border-[#c8a97e]/30 bg-[#101014] p-1">
                <Image
                  src={COMPANY_INFO.logo}
                  alt="ProMedia Logo"
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[0.22em] text-[#f4f1ea] uppercase">
                  {locale === "ar" ? "بروميديا" : "PROMEDIA"}
                </p>
                <p className="text-[10px] tracking-[0.18em] text-[#c8a97e] uppercase">
                  {t(COMPANY_INFO.tagline)}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#a6a095]">
              {locale === "ar"
                ? "شريكك الإبداعي والإنتاجي والتسويقي لبناء حضور تجاري مؤثر عبر مصر والخليج وأوروبا."
                : "A creative, production, and marketing partner for brands seeking stronger commercial presence across Egypt, the GCC, and Europe."}
            </p>
          </div>

          {/* Official Portals */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#f4f1ea] uppercase">
              {locale === "ar" ? "الروابط الرسمية" : "Official Portals"}
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#a6a095]">
              <li>
                <a
                  href={COMPANY_INFO.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#c8a97e]"
                >
                  <span>pro-media.net</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.elhaganPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#c8a97e]"
                >
                  <span>
                    {locale === "ar"
                      ? "الموقع الرسمي لمحمد الهجان"
                      : "Mohamed Elhagan Portfolio"}
                  </span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.vimeoPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#c8a97e]"
                >
                  <span>ProMedia Vimeo</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#f4f1ea] uppercase">
              {locale === "ar" ? "القنوات الرسمية" : "Verified Social Channels"}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SOCIAL_ACCOUNTS.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm border border-[#f4f1ea]/12 bg-[#0e0e13] px-3 py-1.5 text-xs text-[#c9c4ba] transition-colors hover:border-[#c8a97e]/50 hover:text-[#c8a97e]"
                >
                  {s.platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#f4f1ea]/8 pt-6 text-[11px] text-[#78736a] sm:flex-row">
          <p>
            © {new Date().getFullYear()} ProMedia Production House.{" "}
            {locale === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </p>
          <p>{t(COMPANY_INFO.bases)}</p>
        </div>
      </div>
    </footer>
  );
}
