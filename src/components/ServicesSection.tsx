"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICE_PILLARS } from "@/data/services";

export function ServicesSection() {
  const { locale, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SERVICE_PILLARS[activeIndex];

  return (
    <section
      id="services"
      className="bg-[#F8FAFC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid gap-6 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.18em] text-[#E24A4A] uppercase">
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
              : "From commercial advertising and cinema production to original shows and a 500+ creator network—every capability works seamlessly together."}
          </p>
        </div>

        {/* Fluid Interactive Service Explorer */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left 7 Columns: Smooth Interactive Rows */}
          <div className="space-y-3 lg:col-span-7">
            {SERVICE_PILLARS.map((pillar, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <div
                  key={pillar.id}
                  className={`rounded-3xl p-6 transition-all duration-300 ease-out sm:p-7 ${
                    isSelected
                      ? "bg-white shadow-lg shadow-slate-900/[0.04]"
                      : "bg-transparent hover:bg-white/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isSelected}
                    className="group flex w-full items-start justify-between gap-4 text-start focus-visible:outline-none"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-sm font-bold transition-colors duration-300 ${
                          isSelected ? "text-[#E24A4A]" : "text-slate-400"
                        }`}
                      >
                        {pillar.number}
                      </span>
                      <div>
                        <h3
                          className={`text-xl font-extrabold tracking-tight transition-colors duration-300 sm:text-2xl ${
                            isSelected
                              ? "text-slate-950"
                              : "text-slate-600 group-hover:text-slate-950"
                          }`}
                        >
                          {t(pillar.title)}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-slate-500">
                          {t(pillar.subtitle)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isSelected
                          ? "bg-[#E24A4A]/10 text-[#E24A4A]"
                          : "bg-slate-200/60 text-slate-500 group-hover:bg-slate-200"
                      }`}
                    >
                      <ArrowRight
                        className="h-4 w-4 rtl:rotate-180"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  {isSelected && (
                    <div className="mt-5 ps-8 sm:ps-9">
                      <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                        {t(pillar.whatWeDo)}
                      </p>

                      <p className="mt-4 rounded-2xl bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-slate-700">
                        {t(pillar.problemSolved)}
                      </p>

                      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {pillar.deliverables[locale].map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#E24A4A]"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6">
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.08em] text-[#E24A4A] uppercase transition-colors hover:text-[#C93B3B]"
                        >
                          <span>
                            {locale === "ar"
                              ? "ناقش هذه الخدمة مع فريقنا"
                              : "Discuss This Capability"}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" strokeWidth={2} />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right 5 Columns: Softly Rounded Sticky Visual Stage */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-slate-200 shadow-lg shadow-slate-900/[0.06]">
              <Image
                key={active.id}
                src={active.image}
                alt={t(active.imageAlt)}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="flex flex-wrap gap-2">
                {active.sourceServices[locale].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold text-slate-700 shadow-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="font-mono text-xs font-semibold text-slate-400">
                {active.number} / 0{SERVICE_PILLARS.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
