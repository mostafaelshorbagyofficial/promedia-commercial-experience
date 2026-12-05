export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ServicePillar {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  whatWeDo: LocalizedText;
  problemSolved: LocalizedText;
  deliverables: {
    en: string[];
    ar: string[];
  };
  image: string;
  imageAlt: LocalizedText;
  sourceServices: {
    en: string[];
    ar: string[];
  };
}

export type VideoPlatform = "youtube" | "vimeo";
export type VideoCategory = "el-turkaya" | "commercial" | "media-insights";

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
  year?: string;
}

export interface BrandProject {
  id: string;
  number: string;
  name: LocalizedText;
  category: LocalizedText;
  summary: LocalizedText;
  promediaRole: LocalizedText;
  elhaganInvolvement: LocalizedText;
  highlights: {
    en: string[];
    ar: string[];
  };
  image: string;
  imageAlt: LocalizedText;
  secondaryImage?: string;
  brandLogo?: string;
  accentColor: string;
  watchUrl: string;
  watchLabel: LocalizedText;
  featuredVideoId?: string;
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
