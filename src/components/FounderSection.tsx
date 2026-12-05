"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";

export function FounderSection() {
  const { locale, t } = useLanguage();
  const founder = COMPANY_INFO.founder;

  return (
    <section
      id="leadership"
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Columns: Softly Rounded Editorial Portrait */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-xl shadow-slate-900/[0.06]">
              <Image
                src="/assets/mohamed-el-hagan/mohamed-elhagan-studio.jpg"
                alt={
                  locale === "ar"
                    ? "محمد الهجان — المؤسس والرئيس التنفيذي لشركة بروميديا"
                    : "Mohamed Elhagan — Founder and CEO of ProMedia"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
              />
            </div>
            <div className="mt-5 flex items-center justify-between px-1">
              <div>
                <p className="text-sm font-extrabold text-slate-950">
                  {t(founder.name)}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  {locale === "ar"
                    ? "المؤسس والرئيس التنفيذي · بروميديا"
                    : "Founder & CEO · ProMedia"}
                </p>
              </div>
              <span className="rounded-full bg-[#E24A4A]/10 px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-[#E24A4A] uppercase">
                {locale === "ar" ? "منذ ٢٠٠٤" : "Since 2004"}
              </span>
            </div>
          </div>

          {/* Right 7 Columns: Company-Relevant Leadership Narrative */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.18em] text-[#E24A4A] uppercase">
              {locale === "ar" ? "٠٣ / القيادة الإعلامية لبروميديا" : `03 / ${founder.eyebrow.en}`}
            </p>

            <h2 className="editorial-title mt-3 text-3xl font-extrabold text-slate-950 sm:text-5xl">
              {t(founder.headline)}
            </h2>

            <p className="mt-4 text-sm font-semibold text-slate-700">
              {t(founder.role)}
            </p>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>{t(founder.summary)}</p>
              <p>{t(founder.journey)}</p>
            </div>

            {/* Soft Milestone Rows */}
            <div className="mt-8 divide-y divide-slate-100 border-t border-b border-slate-100">
              {founder.credentials.map((cred) => (
                <div
                  key={cred.period}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-950">
                      {t(cred.title)}
                    </p>
                    <p className="text-xs text-slate-500">{t(cred.location)}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#E24A4A] sm:shrink-0">
                    {cred.period}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={COMPANY_INFO.elhaganPortfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0E131F] px-6 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#E24A4A]"
              >
                <span>{t(founder.portfolioCta)}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <span className="font-mono text-xs text-slate-400">
                mohamed-elhagan.vercel.app
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
