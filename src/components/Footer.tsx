"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ELHAGAN_PROFILE } from "@/data/elhagan";
import { SOCIAL_ACCOUNTS } from "@/data/socials";
import { SocialPlatformIcon, WhatsAppIcon } from "./SocialBrandIcons";

const LIGHT_BRAND_COLOR: Record<string, string> = {
  youtube: "#FF0000",
  instagram: "#E4405F",
  facebook: "#1877F2",
  tiktok: "#0F172A",
  linkedin: "#0A66C2",
  x: "#0F172A",
};

export function Footer() {
  const { locale, t } = useLanguage();
  const mohamedSocials = SOCIAL_ACCOUNTS.filter(
    (a) => a.owner === "Mohamed Elhagan"
  );

  return (
    <footer className="border-t border-slate-100 bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Presenting Co-Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <Image
                src={ELHAGAN_PROFILE.presentingLogo}
                alt="ProMedia Official Logo"
                width={108}
                height={40}
                className="h-9 w-auto object-contain"
              />
              <span className="h-6 w-px bg-slate-200" />
              <div>
                <p className="text-sm font-extrabold text-slate-950">
                  {t(ELHAGAN_PROFILE.name)}
                </p>
                <p className="text-[11px] font-semibold text-[#E24A4A]">
                  {locale === "ar" ? "تقديم بروميديا" : "Presented by ProMedia"}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-500">
              {t(ELHAGAN_PROFILE.bio.lead)}
            </p>
          </div>

          {/* Direct Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-[0.12em] text-slate-900 uppercase">
              {locale === "ar" ? "روابط مباشرة" : "Direct Links"}
            </p>
            <ul className="mt-4 space-y-2.5 text-xs font-semibold text-slate-600">
              <li>
                <a
                  href={ELHAGAN_PROFILE.officialPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#E24A4A]"
                >
                  <span>
                    {locale === "ar" ? "الموقع الشخصي الرسمي" : "Official Portfolio"}
                  </span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                </a>
              </li>
              <li>
                <a
                  href={ELHAGAN_PROFILE.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#25D366]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                  <span dir="ltr">{ELHAGAN_PROFILE.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${ELHAGAN_PROFILE.contact.email}`}
                  className="transition-colors hover:text-[#E24A4A]"
                  dir="ltr"
                >
                  {ELHAGAN_PROFILE.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Official Social App Icons */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold tracking-[0.12em] text-slate-900 uppercase">
              {locale === "ar" ? "الحسابات الرسمية" : "Official Social Channels"}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {mohamedSocials.map((s) => (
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
            © {new Date().getFullYear()} {t(ELHAGAN_PROFILE.name)} ·{" "}
            {locale === "ar" ? "تقديم بروميديا" : "Presented by ProMedia"}
          </p>
          <p className="font-medium">{t(ELHAGAN_PROFILE.locations)}</p>
        </div>
      </div>
    </footer>
  );
}
