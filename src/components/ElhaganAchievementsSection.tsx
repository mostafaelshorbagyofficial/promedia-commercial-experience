"use client";

import React from "react";
import Image from "next/image";
import { GraduationCap, Briefcase } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ELHAGAN_PROFILE, COLLABORATION_LOGOS } from "@/data/elhagan";

/**
 * Section 04 — Mohamed Elhagan's Achievements, Career Journey & Collaborations
 */
export function ElhaganAchievementsSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="achievements"
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid gap-6 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.18em] text-[#E24A4A] uppercase">
              {locale === "ar" ? "٠٤ / المسيرة والإنجازات المهنية" : "04 / ACHIEVEMENTS & JOURNEY"}
            </p>
            <h2 className="editorial-title mt-3 text-3xl font-extrabold text-slate-950 sm:text-5xl">
              {locale === "ar"
                ? "مسيرة دولية موثّقة بين القاهرة وباريس وإسبانيا والخليج"
                : "A Career Built Across Egypt, Europe & the GCC"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 lg:col-span-5">
            {locale === "ar"
              ? "خبرات متراكمة في التقديم التلفزيوني والإنتاج والإخراج والتدريب الإعلامي منذ عام ٢٠٠٤."
              : "Over twenty years of broadcast hosting, creative directing, academic training, and regional brand collaborations."}
          </p>
        </div>

        {/* Career & Education Split */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Experience Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E24A4A]/10 text-[#E24A4A]">
                <Briefcase className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <h3 className="text-base font-extrabold text-slate-950">
                {locale === "ar" ? "المحطات المهنية" : "Professional Experience"}
              </h3>
            </div>

            <div className="divide-y divide-slate-100 rounded-3xl bg-[#F8FAFC] p-6 sm:p-8">
              {ELHAGAN_PROFILE.experience.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-950 sm:text-base">
                      {t(item.title)} —{" "}
                      <span className="font-semibold text-slate-700">
                        {t(item.organization)}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{t(item.location)}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#E24A4A] sm:shrink-0">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Education + Public Speaking Visual Column (5 cols) */}
          <div className="space-y-8 lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-lg shadow-slate-900/[0.05]">
              <Image
                src="/assets/mohamed-el-hagan/mohamed-elhagan-speaking.jpg"
                alt={
                  locale === "ar"
                    ? "محمد الهجان متحدثًا في ندوة إعلامية"
                    : "Mohamed Elhagan speaking at an auditorium media panel"
                }
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                  <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <h3 className="text-base font-extrabold text-slate-950">
                  {locale === "ar" ? "الخلفية الأكاديمية" : "Academic Credentials"}
                </h3>
              </div>

              <div className="divide-y divide-slate-100 rounded-3xl bg-[#F8FAFC] p-6">
                {ELHAGAN_PROFILE.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-950">{t(edu.title)}</p>
                      <p className="text-xs text-slate-500">
                        {t(edu.organization)} · {t(edu.location)}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-500 sm:shrink-0">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Notable Collaborations & Media Networks */}
        <div className="mt-20 border-t border-slate-100 pt-14">
          <p className="text-center text-xs font-bold tracking-[0.18em] text-slate-500 uppercase">
            {locale === "ar"
              ? "قنوات وعلامات تجارية ومؤسسات تعاون معها عبر مسيرته"
              : "Selected Networks, Brands & Institutions Across His Career"}
          </p>

          <div className="mt-9 grid grid-cols-3 items-center gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-6">
            {COLLABORATION_LOGOS.map((brand) => (
              <div
                key={brand.name}
                className="flex h-14 items-center justify-center px-3 opacity-75 grayscale transition-all duration-300 ease-out hover:opacity-100 hover:grayscale-0"
              >
                <Image
                  src={brand.src}
                  alt={brand.name}
                  width={120}
                  height={48}
                  loading="lazy"
                  className="max-h-11 w-auto object-contain mix-blend-multiply"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
