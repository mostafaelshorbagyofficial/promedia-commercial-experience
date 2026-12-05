"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";

export function FounderSection() {
  const { locale, t } = useLanguage();
  const founder = COMPANY_INFO.founder;

  return (
    <section
      id="leadership"
      className="relative border-t border-[#f4f1ea]/10 bg-[#070709] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Official Editorial Photography */}
          <motion.div
            initial={{ opacity: 0.01, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-[#c8a97e]/25 bg-[#121217]">
                <Image
                  src="/assets/mohamed-el-hagan/mohamed-elhagan-editorial-bw.jpg"
                  alt={
                    locale === "ar"
                      ? "محمد الهجان — المؤسس والرئيس التنفيذي لشركة بروميديا"
                      : "Mohamed Elhagan — Founder and CEO of ProMedia"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3.5 border border-[#f4f1ea]/15 bg-[#070709]/85 p-3.5 backdrop-blur-md">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#c8a97e]/50">
                    <Image
                      src="/assets/mohamed-el-hagan/mohamed-elhagan-portrait.jpg"
                      alt="Mohamed Elhagan"
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#f4f1ea]">
                      {t(founder.name)}
                    </p>
                    <p className="truncate text-xs text-[#c8a97e]">
                      {locale === "ar"
                        ? "القاهرة · باريس · منذ ٢٠٠٤"
                        : "Cairo · Paris · Since 2004"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Leadership & Commercial Background */}
          <motion.div
            initial={{ opacity: 0.01, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.35, delay: 0.06 }}
            className="lg:col-span-7"
          >
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#c8a97e] uppercase">
              {locale === "ar" ? "٠٣ / القيادة الإعلامية والإبداعية" : `03 / ${founder.eyebrow.en}`}
            </p>

            <h2 className="font-display mt-3 text-3xl font-semibold leading-[1.1] text-[#f4f1ea] sm:text-5xl">
              {t(founder.headline)}
            </h2>

            <p className="mt-4 text-sm font-medium tracking-[0.06em] text-[#c8a97e]">
              {t(founder.role)}
            </p>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#c9c4ba] sm:text-base">
              <p>{t(founder.summary)}</p>
              <p className="text-[#a6a095]">{t(founder.journey)}</p>
            </div>

            {/* Verified Career Milestones */}
            <div className="mt-8 space-y-3 border-t border-[#f4f1ea]/10 pt-7">
              {founder.credentials.map((cred) => (
                <div
                  key={cred.period}
                  className="flex flex-col gap-1 border-b border-[#f4f1ea]/8 pb-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-2.5">
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a97e]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-medium text-[#f4f1ea]">
                        {t(cred.title)}
                      </p>
                      <p className="text-xs text-[#78736a]">{t(cred.location)}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium tracking-[0.12em] text-[#c8a97e] sm:shrink-0">
                    {cred.period}
                  </span>
                </div>
              ))}
            </div>

            {/* Official Personal Portfolio CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={COMPANY_INFO.elhaganPortfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm border border-[#c8a97e] bg-[#c8a97e]/10 px-6 py-3 text-xs font-semibold tracking-[0.15em] text-[#f4f1ea] uppercase transition-colors hover:bg-[#c8a97e] hover:text-[#070709]"
              >
                <span>{t(founder.portfolioCta)}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <span className="text-xs text-[#78736a]">
                mohamed-elhagan.vercel.app
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
