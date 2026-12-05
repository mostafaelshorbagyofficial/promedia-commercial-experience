"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ELHAGAN_PROFILE } from "@/data/elhagan";
import { EL_TURKAYA_VIDEOS } from "@/data/videos";
import { VideoPlayerCard } from "./VideoPlayerCard";
import { YouTubeIcon } from "./SocialBrandIcons";

/**
 * Section 06 — El Turkaya Featured Project (Flagship Show Hosted by Mohamed Elhagan)
 */
export function ElTurkayaSection() {
  const { locale, t } = useLanguage();
  const turkaya = ELHAGAN_PROFILE.elTurkaya;

  return (
    <section
      id="el-turkaya"
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Distinct El Turkaya Visual Header */}
        <div className="rounded-3xl bg-[#F8FAFC] p-7 sm:p-11">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-4">
                <span className="rounded-full bg-[#E24A4A]/10 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#E24A4A] uppercase">
                  {locale === "ar" ? "٠٦ / المشروع الرئيسي" : "06 / FEATURED PROJECT"}
                </span>
                <Image
                  src={turkaya.logo}
                  alt="El Turkaya Official Logo"
                  width={120}
                  height={44}
                  className="h-10 w-auto object-contain"
                />
              </div>

              <h2 className="editorial-title mt-4 text-3xl font-extrabold text-slate-950 sm:text-5xl">
                {t(turkaya.name)}
              </h2>

              <p className="mt-2 text-sm font-bold text-[#E24A4A] sm:text-base">
                {t(turkaya.subtitle)}
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {t(turkaya.description)}
              </p>
            </div>

            <div className="lg:col-span-4">
              <ul className="space-y-3 rounded-2xl bg-white p-5 shadow-xs">
                {turkaya.highlights[locale].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-xs font-semibold text-slate-700 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#E24A4A]"
                      strokeWidth={1.75}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <a
                href="https://www.youtube.com/@MohamedElhagan"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-slate-800 shadow-xs transition-all duration-300 hover:bg-slate-900 hover:text-white"
              >
                <YouTubeIcon className="h-4 w-4 text-[#FF0000]" />
                <span>
                  {locale === "ar" ? "جميع حلقات التركاية على يوتيوب" : "All Episodes on YouTube"}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Playable El Turkaya Episodes Grid (First Episode Featured Wide) */}
        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {EL_TURKAYA_VIDEOS.map((video, index) => (
            <VideoPlayerCard
              key={video.id}
              video={video}
              featured={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
