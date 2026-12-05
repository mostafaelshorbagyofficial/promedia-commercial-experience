import { BrandProject } from "./types";

export const BRAND_PROJECTS: BrandProject[] = [
  {
    id: "el-turkaya",
    number: "01",
    name: {
      en: "El Turkaya",
      ar: "برنامج التركاية",
    },
    category: {
      en: "Original Talk Show & Video Podcast",
      ar: "برنامج حواري وبودكاست مرئي أصلي",
    },
    summary: {
      en: "A flagship multi-season talk show and 4K video podcast uncovering the defining career and business turning points of entrepreneurs, marketing leaders, surgeons, and top creators.",
      ar: "برنامج حواري وبودكاست مرئي رائد يستكشف المحطات الفارقة في مسيرة رواد الأعمال وخبراء التسويق والأطباء وأبرز صناع المحتوى.",
    },
    promediaRole: {
      en: "End-to-end show production, 4K multi-camera studio setup, visual identity, directing, editing, sponsor integration, and multi-platform distribution.",
      ar: "الإنتاج الكامل للبرنامج، التصوير متعدد الكاميرات 4K، الهوية البصرية، الإخراج، المونتاج، دمج الرعاة، والتوزيع الرقمي.",
    },
    elhaganInvolvement: {
      en: "Creator, Host & Creative Director — leading unscripted, high-authority interviews across Season 1 & Season 2.",
      ar: "المبتكر والمقدّم والمدير الإبداعي — يقود حوارات معمّقة وعفوية مع شخصيات مؤثرة عبر الموسمين الأول والثاني.",
    },
    highlights: {
      en: [
        "Season 1 & Season 2 full episodes on @MohamedElhagan YouTube",
        "High-trust environment for B2B & consumer brand sponsorships",
        "Guests include Dr. Ehab Mosallam, Dr. Osama Taha, Dr. Luna El-Hifni & Elzuzzat",
      ],
      ar: [
        "حلقات الموسم الأول والثاني كاملة على قناة يوتيوب الرسمية",
        "بيئة حوارية رفيعة المستوى لرعايات الشركات والعلامات التجارية",
        "استضاف د. إيهاب مسلم، د. أسامة طه، د. لونا الحفني، والزوزات",
      ],
    },
    image: "/assets/el-turkaya/el-turkaya-dr-ehab-mosallam.jpg",
    imageAlt: {
      en: "El Turkaya episode hosted by Mohamed Elhagan",
      ar: "لقطة من برنامج التركاية تقديم محمد الهجان",
    },
    secondaryImage: "/assets/el-turkaya/el-turkaya-dr-luna-elhifni.jpg",
    brandLogo: "/assets/el-turkaya/el-turkaya-logo.png",
    accentColor: "#E24A4A",
    watchUrl: "https://www.youtube.com/watch?v=SmJjY26QbmM",
    watchLabel: {
      en: "Watch Featured Episode",
      ar: "شاهد الحلقة المميزة",
    },
    featuredVideoId: "el-turkaya-ehab-mosallam",
  },
  {
    id: "tabasam",
    number: "02",
    name: {
      en: "Tabasam (Tabsom)",
      ar: "برنامج تبسّم",
    },
    category: {
      en: "Flagship Humanitarian & Social Series · 95 Episodes",
      ar: "سلسلة اجتماعية وإنسانية رائدة · ٩٥ حلقة",
    },
    summary: {
      en: "A landmark 95-episode social and humanitarian digital series documenting spontaneous street encounters that highlight empathy, generosity, and human solidarity across everyday communities.",
      ar: "سلسلة رقمية إنسانية رائدة من ٩٥ حلقة توثق مواقف عفوية في الشارع تُبرز الشهامة والتعاطف والتكافل المجتمعي.",
    },
    promediaRole: {
      en: "Field cinematography, multi-angle capture, narrative post-production, and social distribution across YouTube and Facebook.",
      ar: "التصوير الميداني متعدد الزوايا، المونتاج القصصي المؤثر، والتوزيع الجماهيري عبر يوتيوب وفيسبوك.",
    },
    elhaganInvolvement: {
      en: "Creator, Host & Director — conceptualizing and directing 95 documented episodes including the flagship 'I'm Hungry' episode.",
      ar: "المبتكر والمقدّم والمخرج — أخرج ٩٥ حلقة موثّقة من بينها الحلقة الشهيرة «أنا جعان».",
    },
    highlights: {
      en: [
        "95 documented episodes in the official Tabasam YouTube playlist",
        "High emotional retention and organic community sharing",
        "Ideal blueprint for CSR & purpose-driven brand campaigns",
      ],
      ar: [
        "٩٥ حلقة موثّقة ضمن قائمة التشغيل الرسمية على يوتيوب",
        "معدلات تفاعل ومشاركة مجتمعية مرتفعة بفضل الصدق الإنساني",
        "نموذج مثالي لحملات المسؤولية المجتمعية والشراكات الهادفة",
      ],
    },
    image: "/assets/tabsom/tabasam-im-hungry.png",
    imageAlt: {
      en: "Tabasam flagship episode by Mohamed Elhagan and ProMedia",
      ar: "لقطة من برنامج تبسم لمحمد الهجان وبروميديا",
    },
    brandLogo: "/assets/tabsom/tabasam-logo.png",
    accentColor: "#0F766E",
    watchUrl: "https://www.youtube.com/playlist?list=PLYVpECjdY_0Qm__5MDs9cfGfvoNCqGeBU",
    watchLabel: {
      en: "Explore 95-Episode Playlist",
      ar: "استعرض قائمة الـ ٩٥ حلقة",
    },
  },
  {
    id: "regional-brand-campaigns",
    number: "03",
    name: {
      en: "Luxury Automotive & Regional Commercials",
      ar: "إعلانات السيارات الفاخرة والعلامات الإقليمية",
    },
    category: {
      en: "Commercial Film Production · Egypt & GCC",
      ar: "إنتاج الأفلام الإعلانية · مصر والخليج",
    },
    summary: {
      en: "High-craft commercial campaigns and brand films produced for regional and international names including Maserati, Jaguar, BMW, Alameed Coffee Kuwait, almentor, and Hesas Masr.",
      ar: "أفلام إعلانية وحملات تجارية عالية الجودة نفّذتها بروميديا لعلامات دولية وإقليمية مثل مازيراتي، جاكوار، BMW، بن العميد الكويت، المنتور، وحصص مصر.",
    },
    promediaRole: {
      en: "Creative direction, cinema production, lighting design, editing, color grading, and multi-format broadcast & digital delivery.",
      ar: "الإخراج الإبداعي، التصوير السينمائي، تصميم الإضاءة، المونتاج والتلوين، والتسليم للتلفزيون والمنصات الرقمية.",
    },
    elhaganInvolvement: {
      en: "Executive Producer & Creative Director overseeing visual quality and commercial alignment across regional markets.",
      ar: "المنتج المنفذ والمدير الإبداعي المشرف على الجودة البصرية وتوافق الحملة مع أهداف العلامة التجارية.",
    },
    highlights: {
      en: [
        "Documented commercial portfolio on ProMedia's official Vimeo",
        "Executed across Egypt, Kuwait, UAE & Saudi Arabia",
        "Spanning Automotive, F&B, EdTech, Banking & Real Estate",
      ],
      ar: [
        "أعمال موثّقة في الأرشيف الرسمي لبروميديا على Vimeo",
        "تنفيذ إقليمي عبر مصر والكويت والإمارات والسعودية",
        "تغطي قطاعات السيارات والأغذية والتعليم والبنوك والعقارات",
      ],
    },
    image: "/assets/campaigns/almentor-ad.png",
    imageAlt: {
      en: "almentor commercial campaign produced by ProMedia",
      ar: "حملة المنتور الإعلانية من إنتاج بروميديا",
    },
    secondaryImage: "/assets/campaigns/maserati-ad.png",
    accentColor: "#1E293B",
    watchUrl: "https://vimeo.com/promediaproduction",
    watchLabel: {
      en: "View ProMedia Vimeo Archive",
      ar: "استعرض أرشيف بروميديا على Vimeo",
    },
    featuredVideoId: "promedia-maserati-ad",
  },
];
