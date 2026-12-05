"use client";

import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";

export function FounderSection() {
  const { locale, t } = useLanguage();
  const founder = COMPANY_INFO.founder;

  return (
    <section
      id="leadership"
      className="border-b border-slate-200 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Columns: Dignified Editorial Portrait (Integrated inside ProMedia's Light System) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
              <Image
                src="/assets/mohamed-el-hagan/mohamed-elhagan-studio.jpg"
                alt={
                  locale === "ar"
                    ? "محمد الهجان — المؤسس والرئيس التنفيذي لشركة بروميديا"
                    : "Mohamed Elhagan — Founder and CEO of ProMedia"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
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
              <span className="text-xs font-bold tracking-[0.12em] text-[#E24A4A] uppercase">
                {locale === "ar" ? "منذ ٢٠٠٤" : "SINCE 2004"}
              </span>
            </div>
          </div>

          {/* Right 7 Columns: Company-Relevant Media Leadership Narrative */}
          <div className="lg:col-span-7">
            <p className="text-xs font-extrabold tracking-[0.2em] text-[#E24A4A] uppercase">
              {locale === "ar" ? "٠٣ / القيادة الإعلامية لبروميديا" : `03 / ${founder.eyebrow.en}`}
            </p>

            <h2 className="editorial-title mt-3 text-3xl font-extrabold text-slate-950 sm:text-5xl">
              {t(founder.headline)}
            </h2>

            <p className="mt-4 text-sm font-bold text-slate-800">
              {t(founder.role)}
            </p>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>{t(founder.summary)}</p>
              <p>{t(founder.journey)}</p>
            </div>

            {/* Clean Editorial Milestone Rows */}
            <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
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
                  <span className="font-mono text-xs font-bold text-[#E24A4A] sm:shrink-0">
                    {cred.period}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={COMPANY_INFO.elhaganPortfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#0E131F] px-6 py-3 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#E24A4A]"
              >
                <span>{t(founder.portfolioCta)}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="font-mono text-xs text-slate-500">
                mohamed-elhagan.vercel.app
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
