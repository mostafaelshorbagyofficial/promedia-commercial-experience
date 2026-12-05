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

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pro-media.net";

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ProMedia | Commercial Media Production, Advertising & Influence",
    template: "%s | ProMedia",
  },
  description:
    "ProMedia Production House — commercial advertising, video production, digital shows, 4K podcasts, and influencer marketing across Egypt, the GCC, and Europe.",
  keywords: [
    "ProMedia",
    "ProMedia Production House",
    "Mohamed Elhagan",
    "Commercial Production Egypt",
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
    title: "ProMedia — Commercial Media Production, Advertising & Influence",
    description:
      "Connecting ambitious brands with commercial production, creative storytelling, and proven regional media influence.",
    images: [
      {
        url: "/assets/company/promedia-production-set.jpg",
        width: 1200,
        height: 630,
        alt: "ProMedia Production House",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProMedia | Commercial Media Production, Advertising & Influence",
    description:
      "Connecting ambitious brands with commercial production, creative storytelling, and proven regional media influence.",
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
