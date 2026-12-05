import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Alexandria } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-alexandria",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pro-media.net";

export const viewport: Viewport = {
  themeColor: "#070709",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ProMedia | Advertising, Creative Production & Media Influence",
    template: "%s | ProMedia",
  },
  description:
    "ProMedia is a full-service media production house and commercial creative agency founded by Mohamed Elhagan. Advertising, cinema & commercial production, TV & digital shows, 4K podcasts, and influencer partnerships across Egypt, the GCC, and Europe.",
  keywords: [
    "ProMedia",
    "ProMedia Production House",
    "Mohamed Elhagan",
    "Commercial Production Egypt",
    "Creative Media Agency Cairo",
    "Influencer Marketing MENA",
    "El Turkaya",
    "Tabasam",
    "Advertising Agency Egypt GCC",
    "بروميديا للإنتاج الإعلامي",
    "محمد الهجان",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    url: SITE_URL,
    siteName: "ProMedia",
    title: "ProMedia — We Create Stories. We Build Influence. We Move Brands Forward.",
    description:
      "Commercial advertising, cinema production, digital shows, and influencer partnerships by ProMedia Production House.",
    images: [
      {
        url: "/assets/company/promedia-production-set.jpg",
        width: 1200,
        height: 630,
        alt: "ProMedia Production House — Commercial Digital Experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProMedia | Advertising, Creative Production & Media Influence",
    description:
      "Commercial advertising, cinema production, digital shows, and influencer partnerships by ProMedia Production House.",
    images: ["/assets/company/promedia-production-set.jpg"],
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
    "@type": "Organization",
    name: "ProMedia Production House",
    alternateName: "بروميديا للإنتاج الإعلامي",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/brand/promedia-logo.png`,
    foundingDate: "2014",
    founder: {
      "@type": "Person",
      name: "Mohamed Elhagan",
      url: "https://mohamed-elhagan.vercel.app/",
    },
    sameAs: [
      "https://pro-media.net/",
      "https://vimeo.com/promediaproduction",
      "https://www.youtube.com/@MohamedElhagan",
      "https://www.instagram.com/m.ellhagan/",
      "https://www.facebook.com/MohamedElhaganPromedia",
      "https://www.tiktok.com/@elhaganofficial",
      "https://www.linkedin.com/in/mohamed-mahmoud-elhagan-09ba2a338/",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+20-106-111-9700",
      email: "me@elhagan.com",
      contactType: "sales",
      areaServed: ["EG", "SA", "AE", "KW", "FR"],
      availableLanguage: ["English", "Arabic"],
    },
  };

  return (
    <html
      lang="en"
      dir="ltr"
      className={`${cormorant.variable} ${manrope.variable} ${alexandria.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#070709] text-[#f4f1ea] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
