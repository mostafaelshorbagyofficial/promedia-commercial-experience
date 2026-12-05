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
  { id: "media-insights", label: { en: "Media Insights", ar: "رؤى إعلامية" } },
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
      className="border-b border-slate-200 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="grid gap-6 border-b border-slate-200 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-extrabold tracking-[0.2em] text-[#E24A4A] uppercase">
              {locale === "ar" ? "٠٥ / معرض الفيديو والإنتاج" : "05 / VIDEO SHOWCASE"}
            </p>
            <h2 className="editorial-title mt-3 text-3xl font-extrabold text-slate-950 sm:text-5xl">
              {locale === "ar"
                ? "شاهد الإنتاج على أرض الواقع"
                : "Watch the Craft in Motion"}
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-slate-600 lg:col-span-5">
            {locale === "ar"
              ? "حلقات برنامج التركاية الرسمية وإعلانات بروميديا التجارية — لكل فيديو صورته المصغّرة ومشغّله المستقل الذي يبدأ التحميل عند الضغط فقط."
              : "Official El Turkaya episodes and ProMedia commercial films. Every video carries its own verified thumbnail and independent lazy-loaded player."}
          </p>
        </div>

        {/* Clean Underline Filter Tabs */}
        <div
          className="mt-7 flex flex-wrap items-center gap-2 sm:gap-3"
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
                className={`min-h-[42px] border px-4 py-2 text-xs font-bold tracking-[0.08em] uppercase transition-colors ${
                  isActive
                    ? "border-[#0E131F] bg-[#0E131F] text-white"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400 hover:text-slate-950"
                }`}
              >
                {t(filter.label)}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Screening Grid (First item spans 2 cols when viewing All) */}
        <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {filteredVideos.map((video, index) => (
            <VideoPlayerCard
              key={video.id}
              video={video}
              featured={activeCategory === "all" && index === 0}
            />
          ))}
        </div>

        {/* Official Channel Archives */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-4">
          <p className="text-xs font-medium text-slate-500">
            {locale === "ar"
              ? "جميع الفيديوهات مرتبطة مباشرة بالمصادر الرسمية على YouTube و Vimeo."
              : "All videos stream directly from official verified YouTube and Vimeo channels."}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://www.youtube.com/@MohamedElhagan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.1em] text-[#E24A4A] uppercase hover:text-[#C93B3B]"
            >
              <span>{locale === "ar" ? "قناة يوتيوب الرسمية" : "Official YouTube"}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://vimeo.com/promediaproduction"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.1em] text-slate-900 uppercase hover:text-[#E24A4A]"
            >
              <span>{locale === "ar" ? "أرشيف بروميديا Vimeo" : "ProMedia Vimeo"}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
