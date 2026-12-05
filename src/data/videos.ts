import { VideoItem } from "./types";

/**
 * Centralized Video Showcase Configuration.
 * Add new YouTube or Vimeo items here without modifying any UI components.
 * Players are strictly lazy-loaded only after user click interaction.
 */
export const VIDEO_CATALOG: VideoItem[] = [
  {
    id: "el-turkaya-ehab-mosallam",
    title: {
      en: "El Turkaya — Dr. Ehab Mosallam on Marketing, Management & Entrepreneurship",
      ar: "التركاية — د. إيهاب مسلم حول التسويق والإدارة وريادة الأعمال",
    },
    description: {
      en: "An in-depth El Turkaya episode hosted by Mohamed Elhagan exploring practical marketing leadership and business management with Dr. Ehab Mosallam.",
      ar: "حلقة معمّقة من برنامج التركاية تقديم محمد الهجان تستضيف رائد الأعمال وخبير التسويق والإدارة د. إيهاب مسلم.",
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
      en: "El Turkaya — Dr. Luna El-Hifni on Building a Competitive Commercial Brand",
      ar: "التركاية — د. لونا الحفني حول تركاية البيزنس وبناء علامة تجارية منافسة",
    },
    description: {
      en: "How scientific passion transforms into a competitive commercial brand — featuring pharmacist and Mine Me founder Dr. Luna El-Hifni.",
      ar: "حوار حول تحويل الشغف العلمي إلى علامة تجارية منافسة في السوق مع الصيدلانية ومؤسسة علامة Mine Me د. لونا الحفني.",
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
      en: "El Turkaya Season 1 Finale — Dr. Osama Taha's Journey to Leading Surgery",
      ar: "الحلقة الأخيرة من الموسم الأول للتركاية — رحلة د. أسامة طه",
    },
    description: {
      en: "Season 1 finale of El Turkaya tracing Dr. Osama Taha's career from medical school to becoming one of Egypt's prominent surgeons.",
      ar: "ختام الموسم الأول من برنامج التركاية في حوار استثنائي يستعرض مسيرة د. أسامة طه وتحديات النجاح المهني.",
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
      en: "Mohamed Elhagan sits down with popular digital creators Elzuzzat for an open conversation on digital content, chemistry, and audience growth.",
      ar: "لقاء خاص في برنامج التركاية يجمع محمد الهجان مع صناع المحتوى الزوزات حول كواليس صناعة المحتوى والنجاح الرقمي.",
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
      ar: "إنتاج إعلاني سينمائي فاخر لعلامة مازيراتي من تنفيذ بروميديا للإنتاج الإعلامي.",
    },
    thumbnail: "/assets/campaigns/maserati-commercial.jpg",
    videoUrl: "https://vimeo.com/303163833",
    embedUrl: "https://player.vimeo.com/video/303163833?autoplay=1&title=0&byline=0&portrait=0",
    platform: "vimeo",
    category: "commercial",
    featured: true,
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
    thumbnail: "/assets/campaigns/jaguar-commercial.jpg",
    videoUrl: "https://vimeo.com/303163007",
    embedUrl: "https://player.vimeo.com/video/303163007?autoplay=1&title=0&byline=0&portrait=0",
    platform: "vimeo",
    category: "commercial",
    featured: false,
    year: "ProMedia",
  },
  {
    id: "promedia-bmw-ad",
    title: {
      en: "BMW / MINI Launch Commercial Film — ProMedia",
      ar: "فيلم إطلاق BMW / MINI — إنتاج بروميديا",
    },
    description: {
      en: "Commercial launch film directed and produced by ProMedia Production House.",
      ar: "فيلم إطلاق إعلاني من إخراج وإنتاج بروميديا للإنتاج الإعلامي.",
    },
    thumbnail: "/assets/campaigns/bmw-commercial.jpg",
    videoUrl: "https://vimeo.com/303161973",
    embedUrl: "https://player.vimeo.com/video/303161973?autoplay=1&title=0&byline=0&portrait=0",
    platform: "vimeo",
    category: "commercial",
    featured: false,
    year: "ProMedia",
  },
  {
    id: "el-turkaya-nesma-khedr",
    title: {
      en: "El Turkaya — Nesma Khedr on Content Creation & Coaching",
      ar: "التركاية — نسمة خضر حول صناعة المحتوى والتطوير الشخصي",
    },
    description: {
      en: "El Turkaya episode featuring content creator and life coach Nesma Khedr.",
      ar: "حلقة من برنامج التركاية مع صانعة المحتوى واللايف كوتش نسمة خضر.",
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
      ar: "رؤى عملية في التسويق وصناعة المحتوى ونمو الجمهور يقدمها محمد الهجان من سلسلة دماغ ميديا.",
    },
    thumbnail: "/assets/thumbnails/demagh-media-followers.jpg",
    videoUrl: "https://www.youtube.com/watch?v=15XnHfA5USQ",
    embedUrl: "https://www.youtube-nocookie.com/embed/15XnHfA5USQ?autoplay=1&rel=0",
    platform: "youtube",
    category: "media-insights",
    featured: false,
    duration: "1:34",
  },
  {
    id: "production-bts-client",
    title: {
      en: "Behind the Scenes — Commercial Production & Client Collaboration",
      ar: "كواليس الإنتاج التجاري — كيف تنجح العلاقة بين العميل وفريق الإنتاج",
    },
    description: {
      en: "Candid studio perspective on commercial production standards and client-agency collaboration.",
      ar: "نظرة صريحة من كواليس الإنتاج حول معايير العمل التجاري الناجح بين العلامات التجارية وشركات الإنتاج.",
    },
    thumbnail: "/assets/thumbnails/production-bts-client.jpg",
    videoUrl: "https://www.youtube.com/watch?v=cS1-tbxb2vs",
    embedUrl: "https://www.youtube-nocookie.com/embed/cS1-tbxb2vs?autoplay=1&rel=0",
    platform: "youtube",
    category: "media-insights",
    featured: false,
    duration: "3:05",
  },
];
