"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowUpRight, Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";
import { SOCIAL_ACCOUNTS } from "@/data/socials";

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
      className="bg-[#0E131F] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* High-Contrast ProMedia Navy Statement Header */}
        <div className="grid gap-6 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-extrabold tracking-[0.2em] text-[#E24A4A] uppercase">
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

        {/* Monumental Typographic Figures (Separated by Clean Vertical Rules — Not Dashboard Boxes) */}
        <div className="grid divide-y divide-white/15 border-b border-white/15 md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse">
          {impact.metrics.map((metric) => (
            <div key={metric.id} className="py-10 md:px-8 md:first:ps-0 md:last:pe-0">
              <div className="text-6xl font-black tracking-tight text-white sm:text-7xl">
                <AnimatedCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  displayAr={metric.displayAr}
                  locale={locale}
                />
              </div>
              <p className="mt-4 text-sm font-extrabold tracking-[0.12em] text-[#E24A4A] uppercase">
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
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E24A4A]" aria-hidden="true" />
          <p className="leading-relaxed">{t(impact.disclaimer)}</p>
        </div>

        {/* Official Verified Channels Strip */}
        <div className="mt-14 pt-8">
          <p className="text-xs font-extrabold tracking-[0.18em] text-slate-300 uppercase">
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
                className="group inline-flex min-h-[46px] items-center gap-2.5 border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#E24A4A] hover:bg-[#E24A4A]"
              >
                <span className="font-bold">{account.platform}</span>
                <span className="text-slate-300 group-hover:text-white/90" dir="ltr">
                  {account.handle}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-slate-400 group-hover:text-white rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
