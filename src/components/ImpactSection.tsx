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
  const inView = useInView(ref, { once: true, margin: "-60px" });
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

    const duration = 1100;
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
      className="relative border-t border-[#f4f1ea]/10 bg-[#0d0d11] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#c8a97e] uppercase">
            {locale === "ar" ? "٠٤ / الأثر الرقمي والانتشار الجماهيري" : `04 / ${impact.eyebrow.en}`}
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold leading-tight text-[#f4f1ea] sm:text-5xl">
            {t(impact.headline)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#a6a095] sm:text-base">
            {t(impact.subtitle)}
          </p>
        </div>

        {/* Monumental Reported Cumulative Metrics */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {impact.metrics.map((metric) => (
            <div
              key={metric.id}
              className="flex flex-col justify-between border border-[#f4f1ea]/10 bg-[#121217] p-7 sm:p-9"
            >
              <div className="font-display text-5xl font-semibold tracking-tight text-[#c8a97e] sm:text-6xl">
                <AnimatedCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  displayAr={metric.displayAr}
                  locale={locale}
                />
              </div>
              <div className="mt-6 border-t border-[#f4f1ea]/10 pt-4">
                <p className="text-base font-semibold tracking-[0.04em] text-[#f4f1ea]">
                  {t(metric.label)}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#a6a095]">
                  {t(metric.detail)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Transparent Disclaimer */}
        <div className="mt-6 flex items-start gap-2.5 text-xs text-[#78736a]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a97e]/80" aria-hidden="true" />
          <p>{t(impact.disclaimer)}</p>
        </div>

        {/* Verified Official Social Presence */}
        <div className="mt-14 border-t border-[#f4f1ea]/10 pt-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#f4f1ea] uppercase">
              {locale === "ar"
                ? "المنصات الرسمية الموثقة"
                : "Verified Official Channels"}
            </h3>
            <p className="text-xs text-[#78736a]">
              {locale === "ar"
                ? "روابط الحسابات الرسمية لبروميديا ومحمد الهجان"
                : "Direct links to official ProMedia & Mohamed Elhagan profiles"}
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_ACCOUNTS.map((account) => (
              <a
                key={account.id}
                href={account.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[76px] items-center justify-between gap-3 rounded-sm border border-[#f4f1ea]/10 bg-[#101015] px-4 py-3.5 transition-colors hover:border-[#c8a97e]/50 hover:bg-[#16161d]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#f4f1ea]">
                      {account.platform}
                    </span>
                    <span className="text-[10px] tracking-[0.08em] text-[#c8a97e] uppercase">
                      {account.owner === "ProMedia" ? "ProMedia" : "Official"}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[#a6a095]" dir="ltr">
                    {account.handle}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-[#78736a]">
                    {t(account.label)}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#78736a] transition-colors group-hover:text-[#c8a97e] rtl:-scale-x-100"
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
