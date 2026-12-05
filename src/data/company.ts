import { BrandLogoItem, LocalizedText } from "./types";

export const BRAND_LOGOS: BrandLogoItem[] = [
  { name: "Al Jazeera", src: "/assets/brands/al-jazeera.png" },
  { name: "MBC Group", src: "/assets/brands/mbc-group.png" },
  { name: "Pepsi", src: "/assets/brands/pepsi.png" },
  { name: "Nestlé", src: "/assets/brands/nestle.png" },
  { name: "Alameed Coffee", src: "/assets/brands/alameed-coffee.png" },
  { name: "almentor", src: "/assets/brands/almentor.png" },
  { name: "Rotana", src: "/assets/brands/rotana.png" },
  { name: "Al Nahar TV", src: "/assets/brands/al-nahar.png" },
  { name: "Dubai Sports", src: "/assets/brands/dubai-sports.png" },
  { name: "AJ+", src: "/assets/brands/aj-plus.png" },
  { name: "Hesas Masr", src: "/assets/brands/hesas-masr.png" },
  { name: "5 Roosters", src: "/assets/brands/five-roosters.png" },
];

export const COMPANY_INFO = {
  name: "ProMedia",
  nameAr: "بروميديا",
  tagline: {
    en: "Produce · Create · Impact",
    ar: "إنتاج · إبداع · تأثير",
  } satisfies LocalizedText,
  foundedYear: "2014",
  bases: {
    en: "Cairo · Paris · GCC",
    ar: "القاهرة · باريس · الخليج",
  } satisfies LocalizedText,
  officialWebsite: "https://pro-media.net/",
  elhaganPortfolio: "https://mohamed-elhagan.vercel.app/",
  vimeoPortfolio: "https://vimeo.com/promediaproduction",
  logo: "/assets/brand/promedia-logo.png",
  contact: {
    primaryEmail: "me@elhagan.com",
    studioEmail: "hello@pro-media.com",
    egyptPhone: "+20 106 111 9700",
    egyptPhoneHref: "tel:+201061119700",
    whatsappDisplay: "+20 111 007 0072",
    whatsappHref: "https://wa.me/201110070072",
    francePhone: "+33 6 25 90 74 46",
    francePhoneHref: "tel:+33625907446",
  },
  hero: {
    eyebrow: {
      en: "PROMEDIA PRODUCTION HOUSE · EST. 2014",
      ar: "بروميديا للإنتاج الإعلامي · تأسست ٢٠١٤",
    },
    headlineLines: {
      en: ["WE CREATE STORIES.", "WE BUILD INFLUENCE.", "WE MOVE BRANDS FORWARD."],
      ar: ["نصنع القصص.", "نبني التأثير.", "نقود العلامات التجارية نحو الأمام."],
    },
    subtitle: {
      en: "A commercial media production house and digital marketing partner uniting cinema-grade filming, original shows, strategic advertising, and a managed network of 500+ creators across Egypt, the GCC, and Europe.",
      ar: "دار إنتاج إعلامي وشريك تسويق تجاري يجمع بين التصوير السينمائي، البرامج الأصلية، الإعلانات الاستراتيجية، وشبكة تضم أكثر من ٥٠٠ صانع محتوى ومؤثر عبر مصر والخليج وأوروبا.",
    },
    primaryCta: {
      en: "Explore Our Work",
      ar: "استكشف أعمالنا",
    },
    secondaryCta: {
      en: "Start a Campaign",
      ar: "ابدأ حملتك الآن",
    },
    highlights: [
      {
        value: { en: "2014", ar: "٢٠١٤" },
        label: { en: "Founded in Cairo", ar: "التأسيس في القاهرة" },
      },
      {
        value: { en: "500+", ar: "+500" },
        label: { en: "Creators & Influencers", ar: "صانع محتوى ومؤثر" },
      },
      {
        value: { en: "360°", ar: "°360" },
        label: { en: "Production to Distribution", ar: "من الإنتاج حتى الانتشار" },
      },
      {
        value: { en: "MENA · EU", ar: "الشرق الأوسط · أوروبا" },
        label: { en: "Egypt · GCC · France", ar: "مصر · الخليج · فرنسا" },
      },
    ],
  },
  founder: {
    eyebrow: {
      en: "MEDIA LEADERSHIP · FOUNDER & CEO",
      ar: "القيادة الإعلامية · المؤسس والرئيس التنفيذي",
    },
    headline: {
      en: "THE MEDIA MIND BEHIND PROMEDIA",
      ar: "العقل الإعلامي والإبداعي خلف بروميديا",
    },
    name: {
      en: "Mohamed Elhagan",
      ar: "محمد الهجان",
    },
    role: {
      en: "Founder & CEO of ProMedia · Creative Director · Media Personality · Producer",
      ar: "المؤسس والرئيس التنفيذي لبروميديا · مدير إبداعي · إعلامي · منتج",
    },
    summary: {
      en: "Operating across television, commercial directing, and digital media since 2004, Mohamed Elhagan gives ProMedia's commercial clients a rare advantage: executive creative direction paired with genuine on-screen authority.",
      ar: "بمسيرة تمتد منذ عام ٢٠٠٤ بين التلفزيون والإخراج الإعلاني والإعلام الرقمي، يمنح محمد الهجان عملاء بروميديا ميزة تنافسية نادرة تجمع بين الإخراج الإبداعي الاحترافي والمصداقية الجماهيرية الحقيقية.",
    },
    journey: {
      en: "From producing and hosting on Al Nahar TV, Eqraa TV, Cordoba TV (Spain), and La Vie TV (France) to establishing ProMedia Production House in 2014, he has led commercial campaigns, documentaries, and digital shows across Egypt, Kuwait, Saudi Arabia, the UAE, and France.",
      ar: "بدءًا من الإنتاج والتقديم التلفزيوني في قنوات النهار واقرأ وقرطبة (إسبانيا) وLa Vie TV (فرنسا) وصولًا إلى تأسيس بروميديا عام ٢٠١٤، قاد حملات إعلانية وأفلامًا وثائقية وبرامج رقمية عبر مصر والكويت والسعودية والإمارات وفرنسا.",
    },
    credentials: [
      {
        period: "2014 – Present",
        title: { en: "Founder & CEO — ProMedia Production House", ar: "المؤسس والرئيس التنفيذي — بروميديا للإنتاج الإعلامي" },
        location: { en: "Egypt · Regional & International", ar: "مصر · إقليمي ودولي" },
      },
      {
        period: "2004 – Present",
        title: { en: "Producer & TV Host — Al Nahar, Eqraa, Cordoba TV & La Vie TV", ar: "منتج ومقدم برامج — النهار واقرأ وقرطبة وLa Vie TV" },
        location: { en: "Egypt · France · Spain · GCC", ar: "مصر · فرنسا · إسبانيا · الخليج" },
      },
      {
        period: "2017 – 2019",
        title: { en: "Diploma of Direction — CICF Paris & Cairo University Radio/TV", ar: "دبلوم الإخراج — CICF باريس ودبلوم الإذاعة والتلفزيون جامعة القاهرة" },
        location: { en: "Paris · Cairo", ar: "باريس · القاهرة" },
      },
    ],
    portfolioCta: {
      en: "Official Personal Portfolio",
      ar: "الموقع الشخصي الرسمي",
    },
  },
  audienceImpact: {
    eyebrow: {
      en: "AUDIENCE & MEDIA IMPACT",
      ar: "الانتشار الجماهيري والتأثير الإعلامي",
    },
    headline: {
      en: "DISTRIBUTION POWER THAT MOVES AUDIENCES",
      ar: "قوة انتشار رقمي تحرّك الجمهور وتضاعف الأثر",
    },
    subtitle: {
      en: "ProMedia pairs studio production with established digital reach—turning brand messages into widely watched stories.",
      ar: "تدمج بروميديا بين جودة الإنتاج داخل الاستوديو وقوة الانتشار الرقمي لتحويل رسائل العلامات التجارية إلى قصص يتابعها الملايين.",
    },
    metrics: [
      {
        id: "followers",
        target: 3,
        suffix: "M+",
        displayAr: "+3 مليون",
        label: { en: "Followers", ar: "متابع" },
        detail: {
          en: "Reported cumulative audience across official profiles",
          ar: "جمهور تراكمي مُعلن عبر المنصات الرسمية",
        },
      },
      {
        id: "views",
        target: 1,
        suffix: "B+",
        displayAr: "+1 مليار",
        label: { en: "Video Views", ar: "مشاهدة" },
        detail: {
          en: "Reported cumulative views across shows, reels & campaigns",
          ar: "مشاهدات تراكمية للبرامج والحملات والمقاطع المرئية",
        },
      },
      {
        id: "likes",
        target: 500,
        suffix: "M+",
        displayAr: "+500 مليون",
        label: { en: "Likes & Engagement", ar: "تفاعل وإعجاب" },
        detail: {
          en: "Reported cumulative interactions across digital series",
          ar: "تفاعلات تراكمية مسجلة عبر السلاسل الرقمية",
        },
      },
    ],
    disclaimer: {
      en: "Source Disclosure: The 3M+ followers, 1B+ views, and 500M+ likes figures are reported cumulative portfolio statistics supplied by the official brand profile and are not independently verified live analytics.",
      ar: "إفصاح المصدر: أرقام (+3 مليون متابع، +1 مليار مشاهدة، +500 مليون تفاعل) هي إحصاءات تراكمية مُعلنة من الملف التعريفي الرسمي وليست قراءات تحليلية لحظية مستقلة.",
    },
  },
  whyPromedia: [
    {
      number: "01",
      title: { en: "In-House Production Infrastructure", ar: "بنية إنتاجية متكاملة داخل الاستوديو" },
      description: {
        en: "Dedicated Cairo studio, multi-camera 4K podcast suites, cinema lighting, color grading, and post-production without outsourcing bottlenecks.",
        ar: "استوديو مجهز في القاهرة، تصوير بودكاست 4K متعدد الكاميرات، إضاءة سينمائية، تلوين ومونتاج تحت إدارة واحدة.",
      },
    },
    {
      number: "02",
      title: { en: "Broadcast & Regional Commercial Pedigree", ar: "خبرة تلفزيونية وإعلانية إقليمية" },
      description: {
        en: "Documented commercial films and broadcast programs delivered across Egypt, Kuwait, Saudi Arabia, UAE, France, and Spain.",
        ar: "سجل موثّق من الإعلانات التجارية والبرامج التلفزيونية في مصر والكويت والسعودية والإمارات وفرنسا وإسبانيا.",
      },
    },
    {
      number: "03",
      title: { en: "500+ Managed Creator Ecosystem", ar: "شبكة تضم أكثر من ٥٠٠ صانع محتوى" },
      description: {
        en: "Direct access to vetted creators and influencers managed by ProMedia—enabling fast, brand-safe multi-creator campaign rollouts.",
        ar: "وصول مباشر لشبكة من المؤثرين وصناع المحتوى تُدار بواسطة بروميديا لتنفيذ حملات مؤثرة وآمنة للعلامات التجارية.",
      },
    },
    {
      number: "04",
      title: { en: "Original Show Formats That Hold Attention", ar: "برامج أصلية تصنع الارتباط الجماهيري" },
      description: {
        en: "From El Turkaya to Tabasam's 95 episodes, ProMedia builds formats audiences seek out voluntarily—ideal for native brand integration.",
        ar: "من برنامج التركاية إلى ٩٥ حلقة من تبسّم، تبتكر بروميديا قوالب يبحث عنها الجمهور بنفسه وتفتح بابًا للدمج الإعلاني الذكي.",
      },
    },
    {
      number: "05",
      title: { en: "Single Accountable Partner From Brief to Reach", ar: "شريك واحد مسؤول من الفكرة حتى الانتشار" },
      description: {
        en: "Strategy, scripting, filming, paid media activation, and creator distribution aligned under one creative direction.",
        ar: "الاستراتيجية، السيناريو، التصوير، الإعلانات الممولة، والتوزيع عبر المؤثرين ضمن رؤية إبداعية واحدة متماسكة.",
      },
    },
  ],
};
