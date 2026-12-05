export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export type VideoPlatform = "youtube" | "vimeo" | "facebook";
export type VideoCategory = "el-turkaya" | "tabasam" | "documentaries" | "brand-media";

export interface VideoItem {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  thumbnail: string;
  videoUrl: string;
  embedUrl: string;
  platform: VideoPlatform;
  category: VideoCategory;
  featured: boolean;
  duration?: string;
  viewsBadge?: LocalizedText;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: LocalizedText;
  organization: LocalizedText;
  location: LocalizedText;
}

export interface SocialAccount {
  id: string;
  platform: string;
  handle: string;
  url: string;
  owner: "ProMedia" | "Mohamed Elhagan";
  label: LocalizedText;
}

export interface BrandLogoItem {
  name: string;
  src: string;
}
