"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";
import { SOCIAL_ACCOUNTS } from "@/data/socials";
import { SocialPlatformIcon, PLATFORM_BRAND_COLOR } from "./SocialBrandIcons";

function AnimatedCounter({
  target,
  suffix,
  displayAr,
  locale,
}: {
  target: number;
  suffix: string;
  displayAr: string;
  locale: "en" | "ar";
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const duration = 950;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.max(1, Math.round(eased * target));
      setValue(current);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    setValue(0);
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  if (locale === "ar") {
    return (
      <span ref={ref} dir="ltr" className="inline-block">
        {value === target ? displayAr : `${value}${suffix}`}
      </span>
    );
  }

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function ImpactSection() {
  const { locale, t } = useLanguage();
  const impact = COMPANY_INFO.audienceImpact;

  return (
    <section
      id="impact"
      className="bg-white px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#0E131F] px-6 py-16 text-white shadow-2xl shadow-slate-900/15 sm:px-12 sm:py-24">
        {/* High-Contrast Statement Header */}
        <div className="grid gap-6 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.18em] text-[#FF7B7B] uppercase">
              {locale === "ar" ? "٠٤ / الانتشار الجماهيري والتأثير" : `04 / ${impact.eyebrow.en}`}
            </p>
            <h2 className="editorial-title mt-3 text-3xl font-extrabold text-white sm:text-5xl">
              {t(impact.headline)}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base lg:col-span-5">
            {t(impact.subtitle)}
          </p>
        </div>

        {/* Monumental Typographic Figures */}
        <div className="grid divide-y divide-white/10 border-b border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse">
          {impact.metrics.map((metric) => (
            <div key={metric.id} className="py-10 md:px-8 md:first:ps-0 md:last:pe-0">
              <div className="text-5xl font-black tracking-tight text-white sm:text-7xl">
                <AnimatedCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  displayAr={metric.displayAr}
                  locale={locale}
                />
              </div>
              <p className="mt-4 text-sm font-bold tracking-[0.1em] text-[#FF7B7B] uppercase">
                {t(metric.label)}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {t(metric.detail)}
              </p>
            </div>
          ))}
        </div>

        {/* Transparent Source Disclosure */}
        <div className="mt-6 flex items-start gap-2.5 text-xs text-slate-400">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7B7B]" strokeWidth={1.75} aria-hidden="true" />
          <p className="leading-relaxed">{t(impact.disclaimer)}</p>
        </div>

        {/* Official Verified Social Channels with Real App Brand Logos */}
        <div className="mt-12 pt-4">
          <p className="text-xs font-bold tracking-[0.16em] text-slate-300 uppercase">
            {locale === "ar"
              ? "الحسابات الرسمية الموثقة لبروميديا ومحمد الهجان"
              : "Verified Official Channels — ProMedia & Mohamed Elhagan"}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {SOCIAL_ACCOUNTS.map((account) => (
              <a
                key={account.id}
                href={account.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[46px] items-center gap-3 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.12]"
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:scale-105"
                  style={{ color: PLATFORM_BRAND_COLOR[account.id] || "#FFFFFF" }}
                >
                  <SocialPlatformIcon id={account.id} className="h-3.5 w-3.5" />
                </span>
                <span className="font-bold">{account.platform}</span>
                <span className="text-slate-300" dir="ltr">
                  {account.handle}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
