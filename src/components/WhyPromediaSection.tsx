"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";

export function WhyPromediaSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="why-promedia"
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 5 Columns: Sticky Editorial Value Statement */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.18em] text-[#E24A4A] uppercase">
              {locale === "ar" ? "٠٧ / لماذا بروميديا" : "07 / WHY PROMEDIA"}
            </p>
            <h2 className="editorial-title mt-3 text-3xl font-extrabold text-slate-950 sm:text-5xl">
              {locale === "ar"
                ? "مبنية للعلامات التجارية التي تبحث عن أثر حقيقي لا مجرد محتوى عابر."
                : "Built for Brands That Demand Real Commercial Presence."}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {locale === "ar"
                ? "نجمع بين استوديو إنتاج متكامل، وخبرة تلفزيونية وإعلانية إقليمية، وشبكة مؤثرين فاعلة — لنختصر الطريق بين الفكرة والسوق."
                : "By uniting an in-house production house, two decades of broadcast direction, and a managed 500+ creator network, ProMedia removes the gap between great creative and real audience reach."}
            </p>
          </div>

          {/* Right 7 Columns: Smooth Numbered Evidence List */}
          <div className="divide-y divide-slate-100 lg:col-span-7">
            {COMPANY_INFO.whyPromedia.map((item) => (
              <div
                key={item.number}
                className="grid gap-3 py-7 first:pt-2 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E24A4A]/10 font-mono text-xs font-bold text-[#E24A4A]">
                    {item.number}
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <h3 className="text-lg font-extrabold text-slate-950 sm:text-xl">
                    {t(item.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t(item.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
