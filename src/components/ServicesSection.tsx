"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICE_PILLARS } from "@/data/services";

export function ServicesSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="services"
      className="relative border-t border-[#f4f1ea]/10 bg-[#0b0b0e] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#f4f1ea]/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#c8a97e] uppercase">
              {locale === "ar" ? "٠٢ / قدرات بروميديا التجارية" : "02 / WHAT PROMEDIA OFFERS"}
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold leading-tight text-[#f4f1ea] sm:text-5xl">
              {locale === "ar"
                ? "ثلاث ركائز تجارية متكاملة لنمو علامتك التجارية"
                : "Three Commercial Pillars Built to Move Markets"}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#a6a095] sm:text-base">
            {locale === "ar"
              ? "كل خدمة مصممة لتحقيق أثر ملموس: من الفكرة الإعلانية والتصوير السينمائي وحتى التوزيع عبر المؤثرين والمنصات."
              : "Validated across broadcast, commercial film, and digital media—every capability is engineered to convert creative craft into commercial presence."}
          </p>
        </div>

        {/* Three Editorial Pillars */}
        <div className="mt-14 space-y-16 lg:space-y-24">
          {SERVICE_PILLARS.map((pillar, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0.01, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35 }}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Visual Evidence */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-[#f4f1ea]/12 bg-[#141419]">
                    <Image
                      src={pillar.image}
                      alt={t(pillar.imageAlt)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                      {pillar.sourceServices[locale].map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#c8a97e]/35 bg-[#070709]/80 px-2.5 py-1 text-[11px] font-medium text-[#f4f1ea] backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Commercial Copy */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display text-3xl font-semibold text-[#c8a97e]">
                      {pillar.number}
                    </span>
                    <span className="h-px w-10 bg-[#c8a97e]/40" />
                    <span className="text-[11px] font-medium tracking-[0.16em] text-[#a6a095] uppercase">
                      {t(pillar.subtitle)}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-semibold text-[#f4f1ea] sm:text-4xl">
                    {t(pillar.title)}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#d7d2c8] sm:text-base">
                    {t(pillar.whatWeDo)}
                  </p>

                  {/* Problem Solved Callout */}
                  <div className="mt-5 border-s-2 border-[#c8a97e] bg-[#121217] px-4 py-3.5">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#c8a97e] uppercase">
                      {locale === "ar" ? "المشكلة التي نحلّها" : "Commercial Problem Solved"}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#a6a095]">
                      {t(pillar.problemSolved)}
                    </p>
                  </div>

                  {/* Client Deliverables */}
                  <div className="mt-6">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#a6a095] uppercase">
                      {locale === "ar" ? "ما الذي يحصل عليه العميل" : "What Your Brand Receives"}
                    </p>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {pillar.deliverables[locale].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#e6e1d7]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a97e]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#c8a97e] uppercase transition-colors hover:text-[#e2caa3]"
                    >
                      <span>
                        {locale === "ar"
                          ? "اطلب عرضًا لهذه الخدمة"
                          : "Request a Commercial Proposal"}
                      </span>
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
