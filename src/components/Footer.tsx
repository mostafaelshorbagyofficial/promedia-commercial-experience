"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";
import { SOCIAL_ACCOUNTS } from "@/data/socials";
import { SocialPlatformIcon, WhatsAppIcon } from "./SocialBrandIcons";

const LIGHT_BRAND_COLOR: Record<string, string> = {
  youtube: "#FF0000",
  instagram: "#E4405F",
  facebook: "#1877F2",
  tiktok: "#0F172A",
  linkedin: "#0A66C2",
  vimeo: "#1AB7EA",
  x: "#0F172A",
};

export function Footer() {
  const { locale, t } = useLanguage();

  return (
    <footer className="border-t border-slate-100 bg-white py-14">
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
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-500">
              {locale === "ar"
                ? "بروميديا للإنتاج الإعلامي — شريكك الإعلاني والإبداعي والإنتاجي لبناء حضور تجاري مؤثر عبر مصر والخليج وأوروبا."
                : "ProMedia Production House — a commercial production, advertising, and creator partnership agency operating across Egypt, the GCC, and Europe."}
            </p>
          </div>

          {/* Official Portals */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-[0.12em] text-slate-900 uppercase">
              {locale === "ar" ? "الروابط الرسمية" : "Official Portals"}
            </p>
            <ul className="mt-4 space-y-2.5 text-xs font-semibold text-slate-600">
              <li>
                <a
                  href={COMPANY_INFO.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#E24A4A]"
                >
                  <span>pro-media.net</span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.elhaganPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#E24A4A]"
                >
                  <span>
                    {locale === "ar"
                      ? "الموقع الرسمي لمحمد الهجان"
                      : "Mohamed Elhagan Portfolio"}
                  </span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#25D366]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                  <span dir="ltr">{COMPANY_INFO.contact.whatsappDisplay}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Official Social App Icons */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold tracking-[0.12em] text-slate-900 uppercase">
              {locale === "ar" ? "المنصات الرسمية" : "Official Social Channels"}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SOCIAL_ACCOUNTS.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.platform} (${s.handle})`}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-full bg-slate-100/90 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-slate-200/80 hover:text-slate-950"
                >
                  <span style={{ color: LIGHT_BRAND_COLOR[s.id] || "#0F172A" }}>
                    <SocialPlatformIcon id={s.id} className="h-3.5 w-3.5" />
                  </span>
                  <span>{s.platform}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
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
