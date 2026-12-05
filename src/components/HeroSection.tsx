"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";

export function HeroSection() {
  const { locale, t } = useLanguage();
  const lines = COMPANY_INFO.hero.headlineLines[locale];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#F8FAFC] pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Soft Ambient Light & Subtle Grid */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-[#E24A4A]/[0.035] blur-[120px]" />
      <div className="bg-grid-pattern-light pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Soft Editorial Intro Pill */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-slate-100/90 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#E24A4A]" />
            <span className="text-[11px] font-bold tracking-[0.16em] text-slate-700 uppercase">
              {t(COMPANY_INFO.hero.eyebrow)}
            </span>
          </div>
          <span className="text-xs font-semibold tracking-[0.12em] text-slate-400 uppercase">
            {t(COMPANY_INFO.bases)}
          </span>
        </div>

        {/* Fluid Asymmetrical Hero Composition */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 7 Columns: Monumental Fluid Typography */}
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="editorial-title text-4xl font-extrabold text-slate-950 sm:text-6xl xl:text-[4.25rem]"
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
              initial={{ opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
              className="mt-7 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              {t(COMPANY_INFO.hero.subtitle)}
            </motion.p>

            {/* Smooth Pill CTAs */}
            <motion.div
              initial={{ opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: "easeOut" }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a
                href="#videos"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#E24A4A] px-8 py-3.5 text-xs font-bold tracking-[0.1em] text-white uppercase shadow-md shadow-[#E24A4A]/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#C93B3B] hover:shadow-lg hover:shadow-[#E24A4A]/25"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{t(COMPANY_INFO.hero.primaryCta)}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border border-slate-200 bg-white px-8 py-3.5 text-xs font-bold tracking-[0.1em] text-slate-900 uppercase shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50"
              >
                <span>{t(COMPANY_INFO.hero.secondaryCta)}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right 5 Columns: Softly Rounded Studio Visual */}
          <motion.div
            initial={{ opacity: 0.01, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-xl shadow-slate-900/[0.07]">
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
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E131F]/85 via-[#0E131F]/35 to-transparent p-6 text-white">
                <p className="text-[11px] font-bold tracking-[0.16em] text-[#FF8080] uppercase">
                  {locale === "ar" ? "استوديو بروميديا · القاهرة" : "PROMEDIA STUDIO · CAIRO"}
                </p>
                <p className="mt-1 text-sm font-medium text-white/95">
                  {locale === "ar"
                    ? "إنتاج إعلاني، برامج تلفزيونية ورقمية، بودكاست 4K، وحملات مؤثرين"
                    : "Commercial film, broadcast & digital shows, 4K podcasts & creator campaigns"}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Soft Horizontal Credentials Strip */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-slate-200/70 pt-9 lg:grid-cols-4">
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
