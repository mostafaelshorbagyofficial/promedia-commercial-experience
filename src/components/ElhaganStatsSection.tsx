"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ELHAGAN_PROFILE } from "@/data/elhagan";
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

/**
 * Section 05 — Mohamed Elhagan's Social Media Statistics & Audience Reach
 */
export function ElhaganStatsSection() {
  const { locale, t } = useLanguage();
  const mohamedSocials = SOCIAL_ACCOUNTS.filter(
    (a) => a.owner === "Mohamed Elhagan"
  );

  return (
    <section id="stats" className="bg-white px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#0E131F] px-6 py-16 text-white shadow-2xl shadow-slate-900/15 sm:px-12 sm:py-24">
        {/* Header */}
        <div className="grid gap-6 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.18em] text-[#FF7B7B] uppercase">
              {locale === "ar"
                ? "٠٥ / جمهور وتأثير محمد الهجان"
                : "05 / MOHAMED ELHAGAN'S AUDIENCE & IMPACT"}
            </p>
            <h2 className="editorial-title mt-3 text-3xl font-extrabold text-white sm:text-5xl">
              {locale === "ar"
                ? "حضور رقمي يتجاوز المليار مشاهدة"
                : "A Digital Voice Reaching Millions Across the Arab World"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base lg:col-span-5">
            {locale === "ar"
              ? "أرقام تعكس علاقة حقيقية وممتدة مع الجمهور عبر يوتيوب وفيسبوك وإنستغرام وتيك توك ولينكدإن."
              : "Built on twenty years of authentic storytelling across YouTube, Facebook, Instagram, TikTok, and LinkedIn."}
          </p>
        </div>

        {/* Monumental Metrics Belonging to Mohamed Elhagan */}
        <div className="grid divide-y divide-white/10 border-b border-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0 rtl:lg:divide-x-reverse">
          {ELHAGAN_PROFILE.stats.map((metric) => (
            <div key={metric.id} className="py-9 lg:px-7 lg:first:ps-0 lg:last:pe-0">
              <div className="text-5xl font-black tracking-tight text-white sm:text-6xl">
                <AnimatedCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  displayAr={metric.displayAr}
                  locale={locale}
                />
              </div>
              <p className="mt-3.5 text-xs font-bold tracking-[0.1em] text-[#FF7B7B] uppercase">
                {t(metric.label)}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {t(metric.detail)}
              </p>
            </div>
          ))}
        </div>

        {/* Source Disclosure */}
        <div className="mt-6 flex items-start gap-2.5 text-xs text-slate-400">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7B7B]" strokeWidth={1.75} aria-hidden="true" />
          <p className="leading-relaxed">{t(ELHAGAN_PROFILE.statsDisclaimer)}</p>
        </div>

        {/* Mohamed Elhagan's Official Social Media Channels with Official Brand Icons */}
        <div className="mt-12 pt-4">
          <p className="text-xs font-bold tracking-[0.16em] text-slate-300 uppercase">
            {locale === "ar"
              ? "حسابات محمد الهجان الرسمية"
              : "Mohamed Elhagan's Official Social Profiles"}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {mohamedSocials.map((account) => (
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
