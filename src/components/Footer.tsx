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
    <footer className="border-t border-slate-200 bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Official ProMedia Identity */}
          <div className="md:col-span-5">
            <Image
              src={COMPANY_INFO.logo}
              alt="ProMedia Official Logo"
              width={132}
              height={48}
              className="h-11 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-600">
              {locale === "ar"
                ? "بروميديا للإنتاج الإعلامي — شريكك الإعلاني والإبداعي والإنتاجي لبناء حضور تجاري مؤثر عبر مصر والخليج وأوروبا."
                : "ProMedia Production House — a commercial production, advertising, and creator partnership agency operating across Egypt, the GCC, and Europe."}
            </p>
          </div>

          {/* Official Portals */}
          <div className="md:col-span-3">
            <p className="text-xs font-extrabold tracking-[0.14em] text-slate-950 uppercase">
              {locale === "ar" ? "الروابط الرسمية" : "Official Portals"}
            </p>
            <ul className="mt-4 space-y-2.5 text-xs font-semibold text-slate-600">
              <li>
                <a
                  href={COMPANY_INFO.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#E24A4A]"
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
                  className="inline-flex items-center gap-1 hover:text-[#E24A4A]"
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
                  className="inline-flex items-center gap-1 hover:text-[#E24A4A]"
                >
                  <span>ProMedia Vimeo</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Verified Channels */}
          <div className="md:col-span-4">
            <p className="text-xs font-extrabold tracking-[0.14em] text-slate-950 uppercase">
              {locale === "ar" ? "المنصات الرسمية" : "Verified Channels"}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SOCIAL_ACCOUNTS.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#E24A4A] hover:text-[#E24A4A]"
                >
                  {s.platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} ProMedia Production House.{" "}
            {locale === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </p>
          <p className="font-medium">{t(COMPANY_INFO.bases)}</p>
        </div>
      </div>
    </footer>
  );
}
