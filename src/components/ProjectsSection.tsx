"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BRAND_PROJECTS } from "@/data/projects";
import { COMPANY_INFO } from "@/data/company";

export function ProjectsSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="projects"
      className="relative border-t border-[#f4f1ea]/10 bg-[#0b0b0e] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#c8a97e] uppercase">
            {locale === "ar" ? "٠٦ / مشاريع وتجارب علامات تجارية مختارة" : "06 / SELECTED BRAND PROJECTS"}
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold leading-tight text-[#f4f1ea] sm:text-5xl">
            {locale === "ar"
              ? "أعمال موثّقة تجمع بين قوة الإنتاج وحضور الجمهور"
              : "Documented Commercial & Editorial Experiences"}
          </h2>
        </div>

        {/* Editorial Project Rows */}
        <div className="mt-14 space-y-16 lg:space-y-24">
          {BRAND_PROJECTS.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0.01, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35 }}
                className="grid items-center gap-8 border-t border-[#f4f1ea]/10 pt-12 lg:grid-cols-12 lg:gap-12"
              >
                {/* Visual Composition */}
                <div
                  className={`lg:col-span-6 ${reverse ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-[#f4f1ea]/12 bg-[#14141a]">
                    <Image
                      src={project.image}
                      alt={t(project.imageAlt)}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/70 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 border border-[#c8a97e]/45 bg-[#070709]/85 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#c8a97e] uppercase backdrop-blur-sm">
                      {project.number} · {t(project.category)}
                    </span>
                  </div>
                </div>

                {/* Editorial Details */}
                <div
                  className={`lg:col-span-6 ${reverse ? "lg:order-1" : "lg:order-2"}`}
                >
                  <h3 className="font-display text-3xl font-semibold text-[#f4f1ea] sm:text-4xl">
                    {t(project.name)}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#d7d2c8] sm:text-base">
                    {t(project.summary)}
                  </p>

                  {/* Documented Contribution Split */}
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="border border-[#f4f1ea]/10 bg-[#121217] p-4">
                      <p className="text-[10px] font-semibold tracking-[0.16em] text-[#c8a97e] uppercase">
                        {locale === "ar" ? "دور بروميديا" : "ProMedia Contribution"}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#a6a095]">
                        {t(project.promediaRole)}
                      </p>
                    </div>
                    <div className="border border-[#f4f1ea]/10 bg-[#121217] p-4">
                      <p className="text-[10px] font-semibold tracking-[0.16em] text-[#c8a97e] uppercase">
                        {locale === "ar" ? "دور محمد الهجان" : "Mohamed Elhagan"}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#a6a095]">
                        {t(project.elhaganInvolvement)}
                      </p>
                    </div>
                  </div>

                  {/* Verified Highlights */}
                  <ul className="mt-5 space-y-2">
                    {project.highlights[locale].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs text-[#e6e1d7] sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a97e]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href={project.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#c8a97e]/50 bg-[#c8a97e]/10 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#f4f1ea] uppercase transition-colors hover:bg-[#c8a97e] hover:text-[#070709]"
                    >
                      <span>{t(project.watchLabel)}</span>
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                    </a>
                    <a
                      href="#contact"
                      className="text-xs font-medium tracking-[0.12em] text-[#a6a095] uppercase transition-colors hover:text-[#c8a97e]"
                    >
                      {locale === "ar" ? "ناقش مشروعًا مماثلًا" : "Discuss a Similar Campaign"}
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Documented Brands & Partners Wall */}
        <div className="mt-20 border-t border-[#f4f1ea]/10 pt-12">
          <p className="text-center text-[11px] font-semibold tracking-[0.22em] text-[#a6a095] uppercase">
            {locale === "ar"
              ? "علامات تجارية وقنوات ومؤسسات موثّقة في سجل أعمال بروميديا ومحمد الهجان"
              : "Documented Brands, Networks & Institutions Across ProMedia's Portfolio"}
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {COMPANY_INFO.trustedBrands.map((brand) => (
              <div
                key={brand}
                className="flex min-h-[52px] items-center justify-center border border-[#f4f1ea]/8 bg-[#101014] px-3 py-2 text-center text-xs font-medium tracking-[0.06em] text-[#c9c4ba]"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
