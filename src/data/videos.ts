import { VideoItem } from "./types";

/**
 * Verified El Turkaya Official YouTube Episodes (hosted by Mohamed Elhagan)
 */
export const EL_TURKAYA_VIDEOS: VideoItem[] = [
  {
    id: "el-turkaya-ehab-mosallam",
    title: {
      en: "El Turkaya — Dr. Ehab Mosallam on Marketing, Management & Entrepreneurship",
      ar: "تركاية جديدة مع رائد الأعمال وخبير التسويق والإدارة د. إيهاب مسلم",
    },
    description: {
      en: "An in-depth conversation hosted by Mohamed Elhagan exploring practical marketing leadership and business experience.",
      ar: "حوار معمّق يقدّمه محمد الهجان حول خبرة السوق والتسويق والإدارة مع د. إيهاب مسلم.",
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
      en: "El Turkaya — Dr. Luna El-Hifni on Turning Passion Into a Competitive Brand",
      ar: "د. لونا الحفني — تركاية البيزنس والموازنة بين النجاح والحياة الشخصية",
    },
    description: {
      en: "Pharmacist and Mine Me founder Dr. Luna El-Hifni shares the real challenges of building a commercial brand.",
      ar: "قصة تحويل الشغف العلمي إلى علامة تجارية منافسة في السوق مع د. لونا الحفني.",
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
      ar: "الحلقة الأخيرة من الموسم الأول — رحلة د. أسامة طه",
    },
    description: {
      en: "Season 1 finale tracing Dr. Osama Taha's journey from medical school to becoming one of Egypt's prominent surgeons.",
      ar: "ختام الموسم الأول من التركاية في حوار استثنائي عن المسيرة الطبية والإنسانية للدكتور أسامة طه.",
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
      en: "Mohamed Elhagan sits down with popular creator duo Elzuzzat for an open conversation on digital stardom and craft.",
      ar: "لقاء خاص يجمع محمد الهجان مع الزوزات حول كواليس صناعة المحتوى والانتشار الرقمي.",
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
    id: "el-turkaya-nesma-khedr",
    title: {
      en: "El Turkaya — Nesma Khedr on Content Creation & Life Coaching",
      ar: "تركاية جديدة مع نسمة خضر — لايف كوتش وصانعة محتوى",
    },
    description: {
      en: "An engaging El Turkaya episode with content creator and life coach Nesma Khedr.",
      ar: "حلقة مميزة من برنامج التركاية مع صانعة المحتوى واللايف كوتش نسمة خضر.",
    },
    thumbnail: "/assets/el-turkaya/el-turkaya-nesma-khedr.jpg",
    videoUrl: "https://www.youtube.com/watch?v=ovGnS9MLJ1M",
    embedUrl: "https://www.youtube-nocookie.com/embed/ovGnS9MLJ1M?autoplay=1&rel=0",
    platform: "youtube",
    category: "el-turkaya",
    featured: false,
    duration: "53:29",
  },
];

/**
 * Verified Tabasam (Tabsom) Flagship Videos — sourced from official Tabasam video catalog
 */
export const TABASAM_VIDEOS: VideoItem[] = [
  {
    id: "tabasam-ana-ga3an",
    title: {
      en: "Tabasam — “I'm Hungry, Could You Spare a Loaf?”",
      ar: "تبسّم — أنا جعان ممكن تديني رغيف",
    },
    description: {
      en: "One of Mohamed Elhagan's most watched human-interest street episodes, capturing spontaneous kindness.",
      ar: "واحدة من أكثر حلقات برنامج تبسّم مشاهدة وتأثيرًا في الشارع المصري.",
    },
    thumbnail: "/assets/tabsom/videos/fb_829432828431350.jpg",
    videoUrl: "https://www.facebook.com/MohamedElhaganPromedia/videos/829432828431350/",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2FMohamedElhaganPromedia%2Fvideos%2F829432828431350%2F&show_text=false&autoplay=true",
    platform: "facebook",
    category: "tabasam",
    featured: true,
    viewsBadge: { en: "13M Views (Reported)", ar: "13M مشاهدة (موثّقة)" },
  },
  {
    id: "tabasam-ne3met-ommy",
    title: {
      en: "Tabasam — A Mother's Blessing Above All",
      ar: "تبسّم — وتفضل نعمة أمي أكبر نعمة",
    },
    description: {
      en: "Emotional Tabasam reel highlighting gratitude and family bonds.",
      ar: "حلقة إنسانية مؤثرة من برنامج تبسّم تحتفي بقيمة الأم والامتنان.",
    },
    thumbnail: "/assets/tabsom/videos/fb_667876061956479.jpg",
    videoUrl: "https://www.facebook.com/reel/667876061956479/",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F667876061956479%2F&show_text=false&autoplay=true",
    platform: "facebook",
    category: "tabasam",
    featured: true,
    viewsBadge: { en: "10M Views (Reported)", ar: "10M مشاهدة (موثّقة)" },
  },
  {
    id: "tabasam-gift-12",
    title: {
      en: "Tabasam — The Gift Series (Episode 12)",
      ar: "تبسّم — سلسلة الهدية (الحلقة ١٢)",
    },
    description: {
      en: "Flagship episode from Mohamed Elhagan's Gift series spreading joy in everyday neighborhoods.",
      ar: "حلقة بارزة من سلسلة «الهدية» ضمن برنامج تبسّم لمحمد الهجان.",
    },
    thumbnail: "/assets/tabsom/videos/fb_433748874905377.jpg",
    videoUrl: "https://www.facebook.com/MohamedElhaganPromedia/videos/433748874905377/",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2FMohamedElhaganPromedia%2Fvideos%2F433748874905377%2F&show_text=false&autoplay=true",
    platform: "facebook",
    category: "tabasam",
    featured: false,
    viewsBadge: { en: "9.9M Views (Reported)", ar: "9.9M مشاهدة (موثّقة)" },
  },
  {
    id: "tabasam-gift-32",
    title: {
      en: "Tabasam — The Gift Series (Episode 32)",
      ar: "تبسّم — سلسلة الهدية (الحلقة ٣٢)",
    },
    description: {
      en: "Heartwarming community story from the Tabasam Gift series.",
      ar: "موقف إنساني ملهم من سلسلة الهدية في برنامج تبسّم.",
    },
    thumbnail: "/assets/tabsom/videos/fb_1721531988297028.jpg",
    videoUrl: "https://www.facebook.com/MohamedElhaganPromedia/videos/1721531988297028/",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2FMohamedElhaganPromedia%2Fvideos%2F1721531988297028%2F&show_text=false&autoplay=true",
    platform: "facebook",
    category: "tabasam",
    featured: false,
    viewsBadge: { en: "7.5M Views (Reported)", ar: "7.5M مشاهدة (موثّقة)" },
  },
  {
    id: "tabasam-mother-story",
    title: {
      en: "Tabasam — Respect & Compassion in Everyday Life",
      ar: "تبسّم — هو في حد يقول على أمه كده",
    },
    description: {
      en: "Social awareness episode sparking millions of views and community discussion.",
      ar: "تجربة اجتماعية مؤثرة حققت تفاعلًا واسعًا وملايين المشاهدات.",
    },
    thumbnail: "/assets/tabsom/videos/fb_894721365440716.jpg",
    videoUrl: "https://www.facebook.com/reel/894721365440716",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F894721365440716&show_text=false&autoplay=true",
    platform: "facebook",
    category: "tabasam",
    featured: false,
    viewsBadge: { en: "4.3M Views (Reported)", ar: "4.3M مشاهدة (موثّقة)" },
  },
  {
    id: "tabasam-gift-11",
    title: {
      en: "Tabasam — The Gift Series (Episode 11)",
      ar: "تبسّم — سلسلة الهدية (الحلقة ١١)",
    },
    description: {
      en: "Authentic street encounter celebrating generosity and human warmth.",
      ar: "لقطات عفوية صادقة تحتفي بالكرم والشهامة ضمن حلقات تبسّم.",
    },
    thumbnail: "/assets/tabsom/videos/fb_1323876141473819.jpg",
    videoUrl: "https://www.facebook.com/MohamedElhaganPromedia/videos/1323876141473819/",
    embedUrl:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2FMohamedElhaganPromedia%2Fvideos%2F1323876141473819%2F&show_text=false&autoplay=true",
    platform: "facebook",
    category: "tabasam",
    featured: false,
    viewsBadge: { en: "2.9M Views (Reported)", ar: "2.9M مشاهدة (موثّقة)" },
  },
];

/**
 * Mohamed Elhagan's Documentaries, Brand Directing & Media Insights
 */
export const OTHER_PORTFOLIO_VIDEOS: VideoItem[] = [
  {
    id: "doc-wogoh-shawky",
    title: {
      en: "Wogoh Shawky — Cultural Documentary",
      ar: "وجوه شوقي — فيلم وثائقي ثقافي",
    },
    description: {
      en: "Production & Creative Direction by Mohamed Elhagan.",
      ar: "الإنتاج والإخراج الإبداعي لمحمد الهجان.",
    },
    thumbnail: "/assets/documentaries/wogoh-shawky.png",
    videoUrl: "https://vimeo.com/302573154",
    embedUrl: "https://player.vimeo.com/video/302573154?autoplay=1&title=0&byline=0&portrait=0",
    platform: "vimeo",
    category: "documentaries",
    featured: false,
  },
  {
    id: "doc-naguib-elrihany",
    title: {
      en: "Naguib Elrihany — Philosopher of Laughter",
      ar: "نجيب الريحاني — فيلسوف الضحك",
    },
    description: {
      en: "Biographical documentary celebrating Egyptian cinema & theatre icon Naguib Elrihany.",
      ar: "فيلم وثائقي يتناول المسيرة الفنية والإنسانية لرائد المسرح المصري نجيب الريحاني.",
    },
    thumbnail: "/assets/documentaries/naguib-elrihany.png",
    videoUrl: "https://vimeo.com/302214809",
    embedUrl: "https://player.vimeo.com/video/302214809?autoplay=1&title=0&byline=0&portrait=0",
    platform: "vimeo",
    category: "documentaries",
    featured: false,
  },
  {
    id: "doc-bmw-kuwait",
    title: {
      en: "BMW Kuwait — 30 Years Heritage Documentary",
      ar: "BMW الكويت — وثائقي ٣٠ عامًا",
    },
    description: {
      en: "Commemorative documentary chronicling three decades of BMW heritage in Kuwait.",
      ar: "فيلم وثائقي يوثّق ثلاثة عقود من حضور علامة BMW في دولة الكويت.",
    },
    thumbnail: "/assets/documentaries/bmw-kuwait-30-years.png",
    videoUrl: "https://vimeo.com/303164352",
    embedUrl: "https://player.vimeo.com/video/303164352?autoplay=1&title=0&byline=0&portrait=0",
    platform: "vimeo",
    category: "documentaries",
    featured: false,
  },
  {
    id: "brand-almentor",
    title: {
      en: "almentor — Commercial Brand Film",
      ar: "حملة منصة المنتور (almentor)",
    },
    description: {
      en: "Creative direction & production for the leading Arab online learning platform.",
      ar: "إخراج إبداعي وإنتاج إعلاني لمنصة المنتور الرائدة في التعليم الإلكتروني.",
    },
    thumbnail: "/assets/campaigns/almentor-ad.png",
    videoUrl: "https://vimeo.com/533097636",
    embedUrl: "https://player.vimeo.com/video/533097636?autoplay=1&title=0&byline=0&portrait=0",
    platform: "vimeo",
    category: "brand-media",
    featured: false,
  },
  {
    id: "brand-maserati",
    title: {
      en: "Maserati — Luxury Automotive Commercial",
      ar: "فيلم إعلاني لعلامة مازيراتي",
    },
    description: {
      en: "Cinematic automotive film directed and produced for Maserati.",
      ar: "إعلان سينمائي لسيارات مازيراتي الفاخرة.",
    },
    thumbnail: "/assets/campaigns/maserati-ad.png",
    videoUrl: "https://vimeo.com/303163833",
    embedUrl: "https://player.vimeo.com/video/303163833?autoplay=1&title=0&byline=0&portrait=0",
    platform: "vimeo",
    category: "brand-media",
    featured: false,
  },
  {
    id: "demagh-media-followers",
    title: {
      en: "Demagh Media — 6 Steps to Grow Your Audience",
      ar: "دماغ ميديا — ٦ خطوات لبناء جمهورك الرقمي",
    },
    description: {
      en: "Practical digital storytelling and audience insights from Mohamed Elhagan.",
      ar: "نصائح عملية في صناعة المحتوى وبناء الجمهور من سلسلة دماغ ميديا.",
    },
    thumbnail: "/assets/thumbnails/demagh-media-followers.jpg",
    videoUrl: "https://www.youtube.com/watch?v=15XnHfA5USQ",
    embedUrl: "https://www.youtube-nocookie.com/embed/15XnHfA5USQ?autoplay=1&rel=0",
    platform: "youtube",
    category: "brand-media",
    featured: false,
    duration: "1:34",
  },
];
