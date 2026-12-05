import { SocialAccount } from "./types";

/**
 * Verified official social accounts extracted from:
 * - https://mohamed-elhagan.vercel.app/
 * - https://www.youtube.com/@MohamedElhagan/about
 * - https://pro-media.net/
 * - User-supplied official links
 */
export const SOCIAL_ACCOUNTS: SocialAccount[] = [
  {
    id: "youtube",
    platform: "YouTube",
    handle: "@MohamedElhagan",
    url: "https://www.youtube.com/@MohamedElhagan",
    owner: "Mohamed Elhagan",
    label: {
      en: "Official Shows & El Turkaya",
      ar: "البرامج الرسمية وبرنامج التركاية",
    },
  },
  {
    id: "instagram",
    platform: "Instagram",
    handle: "@m.ellhagan",
    url: "https://www.instagram.com/m.ellhagan/",
    owner: "Mohamed Elhagan",
    label: {
      en: "Reels, Studio BTS & Campaigns",
      ar: "ريلز وكواليس الاستوديو والحملات",
    },
  },
  {
    id: "facebook",
    platform: "Facebook",
    handle: "MohamedElhaganPromedia",
    url: "https://www.facebook.com/MohamedElhaganPromedia",
    owner: "Mohamed Elhagan",
    label: {
      en: "Official Media & ProMedia Page",
      ar: "الصفحة الرسمية للإعلام وبروميديا",
    },
  },
  {
    id: "tiktok",
    platform: "TikTok",
    handle: "@elhaganofficial",
    url: "https://www.tiktok.com/@elhaganofficial",
    owner: "Mohamed Elhagan",
    label: {
      en: "Short-Form Reach & Clips",
      ar: "المقاطع القصيرة والانتشار السريع",
    },
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: "Mohamed Elhagan",
    url: "https://www.linkedin.com/in/mohamed-mahmoud-elhagan-09ba2a338/",
    owner: "Mohamed Elhagan",
    label: {
      en: "Executive & Corporate Network",
      ar: "الشبكة المهنية والشراكات المؤسسية",
    },
  },
  {
    id: "vimeo",
    platform: "Vimeo",
    handle: "promediaproduction",
    url: "https://vimeo.com/promediaproduction",
    owner: "ProMedia",
    label: {
      en: "Commercial & Documentary Archive",
      ar: "أرشيف الإعلانات والأفلام الوثائقية",
    },
  },
  {
    id: "x",
    platform: "X",
    handle: "@mohamedelhagan2",
    url: "https://x.com/mohamedelhagan2",
    owner: "Mohamed Elhagan",
    label: {
      en: "Media Commentary & Updates",
      ar: "الآراء الإعلامية والمستجدات",
    },
  },
];
