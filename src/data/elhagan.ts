import { BrandLogoItem, LocalizedText, TimelineEntry } from "./types";

/**
 * Verified Mohamed Elhagan Personal Brand Data
 * Extracted strictly from D:\mhare3\pro\الهجان\project-documents\VERIFIED_DATA.md
 * and D:\mhare3\pro\الهجان\src\data\verified-profile.ts.
 * ProMedia is the presenting identity only.
 */
export const ELHAGAN_PROFILE = {
  presentingLogo: "/assets/brand/promedia-logo.png",
  presentingName: "ProMedia",
  name: {
    en: "Mohamed Elhagan",
    ar: "محمد الهجان",
  } satisfies LocalizedText,
  tagline: {
    en: "Stories. Influence. Creative Vision.",
    ar: "قصص. تأثير. رؤية إبداعية.",
  } satisfies LocalizedText,
  quote: {
    en: "“I love to travel, and bring different cultures back to people.”",
    ar: "«أحب السفر، وأن أنقل الثقافات المختلفة إلى الناس.»",
  } satisfies LocalizedText,
  primaryTitle: {
    en: "Media Personality · Creative Director · Producer · Content Creator",
    ar: "إعلامي ومقدم برامج · مدير إبداعي · منتج · صانع محتوى",
  } satisfies LocalizedText,
  locations: {
    en: "Cairo · Paris · Since 2004",
    ar: "القاهرة · باريس · منذ ٢٠٠٤",
  } satisfies LocalizedText,
  officialPortfolio: "https://mohamed-elhagan.vercel.app/",
  contact: {
    email: "me@elhagan.com",
    egyptPhone: "+20 106 111 9700",
    egyptPhoneHref: "tel:+201061119700",
    whatsappDisplay: "+20 111 007 0072",
    whatsappHref: "https://wa.me/201110070072",
    francePhone: "+33 6 25 90 74 46",
    francePhoneHref: "tel:+33625907446",
  },
  roles: [
    { en: "Media Personality & TV Host", ar: "إعلامي ومقدم برامج" },
    { en: "Creative Director", ar: "مدير إبداعي" },
    { en: "Producer", ar: "منتج إعلامي" },
    { en: "Content Creator", ar: "صانع محتوى" },
    { en: "Digital Influencer", ar: "مؤثر رقمي" },
    { en: "Lecturer & Media Trainer", ar: "محاضر ومدرب إعلامي" },
    { en: "Marketing & Personal Brand Consultant", ar: "مستشار تسويق وهوية شخصية" },
    { en: "Public Speaker", ar: "متحدث عام" },
    { en: "Founder & CEO of ProMedia", ar: "المؤسس والرئيس التنفيذي لبروميديا" },
  ] satisfies LocalizedText[],
  bio: {
    lead: {
      en: "More than two decades of shaping stories, producing meaningful media, and connecting with millions across Egypt, Europe, and the Arab world.",
      ar: "أكثر من عشرين عامًا في صناعة القصص المؤثرة، والإنتاج الإعلامي الهادف، وبناء جسر حقيقي مع الملايين في مصر وأوروبا والعالم العربي.",
    },
    paragraph1: {
      en: "Since 2004, Mohamed Elhagan has stood at the intersection of television broadcasting, creative direction, and digital storytelling. Whether hosting flagship talk shows, directing documentaries, or capturing spontaneous human moments on the street, his voice is defined by authenticity, cultural depth, and emotional resonance.",
      ar: "منذ عام ٢٠٠٤، جمع محمد الهجان بين التقديم التلفزيوني، والإخراج الإبداعي، وصناعة المحتوى الرقمي. سواء في قيادة البرامج الحوارية، أو إخراج الأفلام الوثائقية، أو توثيق اللحظات الإنسانية الصادقة في الشارع، يتميز حضوره بالعفوية والعمق الثقافي والتأثير الحقيقي.",
    },
    paragraph2: {
      en: "His work spans Egypt, France, Spain, Kuwait, the UAE, and Saudi Arabia—from La Vie TV in Paris and Cordoba TV in Spain to Al Nahar TV, Eqraa TV, and leading regional brands—while mentoring the next generation of storytellers as a lecturer and public speaker.",
      ar: "تمتد مسيرته المهنية بين مصر وفرنسا وإسبانيا والكويت والإمارات والسعودية — من قناة La Vie TV في باريس وقناة قرطبة في إسبانيا إلى قناة النهار واقرأ والتعاون مع كبرى العلامات الإقليمية — إلى جانب دوره كمحاضر ومتحدث عام لتدريب صناع المحتوى.",
    },
  },
  experience: [
    {
      id: "exp-promedia",
      period: "2014 – Present",
      title: { en: "Founder & CEO", ar: "المؤسس والرئيس التنفيذي" },
      organization: { en: "ProMedia Production House", ar: "بروميديا للإنتاج الإعلامي" },
      location: { en: "Egypt · Regional", ar: "مصر · إقليمي" },
    },
    {
      id: "exp-tv-host",
      period: "2004 – Present",
      title: { en: "Producer & TV Host", ar: "منتج ومقدم برامج تلفزيونية" },
      organization: {
        en: "Al Nahar TV · Eqraa TV · EL NADA UAE · Alkhalijya KSA",
        ar: "قناة النهار · قناة اقرأ · قناة الندى الإمارات · قناة الخليجية السعودية",
      },
      location: { en: "Egypt · UAE · KSA", ar: "مصر · الإمارات · السعودية" },
    },
    {
      id: "exp-vas",
      period: "2011 – 2014",
      title: { en: "Executive Director", ar: "المدير التنفيذي" },
      organization: { en: "Value Added Services", ar: "Value Added Services" },
      location: { en: "Egypt – KSA", ar: "مصر – السعودية" },
    },
    {
      id: "exp-image",
      period: "2010 – 2014",
      title: { en: "Co-founder & CEO", ar: "الشريك المؤسس والرئيس التنفيذي" },
      organization: { en: "Image Media Production House", ar: "إيمدج ميديا للإنتاج الإعلامي" },
      location: { en: "Egypt", ar: "مصر" },
    },
    {
      id: "exp-cordoba",
      period: "2008 – 2010",
      title: { en: "Producer", ar: "منتج برامج" },
      organization: { en: "Cordoba TV", ar: "قناة قرطبة الفضائية" },
      location: { en: "Spain", ar: "إسبانيا" },
    },
    {
      id: "exp-lavie",
      period: "2004 – 2007",
      title: { en: "Producer & TV Host", ar: "منتج ومقدم برامج" },
      organization: { en: "La Vie TV", ar: "قناة La Vie TV" },
      location: { en: "France", ar: "فرنسا" },
    },
  ] satisfies TimelineEntry[],
  education: [
    {
      id: "edu-cicf",
      period: "2017 – 2019",
      title: { en: "Diploma of Direction", ar: "دبلوم الإخراج السينمائي والتلفزيوني" },
      organization: { en: "CICF", ar: "معهد CICF" },
      location: { en: "Paris, France", ar: "باريس، فرنسا" },
    },
    {
      id: "edu-cairo",
      period: "2008 – 2009",
      title: { en: "Diploma of Radio & TV", ar: "دبلوم الإذاعة والتلفزيون" },
      organization: { en: "Cairo University", ar: "جامعة القاهرة" },
      location: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
    },
    {
      id: "edu-ufc",
      period: "1999 – 2003",
      title: { en: "Bachelor of Egyptology", ar: "بكالوريوس علم المصريات" },
      organization: { en: "Université Française du Caire", ar: "الجامعة الفرنسية بالقاهرة" },
      location: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
    },
  ] satisfies TimelineEntry[],
  stats: [
    {
      id: "followers",
      target: 3,
      suffix: "M+",
      displayAr: "+3 مليون",
      label: { en: "Followers", ar: "متابع" },
      detail: {
        en: "Mohamed Elhagan's cumulative audience across social platforms",
        ar: "جمهور محمد الهجان التراكمي عبر منصات التواصل الاجتماعي",
      },
    },
    {
      id: "views",
      target: 1,
      suffix: "B+",
      displayAr: "+1 مليار",
      label: { en: "Video Views", ar: "مشاهدة" },
      detail: {
        en: "Reported cumulative views across Mohamed's shows & digital series",
        ar: "إجمالي المشاهدات المسجّلة لبرامج وسلاسل محمد الهجان",
      },
    },
    {
      id: "likes",
      target: 500,
      suffix: "M+",
      displayAr: "+500 مليون",
      label: { en: "Likes & Interactions", ar: "تفاعل وإعجاب" },
      detail: {
        en: "Reported audience engagement across Arabic & international audiences",
        ar: "إجمالي التفاعلات والإعجابات عبر الجمهور العربي والدولي",
      },
    },
    {
      id: "episodes",
      target: 488,
      suffix: "+",
      displayAr: "+488",
      label: { en: "Documented Episodes", ar: "حلقة موثّقة" },
      detail: {
        en: "Across 25 digital & television programs in his official catalog",
        ar: "ضمن ٢٥ برنامجًا وسلسلة في أرشيفه الرسمي على يوتيوب",
      },
    },
  ],
  statsDisclaimer: {
    en: "Source Disclosure: The 3M+ followers, 1B+ views, and 500M+ likes figures are reported cumulative portfolio statistics from Mohamed Elhagan's official supplied profile and are not independently verified live analytics.",
    ar: "إفصاح المصدر: أرقام (+3 مليون متابع، +1 مليار مشاهدة، +500 مليون تفاعل) تمثل إحصاءات تراكمية مُعلنة من الملف الرسمي لمحمد الهجان وليست قراءات تحليلية لحظية مستقلة.",
  } satisfies LocalizedText,
  elTurkaya: {
    logo: "/assets/el-turkaya/el-turkaya-logo.png",
    name: { en: "El Turkaya", ar: "برنامج التركاية" },
    subtitle: {
      en: "Mohamed Elhagan's Flagship Talk Show & Video Podcast",
      ar: "البرنامج الحواري والبودكاست الرائد لتقديم محمد الهجان",
    },
    description: {
      en: "Created and hosted by Mohamed Elhagan, El Turkaya dives into the real turning points behind remarkable careers—hosting entrepreneurs, marketing thinkers, surgeons, and major digital creators in unscripted, high-depth conversations.",
      ar: "برنامج حواري وبودكاست مرئي يقدّمه ويُبدعه محمد الهجان، يكشف فيه «التركاية» ونقطة التحول الحقيقية في مسيرة رواد الأعمال وخبراء التسويق والأطباء وأبرز صناع المحتوى من خلال حوارات إنسانية ومهنية عميقة.",
    },
    highlights: {
      en: [
        "Created, hosted & creatively directed by Mohamed Elhagan",
        "Season 1 & Season 2 streaming on @MohamedElhagan YouTube",
        "High-authority guests across business, medicine, coaching & digital media",
      ],
      ar: [
        "فكرة وتقديم وإشراف إبداعي لمحمد الهجان",
        "حلقات الموسم الأول والثاني كاملة على قناة محمد الهجان الرسمية",
        "حوارات معمّقة مع قادة أعمال وأطباء وخبراء تسويق وصناع محتوى",
      ],
    },
  },
  tabasam: {
    logo: "/assets/tabsom/tabasam-logo.png",
    name: { en: "Tabasam (Tabsom)", ar: "برنامج تبسّم" },
    viewsHighlight: {
      en: "118.3M Documented Views · 95 Episodes",
      ar: "118.3 مليون مشاهدة موثّقة · ٩٥ حلقة",
    },
    description: {
      en: "Created, hosted, and directed by Mohamed Elhagan — Tabasam is one of the region's most viral humanitarian street series, capturing genuine acts of generosity and empathy with individual episodes surpassing 10M–13M views.",
      ar: "من ابتكار وتقديم وإخراج محمد الهجان — يُعد برنامج «تبسّم» من أكثر البرامج الاجتماعية والإنسانية انتشارًا في العالم العربي، حيث يوثّق مواقف عفوية تُبرز الشهامة والتكافل بمشاهدات تتجاوز ١٠ إلى ١٣ مليون مشاهدة للحلقة الواحدة.",
    },
  },
};

export const COLLABORATION_LOGOS: BrandLogoItem[] = [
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
