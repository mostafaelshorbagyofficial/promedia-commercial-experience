"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";

export function HeroSection() {
  const { locale, t } = useLanguage();
  const lines = COMPANY_INFO.hero.headlineLines[locale];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-white pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle Light Architectural Grid (inspired by El Zozato reference) */}
      <div className="bg-grid-pattern-light pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E24A4A]" />
            <span className="text-xs font-extrabold tracking-[0.2em] text-slate-900 uppercase">
              {t(COMPANY_INFO.hero.eyebrow)}
            </span>
          </div>
          <span className="text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase">
            {t(COMPANY_INFO.bases)}
          </span>
        </div>

        {/* Asymmetrical Editorial Hero Composition */}
        <div className="mt-10 grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: Monumental Brand Typography */}
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0.01, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="editorial-title text-4xl font-extrabold text-slate-950 sm:text-6xl xl:text-[4.35rem]"
            >
              {lines.map((line, idx) => (
                <span
                  key={idx}
                  className={`block ${
                    idx === 2 ? "font-editorial italic text-[#E24A4A]" : ""
                  }`}
                >
                  {line}
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0.01, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-7 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              {t(COMPANY_INFO.hero.subtitle)}
            </motion.p>

            {/* Commercial CTAs */}
            <motion.div
              initial={{ opacity: 0.01, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a
                href="#videos"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 bg-[#E24A4A] px-8 py-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#C93B3B]"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{t(COMPANY_INFO.hero.primaryCta)}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 border border-slate-900 bg-white px-8 py-3.5 text-xs font-bold tracking-[0.14em] text-slate-950 uppercase transition-colors hover:bg-slate-950 hover:text-white"
              >
                <span>{t(COMPANY_INFO.hero.secondaryCta)}</span>
                <ArrowDownRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right 5 Columns: Full-Bleed ProMedia Studio Visual & Official Identity Mark */}
          <motion.div
            initial={{ opacity: 0.01, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <Image
                src="/assets/company/promedia-production-set.jpg"
                alt={
                  locale === "ar"
                    ? "استوديو التصوير متعدد الكاميرات في شركة بروميديا"
                    : "ProMedia Production House multi-camera studio set"
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E131F]/90 via-[#0E131F]/40 to-transparent p-5 text-white">
                <p className="text-[11px] font-bold tracking-[0.18em] text-[#E24A4A] uppercase">
                  {locale === "ar" ? "استوديو بروميديا · القاهرة" : "PROMEDIA STUDIO · CAIRO"}
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {locale === "ar"
                    ? "إنتاج إعلاني، برامج تلفزيونية ورقمية، بودكاست 4K، وحملات مؤثرين"
                    : "Commercial film, broadcast & digital shows, 4K podcasts & creator campaigns"}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Horizontal Architectural Metrics Bar (No Card Boxes) */}
        <div className="mt-14 grid grid-cols-2 gap-8 border-t border-slate-200 pt-8 lg:grid-cols-4">
          {COMPANY_INFO.hero.highlights.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                {t(item.value)}
              </div>
              <div className="text-xs font-medium text-slate-500">
                {t(item.label)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
