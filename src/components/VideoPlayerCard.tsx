"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, X, Loader2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { VideoItem } from "@/data/types";
import { YouTubeIcon, VimeoIcon, FacebookIcon } from "./SocialBrandIcons";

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

  const renderPlatformIcon = () => {
    if (video.platform === "youtube") {
      return <YouTubeIcon className="h-3.5 w-3.5 text-[#FF0000]" />;
    }
    if (video.platform === "facebook") {
      return <FacebookIcon className="h-3.5 w-3.5 text-[#1877F2]" />;
    }
    return <VimeoIcon className="h-3.5 w-3.5 text-[#1AB7EA]" />;
  };

  const platformName =
    video.platform === "youtube"
      ? "YouTube"
      : video.platform === "facebook"
        ? "Facebook"
        : "Vimeo";

  return (
    <article className={`group flex flex-col ${featured ? "lg:col-span-2" : ""}`}>
      {/* Smoothly Rounded 16:9 Media Stage */}
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-900 shadow-md shadow-slate-900/[0.06] transition-shadow duration-300 group-hover:shadow-xl group-hover:shadow-slate-900/10">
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
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />

            {/* Top Badges */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              {video.viewsBadge ? (
                <span className="rounded-full bg-[#E24A4A] px-3 py-1 text-[10px] font-bold tracking-[0.04em] text-white shadow-sm">
                  {t(video.viewsBadge)}
                </span>
              ) : (
                <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-slate-900 uppercase backdrop-blur-md">
                  {platformName}
                </span>
              )}

              {video.duration && (
                <span
                  dir="ltr"
                  className="rounded-full bg-slate-950/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-md"
                >
                  {video.duration}
                </span>
              )}
            </div>

            {/* Individual Play Button */}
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
              <span className="flex h-15 w-15 items-center justify-center rounded-full bg-white/95 text-slate-950 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out group-hover:scale-105 group-hover:bg-[#E24A4A] group-hover:text-white">
                <Play className="h-5 w-5 translate-x-0.5 fill-current" aria-hidden="true" />
              </span>
            </button>
          </>
        ) : (
          <div className="relative h-full w-full bg-black">
            {isLoading && !hasError && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-slate-950">
                <Loader2 className="h-6 w-6 animate-spin text-[#E24A4A]" strokeWidth={1.75} />
                <span className="text-xs font-medium text-slate-300">
                  {locale === "ar" ? "جارٍ تحميل المشغّل..." : "Loading player..."}
                </span>
              </div>
            )}

            {hasError ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-white">
                <AlertCircle className="h-6 w-6 text-[#E24A4A]" strokeWidth={1.75} />
                <p className="text-xs text-slate-300">
                  {locale === "ar"
                    ? "تعذّر تحميل المشغّل المدمج. يمكنك المشاهدة مباشرة على المنصة."
                    : "Unable to load embedded player. Watch directly on the official platform."}
                </p>
                <a
                  href={video.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E24A4A] px-5 py-2 text-xs font-bold text-white"
                >
                  {renderPlatformIcon()}
                  <span>{locale === "ar" ? "فتح الفيديو" : "Open Video"}</span>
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
              className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/85 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-[#E24A4A]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>

      {/* Metadata Below Video */}
      <div className="mt-4 flex flex-1 flex-col justify-between px-1">
        <div>
          <h3 className="text-base font-bold leading-snug text-slate-950 sm:text-lg">
            {t(video.title)}
          </h3>
          {video.description && (
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
              {t(video.description)}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={isPlaying ? handleClose : handlePlay}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#E24A4A]/10 px-3.5 py-1.5 text-xs font-bold text-[#E24A4A] transition-all duration-300 hover:bg-[#E24A4A] hover:text-white"
          >
            {isPlaying ? (
              <>
                <X className="h-3.5 w-3.5" strokeWidth={2} />
                <span>{locale === "ar" ? "إغلاق" : "Close"}</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 fill-current" />
                <span>{locale === "ar" ? "تشغيل هنا" : "Play Inline"}</span>
              </>
            )}
          </button>

          <a
            href={video.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-slate-500 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-900"
          >
            {renderPlatformIcon()}
            <span>{platformName}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
