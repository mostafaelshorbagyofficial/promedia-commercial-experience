"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ELHAGAN_PROFILE } from "@/data/elhagan";

/**
 * Section 03 — Mohamed's Story & Personal Brand Profile
 */
export function ElhaganStorySection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="story"
      className="bg-[#F8FAFC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Columns: Editorial B&W Portrait */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl bg-slate-200 shadow-xl shadow-slate-900/[0.06]">
              <Image
                src="/assets/mohamed-el-hagan/mohamed-elhagan-editorial-bw.jpg"
                alt={
                  locale === "ar"
                    ? "صورة فنية لمحمد الهجان"
                    : "Editorial black and white portrait of Mohamed Elhagan"
                }
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
              />
            </div>

            <blockquote className="mt-6 rounded-2xl bg-white p-5 shadow-xs">
              <p className="font-editorial text-base italic leading-relaxed text-slate-800 sm:text-lg">
                {t(ELHAGAN_PROFILE.quote)}
              </p>
              <footer className="mt-2 text-xs font-bold tracking-[0.1em] text-[#E24A4A] uppercase">
                — {t(ELHAGAN_PROFILE.name)}
              </footer>
            </blockquote>
          </div>

          {/* Right 7 Columns: Authentic Story & Verified Roles */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.18em] text-[#E24A4A] uppercase">
              {locale === "ar" ? "٠٣ / القصة والملف المهني" : "03 / HIS STORY & PROFILE"}
            </p>

            <h2 className="editorial-title mt-3 text-3xl font-extrabold text-slate-950 sm:text-5xl">
              {locale === "ar"
                ? "أكثر من عشرين عامًا بين التلفزيون والإخراج وصناعة التأثير"
                : "Two Decades Shaping Stories Across Screens & Cultures"}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>{t(ELHAGAN_PROFILE.bio.paragraph1)}</p>
              <p>{t(ELHAGAN_PROFILE.bio.paragraph2)}</p>
            </div>

            {/* Verified Roles Pill Cloud */}
            <div className="mt-8">
              <p className="text-xs font-bold tracking-[0.12em] text-slate-500 uppercase">
                {locale === "ar" ? "الأدوار والتخصصات الموثّقة" : "Verified Disciplines & Roles"}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {ELHAGAN_PROFILE.roles.map((role) => (
                  <span
                    key={role.en}
                    className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-xs"
                  >
                    {t(role)}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <a
                href={ELHAGAN_PROFILE.officialPortfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0E131F] px-6 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#E24A4A]"
              >
                <span>
                  {locale === "ar" ? "زيارة الموقع الشخصي الكامل" : "View Full Personal Portfolio"}
                </span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
