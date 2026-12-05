"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BRAND_PROJECTS } from "@/data/projects";
import { BRAND_LOGOS } from "@/data/company";

export function ProjectsSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="projects"
      className="border-b border-slate-200 bg-[#F8FAFC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid gap-6 border-b border-slate-200 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-extrabold tracking-[0.2em] text-[#E24A4A] uppercase">
              {locale === "ar" ? "٠٦ / مشاريع وتجارب مختارة" : "06 / SELECTED BRAND PROJECTS"}
            </p>
            <h2 className="editorial-title mt-3 text-3xl font-extrabold text-slate-950 sm:text-5xl">
              {locale === "ar"
                ? "مشاريع وبرامج ذات هوية واضحة وأثر موثّق"
                : "Distinctive Projects Inside One Commercial Ecosystem"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 lg:col-span-5">
            {locale === "ar"
              ? "لكل مشروع شخصيته البصرية وهويته الخاصة مع الحفاظ على معايير الإنتاج والإخراج الاحترافية لبروميديا."
              : "Each flagship show and regional campaign carries its own visual identity while demonstrating ProMedia's end-to-end production standards."}
          </p>
        </div>

        {/* Distinct Full-Width Editorial Project Showcases */}
        <div className="mt-14 space-y-20 lg:space-y-28">
          {BRAND_PROJECTS.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Visual Column (6 cols) */}
                <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <Image
                      src={project.image}
                      alt={t(project.imageAlt)}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-x-0 top-0 h-1"
                      style={{ backgroundColor: project.accentColor }}
                    />
                  </div>
                </div>

                {/* Narrative Column (6 cols) */}
                <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="flex flex-wrap items-center gap-4">
                    <span
                      className="font-mono text-xs font-extrabold tracking-[0.16em] uppercase"
                      style={{ color: project.accentColor }}
                    >
                      {project.number} · {t(project.category)}
                    </span>
                    {project.brandLogo && (
                      <div className="flex h-10 items-center border-s border-slate-300 ps-4">
                        <Image
                          src={project.brandLogo}
                          alt={t(project.name)}
                          width={96}
                          height={36}
                          className="h-8 w-auto object-contain"
                        />
                      </div>
                    )}
                  </div>

                  <h3 className="editorial-title mt-4 text-3xl font-extrabold text-slate-950 sm:text-4xl">
                    {t(project.name)}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {t(project.summary)}
                  </p>

                  {/* ProMedia & Mohamed Elhagan Documented Roles */}
                  <div className="mt-6 grid gap-5 border-t border-slate-200 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-[11px] font-extrabold tracking-[0.14em] text-slate-950 uppercase">
                        {locale === "ar" ? "دور بروميديا" : "ProMedia Contribution"}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {t(project.promediaRole)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold tracking-[0.14em] text-slate-950 uppercase">
                        {locale === "ar" ? "دور محمد الهجان" : "Mohamed Elhagan"}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {t(project.elhaganInvolvement)}
                      </p>
                    </div>
                  </div>

                  {/* Verified Highlights */}
                  <ul className="mt-5 space-y-2">
                    {project.highlights[locale].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs font-medium text-slate-700 sm:text-sm"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#E24A4A]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <a
                      href={project.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 bg-[#0E131F] px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#E24A4A]"
                    >
                      <span>{t(project.watchLabel)}</span>
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                    </a>
                    <a
                      href="#contact"
                      className="text-xs font-bold tracking-[0.1em] text-slate-600 underline underline-offset-4 uppercase hover:text-[#E24A4A]"
                    >
                      {locale === "ar" ? "استفسر عن مشروع مماثل" : "Inquire About Similar Work"}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Authentic Client & Network Brand Logos Wall */}
        <div className="mt-24 border-t border-slate-200 pt-14">
          <p className="text-center text-xs font-extrabold tracking-[0.2em] text-slate-500 uppercase">
            {locale === "ar"
              ? "علامات تجارية وقنوات ومؤسسات موثّقة في سجل أعمال بروميديا"
              : "Documented Brands, Networks & Institutions Across ProMedia's Portfolio"}
          </p>

          <div className="mt-9 grid grid-cols-3 items-center gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-6">
            {BRAND_LOGOS.map((brand) => (
              <div
                key={brand.name}
                className="flex h-14 items-center justify-center px-3 opacity-80 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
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
