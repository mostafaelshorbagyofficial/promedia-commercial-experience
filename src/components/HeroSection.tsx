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
      className="relative flex min-h-[92vh] items-end overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Background Cinematic Production Photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/company/promedia-production-set.jpg"
          alt={
            locale === "ar"
              ? "استوديو التصوير متعدد الكاميرات في شركة بروميديا"
              : "ProMedia multi-camera studio production set"
          }
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/80 to-[#070709]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070709]/95 via-[#070709]/55 to-transparent rtl:bg-gradient-to-l" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-3 border border-[#c8a97e]/30 bg-[#101014]/80 px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#c8a97e]" />
            <span className="text-[11px] font-medium tracking-[0.2em] text-[#c8a97e] uppercase">
              {t(COMPANY_INFO.hero.eyebrow)}
            </span>
          </motion.div>

          {/* Monumental Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-display text-4xl leading-[1.06] font-semibold tracking-[-0.015em] text-[#f4f1ea] sm:text-6xl lg:text-[4.65rem]"
          >
            {lines.map((line, idx) => (
              <span
                key={idx}
                className={`block ${idx === 2 ? "text-[#c8a97e]" : ""}`}
              >
                {line}
              </span>
            ))}
          </motion.h1>

          {/* Supporting Commercial Copy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-[#a6a095] sm:text-lg"
          >
            {t(COMPANY_INFO.hero.subtitle)}
          </motion.p>

          {/* Dual Commercial CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#videos"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm bg-[#c8a97e] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#070709] uppercase transition-colors hover:bg-[#e2caa3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f1ea]"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>{t(COMPANY_INFO.hero.primaryCta)}</span>
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm border border-[#f4f1ea]/25 bg-[#101014]/70 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#f4f1ea] uppercase backdrop-blur-sm transition-colors hover:border-[#c8a97e] hover:text-[#c8a97e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a97e]"
            >
              <span>{t(COMPANY_INFO.hero.secondaryCta)}</span>
              <ArrowDownRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Verified Company Credentials Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34 }}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-[#f4f1ea]/12 pt-8 lg:grid-cols-4"
        >
          {COMPANY_INFO.hero.highlights.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="font-display text-2xl font-semibold text-[#f4f1ea] sm:text-3xl">
                {t(item.value)}
              </div>
              <div className="text-xs tracking-[0.08em] text-[#a6a095]">
                {t(item.label)}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
