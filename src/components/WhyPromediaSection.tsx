"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";

export function WhyPromediaSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="why-promedia"
      className="relative border-t border-[#f4f1ea]/10 bg-[#070709] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#f4f1ea]/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#c8a97e] uppercase">
              {locale === "ar" ? "٠٧ / الميزة التجارية" : "07 / WHY PROMEDIA"}
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold leading-tight text-[#f4f1ea] sm:text-5xl">
              {locale === "ar"
                ? "لماذا تختار العلامات التجارية العمل مع بروميديا"
                : "Why Ambitious Brands Partner With ProMedia"}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#a6a095]">
            {locale === "ar"
              ? "ميزة تنافسية مبنية على قدرات موثّقة تجمع بين الاستوديو والقيادة الإعلامية وقوة التأثير."
              : "A commercial advantage rooted in verified studio production, two decades of broadcast experience, and authentic regional audience trust."}
          </p>
        </div>

        <div className="mt-12 grid gap-px bg-[#f4f1ea]/10 sm:grid-cols-2 lg:grid-cols-3">
          {COMPANY_INFO.whyPromedia.map((item) => (
            <div
              key={item.number}
              className="flex flex-col justify-between bg-[#0a0a0d] p-7 sm:p-9"
            >
              <div>
                <span className="font-display text-2xl font-semibold text-[#c8a97e]">
                  {item.number}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[#f4f1ea]">
                  {t(item.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a6a095]">
                  {t(item.description)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
