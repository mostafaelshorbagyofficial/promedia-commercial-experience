"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { ELHAGAN_PROFILE } from "@/data/elhagan";
import { TABASAM_VIDEOS, OTHER_PORTFOLIO_VIDEOS } from "@/data/videos";
import { VideoPlayerCard } from "./VideoPlayerCard";
import { YouTubeIcon, FacebookIcon } from "./SocialBrandIcons";

type TabValue = "tabasam" | "documentaries" | "brand-media";

/**
 * Section 07 — Other Video Content — Including Tabasam (Tabsom), Documentaries & Brand Films
 */
export function OtherVideosSection() {
  const { locale, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabValue>("tabasam");
  const tabasam = ELHAGAN_PROFILE.tabasam;

  const tabs: { id: TabValue; label: { en: string; ar: string } }[] = [
    { id: "tabasam", label: { en: "Tabasam (Tabsom)", ar: "برنامج تبسّم" } },
    { id: "documentaries", label: { en: "Documentaries", ar: "الأفلام الوثائقية" } },
    { id: "brand-media", label: { en: "Brand Films & Insights", ar: "أعمال العلامات ودماغ ميديا" } },
  ];

  const visibleVideos =
    activeTab === "tabasam"
      ? TABASAM_VIDEOS
      : OTHER_PORTFOLIO_VIDEOS.filter((v) => v.category === activeTab);

  return (
    <section
      id="videos"
      className="bg-[#F8FAFC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.18em] text-[#E24A4A] uppercase">
              {locale === "ar"
                ? "٠٧ / تبسّم ومختارات الفيديو"
                : "07 / TABASAM & OTHER VIDEO CONTENT"}
            </p>
            <h2 className="editorial-title mt-3 text-3xl font-extrabold text-slate-950 sm:text-5xl">
              {locale === "ar"
                ? "قصص إنسانية وأعمال وثائقية شاهدها الملايين"
                : "Viral Human Stories, Documentaries & Brand Films"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 lg:col-span-5">
            {locale === "ar"
              ? "استعرض أبرز حلقات برنامج تبسّم إلى جانب الأفلام الوثائقية والحملات التي أخرجها وقدمها محمد الهجان."
              : "Explore Mohamed Elhagan's flagship Tabasam episodes alongside his documentary films, brand directing, and digital insights."}
          </p>
        </div>

        {/* Smooth Pill Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label={locale === "ar" ? "فئات الفيديو" : "Video categories"}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] rounded-full px-5 py-2 text-xs font-bold transition-all duration-300 ease-out ${
                  isActive
                    ? "bg-[#0E131F] text-white shadow-sm"
                    : "bg-white text-slate-600 shadow-xs hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                {t(tab.label)}
              </button>
            );
          })}
        </div>

        {/* Tabasam Feature Banner (shown when Tabasam tab is active) */}
        {activeTab === "tabasam" && (
          <div className="mt-8 flex flex-col justify-between gap-6 rounded-3xl bg-white p-6 shadow-xs sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3.5">
                <Image
                  src={tabasam.logo}
                  alt="Tabasam Official Logo"
                  width={108}
                  height={40}
                  className="h-9 w-auto object-contain"
                />
                <span className="rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold text-teal-800">
                  {t(tabasam.viewsHighlight)}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {t(tabasam.description)}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://www.youtube.com/playlist?list=PLYVpECjdY_0Qm__5MDs9cfGfvoNCqGeBU"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-200"
              >
                <YouTubeIcon className="h-4 w-4 text-[#FF0000]" />
                <span>{locale === "ar" ? "قائمة ٩٥ حلقة" : "95-Episode Playlist"}</span>
              </a>
              <a
                href="https://www.facebook.com/MohamedElhaganPromedia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-200"
              >
                <FacebookIcon className="h-4 w-4 text-[#1877F2]" />
                <span>{locale === "ar" ? "صفحة فيسبوك" : "Facebook Page"}</span>
              </a>
            </div>
          </div>
        )}

        {/* Playable Videos Grid */}
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {visibleVideos.map((video) => (
            <VideoPlayerCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}
