import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Cairo } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mohamed-elhagan.vercel.app";

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ProMedia Presents — Mohamed Elhagan | Media Personality, Director & Storyteller",
    template: "%s | Mohamed Elhagan",
  },
  description:
    "Presented by ProMedia — Official commercial showcase of Mohamed Elhagan: media personality, creative director, producer, host of El Turkaya & Tabasam, with 3M+ followers and 1B+ reported views.",
  keywords: [
    "Mohamed Elhagan",
    "محمد الهجان",
    "ProMedia Presents Mohamed Elhagan",
    "El Turkaya",
    "التركاية",
    "Tabasam",
    "تبسم",
    "Creative Director Egypt",
    "Media Personality",
    "Brand Partnerships Mohamed Elhagan",
  ],
  openGraph: {
    type: "profile",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    url: SITE_URL,
    siteName: "ProMedia Presents — Mohamed Elhagan",
    title: "ProMedia Presents — Mohamed Elhagan",
    description:
      "Stories. Influence. Creative Vision. Explore Mohamed Elhagan's journey, audience impact, El Turkaya, Tabasam, and partnership opportunities.",
    images: [
      {
        url: "/assets/mohamed-el-hagan/mohamed-elhagan-studio.jpg",
        width: 1200,
        height: 630,
        alt: "Mohamed Elhagan — Presented by ProMedia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProMedia Presents — Mohamed Elhagan",
    description:
      "Stories. Influence. Creative Vision. Explore Mohamed Elhagan's media presence, El Turkaya, and Tabasam.",
    images: ["/assets/mohamed-el-hagan/mohamed-elhagan-studio.jpg"],
  },
  icons: {
    icon: "/assets/brand/promedia-logo.png",
    apple: "/assets/brand/promedia-logo.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mohamed Elhagan",
    alternateName: "محمد الهجان",
    jobTitle: "Media Personality, Creative Director & Producer",
    url: "https://mohamed-elhagan.vercel.app/",
    image: `${SITE_URL}/assets/mohamed-el-hagan/mohamed-elhagan-studio.jpg`,
    sameAs: [
      "https://www.youtube.com/@MohamedElhagan",
      "https://www.instagram.com/m.ellhagan/",
      "https://www.facebook.com/MohamedElhaganPromedia",
      "https://www.tiktok.com/@elhaganofficial",
      "https://www.linkedin.com/in/mohamed-mahmoud-elhagan-09ba2a338/",
      "https://x.com/mohamedelhagan2",
    ],
  };

  return (
    <html
      lang="en"
      dir="ltr"
      className={`${jakarta.variable} ${playfair.variable} ${cairo.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white text-[#0f172a] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
