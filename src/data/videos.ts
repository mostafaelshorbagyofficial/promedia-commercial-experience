import { VideoItem } from "./types";

/**
 * Centralized Video Showcase Configuration.
 * Each video has its own verified thumbnail, title, and independent lazy-loaded player.
 */
export const VIDEO_CATALOG: VideoItem[] = [
  {
    id: "el-turkaya-ehab-mosallam",
    title: {
      en: "El Turkaya — Dr. Ehab Mosallam on Marketing & Management",
      ar: "التركاية — د. إيهاب مسلم حول التسويق والإدارة وريادة الأعمال",
    },
    description: {
      en: "Hosted by Mohamed Elhagan — practical marketing leadership and business strategy with Dr. Ehab Mosallam.",
      ar: "حلقة معمّقة من برنامج التركاية تستضيف رائد الأعمال وخبير التسويق والإدارة د. إيهاب مسلم.",
    },
    thumbnail: "/assets/el-turkaya/el-turkaya-dr-ehab-mosallam.jpg",
    videoUrl: "https://www.youtube.com/watch?v=SmJjY26QbmM",
    embedUrl: "https://www.youtube-nocookie.com/embed/SmJjY26QbmM?autoplay=1&rel=0",
    platform: "youtube",
    category: "el-turkaya",
    featured: true,
    duration: "1:11:40",
  },
  {
    id: "el-turkaya-luna-elhifni",
    title: {
      en: "El Turkaya — Dr. Luna El-Hifni on Building a Commercial Brand",
      ar: "التركاية — د. لونا الحفني حول تركاية البيزنس وبناء علامة منافسة",
    },
    description: {
      en: "Turning scientific passion into a competitive commercial brand with Mine Me founder Dr. Luna El-Hifni.",
      ar: "حوار حول تحويل الشغف العلمي إلى علامة تجارية منافسة مع د. لونا الحفني.",
    },
    thumbnail: "/assets/el-turkaya/el-turkaya-dr-luna-elhifni.jpg",
    videoUrl: "https://www.youtube.com/watch?v=JVwRI7RAQwA",
    embedUrl: "https://www.youtube-nocookie.com/embed/JVwRI7RAQwA?autoplay=1&rel=0",
    platform: "youtube",
    category: "el-turkaya",
    featured: true,
    duration: "1:09:43",
  },
  {
    id: "el-turkaya-osama-taha",
    title: {
      en: "El Turkaya Season 1 Finale — Dr. Osama Taha",
      ar: "ختام الموسم الأول للتركاية — رحلة د. أسامة طه",
    },
    description: {
      en: "Tracing Dr. Osama Taha's journey from medical school to becoming one of Egypt's leading surgeons.",
      ar: "حوار استثنائي يستعرض مسيرة د. أسامة طه وتحديات النجاح المهني.",
    },
    thumbnail: "/assets/el-turkaya/el-turkaya-dr-osama-taha.jpg",
    videoUrl: "https://www.youtube.com/watch?v=NlRH8ngvvaM",
    embedUrl: "https://www.youtube-nocookie.com/embed/NlRH8ngvvaM?autoplay=1&rel=0",
    platform: "youtube",
    category: "el-turkaya",
    featured: true,
    duration: "1:27:29",
  },
  {
    id: "el-turkaya-elzuzzat",
    title: {
      en: "El Turkaya — Behind the Scenes with Elzuzzat",
      ar: "التركاية مع الزوزات وأسرار لأول مرة",
    },
    description: {
      en: "An open conversation on digital content, chemistry, and audience growth with creator duo Elzuzzat.",
      ar: "لقاء خاص يجمع محمد الهجان مع صناع المحتوى الزوزات حول كواليس النجاح الرقمي.",
    },
    thumbnail: "/assets/el-turkaya/el-turkaya-elzuzzat.jpg",
    videoUrl: "https://www.youtube.com/watch?v=ZSIZsLvCaC0",
    embedUrl: "https://www.youtube-nocookie.com/embed/ZSIZsLvCaC0?autoplay=1&rel=0",
    platform: "youtube",
    category: "el-turkaya",
    featured: true,
    duration: "1:16:54",
  },
  {
    id: "promedia-maserati-ad",
    title: {
      en: "Maserati Commercial Film — ProMedia Production",
      ar: "فيلم إعلاني لعلامة مازيراتي — إنتاج بروميديا",
    },
    description: {
      en: "Luxury automotive commercial production executed by ProMedia Production House.",
      ar: "إنتاج إعلاني سينمائي فاخر لعلامة مازيراتي من تنفيذ بروميديا.",
    },
    thumbnail: "/assets/campaigns/maserati-ad.png",
    videoUrl: "https://vimeo.com/303163833",
    embedUrl: "https://player.vimeo.com/video/303163833?autoplay=1&title=0&byline=0&portrait=0",
    platform: "vimeo",
    category: "commercial",
    featured: true,
    year: "ProMedia",
  },
  {
    id: "promedia-alameed-ad",
    title: {
      en: "Alameed Coffee Kuwait — Commercial Campaign",
      ar: "بن العميد الكويت — حملة إعلانية من إنتاج بروميديا",
    },
    description: {
      en: "Regional F&B commercial direction and production by ProMedia for Alameed Coffee Kuwait.",
      ar: "إخراج وإنتاج إعلاني إقليمي من بروميديا لعلامة بن العميد في الكويت.",
    },
    thumbnail: "/assets/campaigns/alameed-coffee-ad.png",
    videoUrl: "https://vimeo.com/303154645",
    embedUrl: "https://player.vimeo.com/video/303154645?autoplay=1&title=0&byline=0&portrait=0",
    platform: "vimeo",
    category: "commercial",
    featured: false,
    year: "Kuwait",
  },
  {
    id: "promedia-almentor-ad",
    title: {
      en: "almentor — Commercial Brand Campaign",
      ar: "المنتور — حملة إعلانية للعلامة التجارية",
    },
    description: {
      en: "Creative direction and commercial film production for leading Arab learning platform almentor.",
      ar: "إخراج إبداعي وإنتاج فيلم إعلاني لمنصة التعليم العربية الرائدة المنتور.",
    },
    thumbnail: "/assets/campaigns/almentor-ad.png",
    videoUrl: "https://vimeo.com/533097636",
    embedUrl: "https://player.vimeo.com/video/533097636?autoplay=1&title=0&byline=0&portrait=0",
    platform: "vimeo",
    category: "commercial",
    featured: false,
    year: "ProMedia",
  },
  {
    id: "promedia-jaguar-ad",
    title: {
      en: "Jaguar Luxury Automotive Commercial — Kuwait",
      ar: "إعلان جاكوار للسيارات الفاخرة — الكويت",
    },
    description: {
      en: "Regional automotive campaign crafted and produced by ProMedia for Jaguar.",
      ar: "حملة إعلانية إقليمية من إنتاج وتنفيذ بروميديا لعلامة جاكوار.",
    },
    thumbnail: "/assets/campaigns/jaguar-ad.jpg",
    videoUrl: "https://vimeo.com/303163007",
    embedUrl: "https://player.vimeo.com/video/303163007?autoplay=1&title=0&byline=0&portrait=0",
    platform: "vimeo",
    category: "commercial",
    featured: false,
    year: "Kuwait",
  },
  {
    id: "el-turkaya-nesma-khedr",
    title: {
      en: "El Turkaya — Nesma Khedr on Content Creation",
      ar: "التركاية — نسمة خضر حول صناعة المحتوى",
    },
    description: {
      en: "El Turkaya episode featuring content creator and life coach Nesma Khedr.",
      ar: "حلقة من برنامج التركاية مع صانعة المحتوى نسمة خضر.",
    },
    thumbnail: "/assets/el-turkaya/el-turkaya-nesma-khedr.jpg",
    videoUrl: "https://www.youtube.com/watch?v=ovGnS9MLJ1M",
    embedUrl: "https://www.youtube-nocookie.com/embed/ovGnS9MLJ1M?autoplay=1&rel=0",
    platform: "youtube",
    category: "el-turkaya",
    featured: false,
    duration: "53:29",
  },
  {
    id: "demagh-media-followers",
    title: {
      en: "Demagh Media — 6 Steps to Grow Your Digital Audience",
      ar: "دماغ ميديا — ٦ خطوات لبناء وتنمية جمهورك الرقمي",
    },
    description: {
      en: "Strategic content and audience-growth insights from Mohamed Elhagan, Founder & CEO of ProMedia.",
      ar: "رؤى عملية في التسويق وصناعة المحتوى ونمو الجمهور يقدمها محمد الهجان.",
    },
    thumbnail: "/assets/thumbnails/demagh-media-followers.jpg",
    videoUrl: "https://www.youtube.com/watch?v=15XnHfA5USQ",
    embedUrl: "https://www.youtube-nocookie.com/embed/15XnHfA5USQ?autoplay=1&rel=0",
    platform: "youtube",
    category: "media-insights",
    featured: false,
    duration: "1:34",
  },
];
