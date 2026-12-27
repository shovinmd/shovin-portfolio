import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { AppMotionProvider } from "@/components/ui/MotionPrimitives";
import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#030504",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Software Developer | Full-Stack, AI & IoT`,
    template: `%s | ${profile.name}`,
  },
  description: profile.summary,
  keywords: [
    "Shovin Michel David",
    "Software Developer",
    "Full-Stack Developer",
    "Next.js Portfolio",
    "AI Developer",
    "Computer Vision",
    "ESP32 IoT",
    "Flutter",
    "AWIE Technology Studio",
    "Arcular+",
    "LAC-R",
    "GEM Buddy",
    "JunctionSense",
  ],
  authors: [{ name: profile.name, url: "https://github.com/shovinmd" }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: `${profile.name} Portfolio`,
    title: `${profile.name} — Software Developer | Full-Stack, AI & IoT`,
    description: profile.summary,
    images: [
      {
        url: "/images/shovin-portrait.png",
        width: 800,
        height: 1000,
        alt: profile.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Software Developer | Full-Stack, AI & IoT`,
    description: profile.summary,
    images: ["/images/shovin-portrait.png"],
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
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">
        <AppMotionProvider>{children}</AppMotionProvider>
      </body>
    </html>
  );
}
