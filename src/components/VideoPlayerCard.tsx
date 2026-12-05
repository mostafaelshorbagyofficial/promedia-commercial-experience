"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, X, ExternalLink, Loader2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { VideoItem } from "@/data/types";

interface VideoPlayerCardProps {
  video: VideoItem;
  featuredLayout?: boolean;
}

export function VideoPlayerCard({
  video,
  featuredLayout = false,
}: VideoPlayerCardProps) {
  const { locale, t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handlePlay = () => {
    setHasError(false);
    setIsLoading(true);
    setIsPlaying(true);
  };

  const handleClose = () => {
    setIsPlaying(false);
    setIsLoading(false);
    setHasError(false);
  };

  const categoryLabel =
    video.category === "el-turkaya"
      ? locale === "ar"
        ? "التركاية"
        : "El Turkaya"
      : video.category === "commercial"
        ? locale === "ar"
          ? "إنتاج إعلاني"
          : "Commercial Film"
        : locale === "ar"
          ? "رؤى إعلامية"
          : "Media Insights";

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-sm border border-[#f4f1ea]/10 bg-[#101015] transition-colors hover:border-[#c8a97e]/40 ${
        featuredLayout ? "lg:col-span-2" : ""
      }`}
    >
      {/* Responsive 16:9 Media Stage */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#070709]">
        {!isPlaying ? (
          <>
            <Image
              src={video.thumbnail}
              alt={t(video.title)}
              fill
              loading="lazy"
              sizes={
                featuredLayout
                  ? "(max-width: 1024px) 100vw, 66vw"
                  : "(max-width: 768px) 100vw, 33vw"
              }
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-[#070709]/20 to-transparent" />

            {/* Top Badges */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
              <span className="border border-[#c8a97e]/40 bg-[#070709]/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#c8a97e] uppercase backdrop-blur-sm">
                {categoryLabel}
              </span>
              {(video.duration || video.year) && (
                <span
                  dir="ltr"
                  className="bg-[#070709]/85 px-2 py-1 text-[11px] font-medium text-[#f4f1ea] backdrop-blur-sm"
                >
                  {video.duration || video.year}
                </span>
              )}
            </div>

            {/* Accessible Individual Play Button */}
            <button
              type="button"
              onClick={handlePlay}
              aria-label={
                locale === "ar"
                  ? `تشغيل الفيديو: ${video.title.ar}`
                  : `Play video: ${video.title.en}`
              }
              className="absolute inset-0 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c8a97e]"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#c8a97e]/70 bg-[#070709]/75 text-[#f4f1ea] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#c8a97e] group-hover:text-[#070709]">
                <Play className="h-6 w-6 translate-x-0.5 fill-current" aria-hidden="true" />
              </span>
            </button>
          </>
        ) : (
          <div className="relative h-full w-full bg-black">
            {isLoading && !hasError && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#070709]">
                <Loader2 className="h-6 w-6 animate-spin text-[#c8a97e]" />
                <span className="text-xs text-[#a6a095]">
                  {locale === "ar" ? "جارٍ تحميل المشغّل..." : "Loading player..."}
                </span>
              </div>
            )}

            {hasError ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                <AlertCircle className="h-6 w-6 text-[#c8a97e]" />
                <p className="text-xs text-[#a6a095]">
                  {locale === "ar"
                    ? "تعذّر تحميل المشغّل المدمج. يمكنك المشاهدة مباشرة على المنصة."
                    : "Unable to load embedded player. Watch directly on the official platform."}
                </p>
                <a
                  href={video.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#c8a97e] px-4 py-2 text-xs font-semibold text-[#070709]"
                >
                  <span>{locale === "ar" ? "فتح الفيديو" : "Open Video"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              <iframe
                src={video.embedUrl}
                title={t(video.title)}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                onLoad={() => setIsLoading(false)}
                onError={() => {
                  setIsLoading(false);
                  setHasError(true);
                }}
              />
            )}

            {/* Close Player Control */}
            <button
              type="button"
              onClick={handleClose}
              aria-label={locale === "ar" ? "إغلاق المشغّل" : "Close video player"}
              className="absolute top-2.5 right-2.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f1ea]/20 bg-[#070709]/85 text-[#f4f1ea] backdrop-blur-sm transition-colors hover:border-[#c8a97e] hover:text-[#c8a97e]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Video Metadata & Controls */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-base font-semibold leading-snug text-[#f4f1ea]">
            {t(video.title)}
          </h3>
          {video.description && (
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#a6a095]">
              {t(video.description)}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#f4f1ea]/8 pt-3.5">
          <button
            type="button"
            onClick={isPlaying ? handleClose : handlePlay}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#c8a97e] uppercase transition-colors hover:text-[#e2caa3]"
          >
            {isPlaying ? (
              <>
                <X className="h-3.5 w-3.5" />
                <span>{locale === "ar" ? "إيقاف" : "Close Player"}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{locale === "ar" ? "تشغيل هنا" : "Play Inline"}</span>
              </>
            )}
          </button>

          <a
            href={video.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1 text-[11px] font-medium text-[#78736a] transition-colors hover:text-[#f4f1ea]"
          >
            <span>
              {video.platform === "youtube" ? "YouTube" : "Vimeo"}
            </span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
