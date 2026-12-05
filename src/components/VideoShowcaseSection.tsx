"use client";

import React, { useState, useMemo } from "react";
import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { VIDEO_CATALOG } from "@/data/videos";
import { VideoCategory } from "@/data/types";
import { VideoPlayerCard } from "./VideoPlayerCard";

type FilterValue = "all" | VideoCategory;

const FILTERS: { id: FilterValue; label: { en: string; ar: string } }[] = [
  { id: "all", label: { en: "All Productions", ar: "جميع الأعمال" } },
  { id: "el-turkaya", label: { en: "El Turkaya", ar: "برنامج التركاية" } },
  { id: "commercial", label: { en: "Commercial Films", ar: "الأفلام الإعلانية" } },
  { id: "media-insights", label: { en: "Media & Studio BTS", ar: "رؤى إعلامية وكواليس" } },
];

export function VideoShowcaseSection() {
  const { locale, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");

  const filteredVideos = useMemo(() => {
    if (activeCategory === "all") return VIDEO_CATALOG;
    return VIDEO_CATALOG.filter((v) => v.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="videos"
      className="relative border-t border-[#f4f1ea]/10 bg-[#070709] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#f4f1ea]/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#c8a97e] uppercase">
              {locale === "ar" ? "٠٥ / معرض الفيديو والإنتاج" : "05 / VIDEO SHOWCASE"}
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold leading-tight text-[#f4f1ea] sm:text-5xl">
              {locale === "ar"
                ? "إنتاجات حقيقية. حوارات مؤثرة. إعلانات تجارية."
                : "Real Productions. High-Authority Shows. Commercial Craft."}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#a6a095]">
            {locale === "ar"
              ? "اضغط على أي عمل لتشغيله مباشرة داخل الصفحة بأداء سريع دون تحميل مسبق غير ضروري."
              : "Explore official El Turkaya episodes featuring Mohamed Elhagan alongside ProMedia commercial films. Each player initializes only when you press play."}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label={locale === "ar" ? "تصنيفات الفيديو" : "Video categories"}
        >
          {FILTERS.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(filter.id)}
                className={`min-h-[42px] rounded-sm border px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors ${
                  isActive
                    ? "border-[#c8a97e] bg-[#c8a97e] text-[#070709]"
                    : "border-[#f4f1ea]/15 bg-[#101015] text-[#a6a095] hover:border-[#c8a97e]/50 hover:text-[#f4f1ea]"
                }`}
              >
                {t(filter.label)}
              </button>
            );
          })}
        </div>

        {/* Responsive Video Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredVideos.map((video, index) => (
            <VideoPlayerCard
              key={video.id}
              video={video}
              featuredLayout={activeCategory === "all" && index === 0}
            />
          ))}
        </div>

        {/* Official Archives Footer Link */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#f4f1ea]/10 pt-6">
          <p className="text-xs text-[#78736a]">
            {locale === "ar"
              ? "جميع الفيديوهات مرتبطة مباشرة بالمصادر الرسمية على YouTube و Vimeo."
              : "All videos stream directly from official verified YouTube and Vimeo channels."}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://www.youtube.com/@MohamedElhagan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#c8a97e] uppercase hover:text-[#e2caa3]"
            >
              <span>{locale === "ar" ? "قناة يوتيوب الرسمية" : "Official YouTube Channel"}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://vimeo.com/promediaproduction"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#c8a97e] uppercase hover:text-[#e2caa3]"
            >
              <span>{locale === "ar" ? "أرشيف بروميديا على Vimeo" : "ProMedia Vimeo Archive"}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
