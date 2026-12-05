"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, X, ExternalLink, Loader2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { VideoItem } from "@/data/types";

interface VideoPlayerCardProps {
  video: VideoItem;
  featured?: boolean;
}

export function VideoPlayerCard({
  video,
  featured = false,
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
      className={`group flex flex-col border-b border-slate-200 pb-6 ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      {/* Responsive 16:9 Cinema Stage */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
        {!isPlaying ? (
          <>
            <Image
              src={video.thumbnail}
              alt={t(video.title)}
              fill
              loading="lazy"
              sizes={
                featured
                  ? "(max-width: 1024px) 100vw, 66vw"
                  : "(max-width: 768px) 100vw, 33vw"
              }
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

            {/* Top Tags */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
              <span className="bg-[#E24A4A] px-2.5 py-1 text-[10px] font-extrabold tracking-[0.14em] text-white uppercase">
                {categoryLabel}
              </span>
              {(video.duration || video.year) && (
                <span
                  dir="ltr"
                  className="bg-slate-950/85 px-2.5 py-1 font-mono text-[11px] font-bold text-white"
                >
                  {video.duration || video.year}
                </span>
              )}
            </div>

            {/* Individual Play Trigger */}
            <button
              type="button"
              onClick={handlePlay}
              aria-label={
                locale === "ar"
                  ? `تشغيل الفيديو: ${video.title.ar}`
                  : `Play video: ${video.title.en}`
              }
              className="absolute inset-0 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E24A4A]"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-950 shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E24A4A] group-hover:text-white">
                <Play className="h-6 w-6 translate-x-0.5 fill-current" aria-hidden="true" />
              </span>
            </button>
          </>
        ) : (
          <div className="relative h-full w-full bg-black">
            {isLoading && !hasError && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-slate-950">
                <Loader2 className="h-6 w-6 animate-spin text-[#E24A4A]" />
                <span className="text-xs font-medium text-slate-300">
                  {locale === "ar" ? "جارٍ تحميل المشغّل..." : "Loading player..."}
                </span>
              </div>
            )}

            {hasError ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-white">
                <AlertCircle className="h-6 w-6 text-[#E24A4A]" />
                <p className="text-xs text-slate-300">
                  {locale === "ar"
                    ? "تعذّر تحميل المشغّل المدمج. يمكنك المشاهدة مباشرة على المنصة."
                    : "Unable to load embedded player. Watch directly on the official platform."}
                </p>
                <a
                  href={video.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#E24A4A] px-4 py-2 text-xs font-bold text-white"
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

            <button
              type="button"
              onClick={handleClose}
              aria-label={locale === "ar" ? "إغلاق المشغّل" : "Close video player"}
              className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/90 text-white transition-colors hover:bg-[#E24A4A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Editorial Metadata Below Video */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <h3 className="text-base font-extrabold leading-snug text-slate-950 sm:text-lg">
            {t(video.title)}
          </h3>
          {video.description && (
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {t(video.description)}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={isPlaying ? handleClose : handlePlay}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-extrabold tracking-[0.12em] text-[#E24A4A] uppercase hover:text-[#C93B3B]"
          >
            {isPlaying ? (
              <>
                <X className="h-3.5 w-3.5" />
                <span>{locale === "ar" ? "إغلاق" : "Close Player"}</span>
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
            className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-950"
          >
            <span>{video.platform === "youtube" ? "YouTube" : "Vimeo"}</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
