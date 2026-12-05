"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Play, TrendingUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ELHAGAN_PROFILE } from "@/data/elhagan";
import { SOCIAL_ACCOUNTS } from "@/data/socials";
import { SocialPlatformIcon } from "./SocialBrandIcons";

const LIGHT_ICON_COLOR: Record<string, string> = {
  youtube: "#FF0000",
  instagram: "#E4405F",
  facebook: "#1877F2",
  tiktok: "#0F172A",
  linkedin: "#0A66C2",
};

/**
 * Section 02 — Introducing Mohamed Elhagan (Main Subject Spotlight)
 */
export function ElhaganHeroSection() {
  const { locale, t } = useLanguage();
  const primarySocials = SOCIAL_ACCOUNTS.filter((s) =>
    ["youtube", "instagram", "facebook", "tiktok", "linkedin"].includes(s.id)
  );

  return (
    <section
      id="mohamed"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 7 Columns: Personal Brand Identity & Reach */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-slate-100/90 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#E24A4A]" />
              <span className="text-[11px] font-bold tracking-[0.14em] text-slate-700 uppercase">
                {t(ELHAGAN_PROFILE.locations)}
              </span>
            </div>

            <h2 className="editorial-title mt-5 text-4xl font-extrabold text-slate-950 sm:text-6xl">
              <span>{t(ELHAGAN_PROFILE.name)}</span>
              <span className="font-editorial mt-2 block text-3xl font-semibold italic text-[#E24A4A] sm:text-5xl">
                {t(ELHAGAN_PROFILE.tagline)}
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t(ELHAGAN_PROFILE.bio.lead)}
            </p>

            {/* Personal Reach Highlight Callout (El Zozato inspired, soft rounded) */}
            <div className="mt-8 flex flex-col gap-4 rounded-3xl bg-[#F8FAFC] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-center gap-4">
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#E24A4A] text-white shadow-md shadow-[#E24A4A]/20">
                  <TrendingUp className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-2xl font-black text-slate-950 sm:text-3xl" dir="ltr">
                      1B+
                    </span>
                    <span className="text-xs font-bold tracking-[0.08em] text-[#E24A4A] uppercase">
                      {locale === "ar" ? "مشاهدة تراكمية مُعلنة" : "Reported Views"}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {locale === "ar"
                      ? "+3 مليون متابع · +500 مليون تفاعل · 25 برنامجًا و488+ حلقة"
                      : "3M+ Followers · 500M+ Likes · 25 Shows & 488+ Episodes"}
                  </p>
                </div>
              </div>

              <a
                href="#stats"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-800 shadow-xs transition-colors hover:text-[#E24A4A]"
              >
                <span>{locale === "ar" ? "عرض الإحصاءات" : "Full Metrics"}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" strokeWidth={1.75} />
              </a>
            </div>

            {/* Smooth Action CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#el-turkaya"
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#E24A4A] px-7 py-3 text-xs font-bold tracking-[0.1em] text-white uppercase shadow-md shadow-[#E24A4A]/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#C93B3B]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{locale === "ar" ? "شاهد أعماله وبرامجه" : "Watch His Shows"}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3 text-xs font-bold tracking-[0.1em] text-slate-900 uppercase transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50"
              >
                <span>{locale === "ar" ? "احجز تعاونًا أو رعاية" : "Book a Collaboration"}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.75} />
              </a>
            </div>

            {/* Official Social Profiles Quick Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-6">
              <span className="text-xs font-semibold text-slate-500">
                {locale === "ar" ? "حساباته الرسمية:" : "Official Profiles:"}
              </span>
              {primarySocials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.platform} ${s.handle}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100/90 transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-200/80"
                  style={{ color: LIGHT_ICON_COLOR[s.id] || "#0F172A" }}
                >
                  <SocialPlatformIcon id={s.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Authentic Dignified Studio Portrait */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-2xl shadow-slate-900/[0.08]">
              <Image
                src="/assets/mohamed-el-hagan/mohamed-elhagan-studio.jpg"
                alt={t(ELHAGAN_PROFILE.name)}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E131F]/85 via-[#0E131F]/35 to-transparent p-6 text-white">
                <p className="text-xs font-bold tracking-[0.14em] text-[#FF8080] uppercase">
                  {locale === "ar" ? "إعلامي · مخرج · صانع محتوى" : "MEDIA PERSONALITY · DIRECTOR"}
                </p>
                <p className="mt-1 text-lg font-extrabold">{t(ELHAGAN_PROFILE.name)}</p>
                <p className="mt-0.5 text-xs text-slate-200">
                  {locale === "ar"
                    ? "مقدّم ومبتكر برنامج التركاية وبرنامج تبسّم"
                    : "Creator & Host of El Turkaya & Tabasam"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
