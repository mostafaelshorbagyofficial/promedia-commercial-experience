"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICE_PILLARS } from "@/data/services";

export function ServicesSection() {
  const { locale, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SERVICE_PILLARS[activeIndex];

  return (
    <section
      id="services"
      className="border-b border-slate-200 bg-[#F8FAFC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="grid gap-6 border-b border-slate-200 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-extrabold tracking-[0.2em] text-[#E24A4A] uppercase">
              {locale === "ar" ? "٠٢ / قدرات وخدمات بروميديا" : "02 / CAPABILITIES & SERVICES"}
            </p>
            <h2 className="editorial-title mt-3 text-3xl font-extrabold text-slate-950 sm:text-5xl">
              {locale === "ar"
                ? "قدرات متكاملة تحوّل الأفكار إلى أثر تجاري"
                : "Integrated Capabilities Built for Commercial Scale"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base lg:col-span-5">
            {locale === "ar"
              ? "من الإعلانات الممولة والتسويق الرقمي إلى التصوير السينمائي وشبكة تضم أكثر من ٥٠٠ صانع محتوى — كل ما تحتاجه علامتك تحت سقف واحد."
              : "From commercial advertising and cinema production to original shows and a 500+ creator network—every capability works together under one roof."}
          </p>
        </div>

        {/* Asymmetrical Editorial Service Explorer (Interactive Index + Live Visual Stage — No Card Grid!) */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 7 Columns: Clean Numbered Editorial List */}
          <div className="divide-y divide-slate-200 border-b border-slate-200 lg:col-span-7">
            {SERVICE_PILLARS.map((pillar, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <div key={pillar.id} className="py-7 first:pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isSelected}
                    className="group flex w-full items-start justify-between gap-4 text-start focus-visible:outline-none"
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono text-sm font-extrabold ${
                          isSelected ? "text-[#E24A4A]" : "text-slate-400"
                        }`}
                      >
                        {pillar.number}
                      </span>
                      <div>
                        <h3
                          className={`text-2xl font-extrabold tracking-tight transition-colors sm:text-3xl ${
                            isSelected
                              ? "text-slate-950"
                              : "text-slate-500 group-hover:text-slate-950"
                          }`}
                        >
                          {t(pillar.title)}
                        </h3>
                        <p className="mt-1 text-xs font-semibold tracking-[0.08em] text-slate-500 uppercase">
                          {t(pillar.subtitle)}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`mt-1.5 h-5 w-5 shrink-0 transition-transform rtl:-scale-x-100 ${
                        isSelected
                          ? "text-[#E24A4A]"
                          : "text-slate-400 group-hover:text-slate-900"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isSelected && (
                    <div className="mt-5 ps-9 sm:ps-10">
                      <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                        {t(pillar.whatWeDo)}
                      </p>

                      <p className="mt-4 border-s-2 border-[#E24A4A] ps-4 text-sm font-medium text-slate-800">
                        {t(pillar.problemSolved)}
                      </p>

                      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {pillar.deliverables[locale].map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#E24A4A]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6">
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.14em] text-[#E24A4A] uppercase hover:text-[#C93B3B]"
                        >
                          <span>
                            {locale === "ar"
                              ? "ناقش هذه الخدمة مع فريقنا"
                              : "Discuss This Capability"}
                          </span>
                          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right 5 Columns: Sticky Full-Bleed Visual Evidence Stage */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
              <Image
                key={active.id}
                src={active.image}
                alt={t(active.imageAlt)}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <div className="flex flex-wrap gap-2">
                {active.sourceServices[locale].map((tag) => (
                  <span
                    key={tag}
                    className="bg-slate-200/80 px-2.5 py-1 text-[11px] font-bold text-slate-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="font-mono text-xs font-bold text-slate-400">
                {active.number} / 0{SERVICE_PILLARS.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
