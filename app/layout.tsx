import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Lexend, Source_Sans_3, Noto_Sans_Thai, Kanit } from "next/font/google";
import { LanguageProvider } from "@/components/language";
import { TopChrome } from "@/components/top-chrome";
import { FluidNav } from "@/components/fluid-nav";
import { SiteFooter } from "@/components/site-footer";
import { ScrollProgress } from "@/components/reveal";
import "./globals.css";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const notoThai = Noto_Sans_Thai({
  variable: "--font-thai",
  subsets: ["thai"],
  weight: ["300", "400", "500", "600", "700"],
});

// Display face for the Intro Overlay title only — modern, confident, Thai-native.
const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin", "thai"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Pico Technology World Co., Ltd. — Fire Protection Engineering, Bangkok",
  description:
    "Fire alarm, fire suppression, inspection and fire safety engineering in Thailand since 2000. NFPA-based design, licensed engineers, nationwide service from Bangkok.",
  icons: { icon: "/logo.png" },
};

// This site has no dark theme — without this, browsers/OSes with a system
// dark-mode preference will "force dark" the page themselves, which can
// reinterpret near-black brand colors (e.g. navy-900) as brighter, more
// saturated hues (headings rendering as vivid blue instead of near-black).
export const viewport: Viewport = {
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      data-scroll-behavior="smooth"
      className={`${lexend.variable} ${sourceSans.variable} ${notoThai.variable} ${kanit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-slate-900">
        <LanguageProvider>
          <ScrollProgress />
          <TopChrome />
          <FluidNav />
          <ViewTransition>
            <div className="flex-1">{children}</div>
          </ViewTransition>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
