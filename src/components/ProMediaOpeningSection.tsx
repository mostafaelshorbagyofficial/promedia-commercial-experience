"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ELHAGAN_PROFILE } from "@/data/elhagan";

/**
 * Section 01 — ProMedia Visual Opening ONLY.
 * Inspired by El Zozato's AgencyIntro opening: large centered official ProMedia logo
 * introducing Mohamed Elhagan as the main subject. Zero agency services or company pitch.
 */
export function ProMediaOpeningSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="opening"
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden bg-gradient-to-b from-white via-white to-[#F8FAFC] pt-28 pb-20"
    >
      {/* Soft Ambient Light & Subtle Light Grid */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[520px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E24A4A]/[0.045] blur-[130px]" />
      <div className="bg-grid-pattern-light pointer-events-none absolute inset-0 opacity-55" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        {/* Large Prominent Centered Official ProMedia Logo */}
        <motion.div
          initial={{ opacity: 0.01, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-10 flex w-full max-w-[340px] flex-col items-center justify-center rounded-3xl border border-slate-200/80 bg-white px-8 py-8 shadow-xl shadow-slate-900/[0.05] sm:max-w-[420px] sm:px-10 sm:py-10"
        >
          <Image
            src={ELHAGAN_PROFILE.presentingLogo}
            alt="ProMedia Official Logo"
            width={260}
            height={110}
            priority
            className="h-20 w-auto object-contain sm:h-24"
          />
        </motion.div>

        {/* Presenting Eyebrow */}
        <motion.p
          initial={{ opacity: 0.01, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          className="text-xs font-extrabold tracking-[0.28em] text-[#E24A4A] uppercase sm:text-sm"
        >
          {locale === "ar" ? "بروميديا تُقدّم" : "PROMEDIA PRESENTS"}
        </motion.p>

        {/* Monumental Subject Title: MOHAMED ELHAGAN */}
        <motion.h1
          initial={{ opacity: 0.01, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: "easeOut" }}
          className="editorial-title mt-4 text-5xl font-black text-slate-950 sm:text-7xl lg:text-[5.5rem]"
        >
          {t(ELHAGAN_PROFILE.name)}
        </motion.h1>

        {/* Personal Identity Line */}
        <motion.p
          initial={{ opacity: 0.01, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="mt-5 max-w-2xl text-base font-semibold text-slate-600 sm:text-xl"
        >
          {t(ELHAGAN_PROFILE.primaryTitle)}
        </motion.p>

        {/* Smooth Transition CTA Into Mohamed Elhagan */}
        <motion.div
          initial={{ opacity: 0.01, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href="#mohamed"
            className="inline-flex min-h-[54px] items-center gap-2.5 rounded-full bg-[#E24A4A] px-8 py-3.5 text-xs font-bold tracking-[0.1em] text-white uppercase shadow-md shadow-[#E24A4A]/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#C93B3B] hover:shadow-lg hover:shadow-[#E24A4A]/25"
          >
            <span>
              {locale === "ar" ? "تعرّف على محمد الهجان" : "Discover Mohamed Elhagan"}
            </span>
            <ArrowDown className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </a>

          <a
            href="#el-turkaya"
            className="inline-flex min-h-[54px] items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-xs font-bold tracking-[0.1em] text-slate-800 uppercase shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50"
          >
            <span>{locale === "ar" ? "شاهد برنامج التركاية" : "Watch El Turkaya"}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
