import AnalyticsSettingsLink from "@/app/_components/AnalyticsSettingsLink";
import AnalyticsConsent from "@/app/_components/AnalyticsConsent";
import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "../globals.css";
import { CONTACT_EMAIL } from "@/app/_lib/contact";
import { siteJsonLd } from "@/app/_lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const SITE_URL = "https://runtomax.com";
const OG_IMAGE = `${SITE_URL}/og-runtomax.png`;

const description = "Build a running plan around your race, schedule and recent runs. Record on Apple Watch or iPhone, import Garmin runs and try your first week free.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RunToMax | Running Coach for Apple Watch, iPhone and Garmin",
    template: "%s | RunToMax",
  },
  description,
  applicationName: "RunToMax",
  authors: [{ name: "Hidai Bar-Mor" }],
  creator: "Hidai Bar-Mor",
  publisher: "RunToMax",
  keywords: [
    "Apple Watch running app",
    "running coach app",
    "adaptive training plan",
    "marathon training plan",
    "half marathon training plan",
    "VO2 max Apple Watch",
    "training load",
    "HR zones",
    "structured workouts Apple Watch",
    "track mode running app",
    "iPhone running app",
    "race-watch-grade running app",
  ],
  category: "fitness",
  alternates: { canonical: "/", languages: { en: "/", fr: "/fr/", "x-default": "/" } },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "RunToMax",
    title: "RunToMax | Running Coach for Apple Watch, iPhone and Garmin",
    description,
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Run stronger and stay consistent with RunToMax",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RunToMax | Running Coach for Apple Watch, iPhone and Garmin",
    description,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = siteJsonLd("en", CONTACT_EMAIL);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${bebas.variable}`}>
      <body className="antialiased bg-black text-white selection:bg-[#1FE26C] selection:text-black overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <AnalyticsSettingsLink lang="en" />
        <AnalyticsConsent lang="en" />
      </body>
    </html>
  );
}
