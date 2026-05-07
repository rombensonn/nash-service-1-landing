import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/Analytics";
import { CookieBanner } from "@/components/CookieBanner";
import { GoalTracker } from "@/components/GoalTracker";
import { TypographyGuard } from "@/components/TypographyGuard";
import { business, SITE_URL } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter"
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Автосервис и шиномонтаж в Долгопрудном — Наш Сервис № 1",
  description:
    "Наш Сервис № 1 — автосервис и шиномонтаж в Долгопрудном на Набережной, 29к1. Запись на шиномонтаж, диагностику ходовой, замену масла, тормоза, ремонт дисков и хранение шин",
  openGraph: {
    title: "Автосервис и шиномонтаж в Долгопрудном — Наш Сервис № 1",
    description:
      "Запись на шиномонтаж, диагностику ходовой, замену масла, тормоза, ремонт дисков и хранение шин на Набережной, 29к1.",
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: business.name,
    images: [
      {
        url: "/images/og-service.webp",
        width: 1200,
        height: 630,
        alt: "автосервис и шиномонтаж в Долгопрудном"
      }
    ]
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111827"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} safe-bottom antialiased`}>
        <a
          href="#main"
          className="focus-ring fixed left-4 top-4 z-[1000] -translate-y-24 rounded-md bg-white px-4 py-3 font-bold text-slate-950 shadow-lg focus-visible:translate-y-0"
        >
          К основному содержимому
        </a>
        {children}
        <TypographyGuard />
        <GoalTracker />
        <Analytics counterId={process.env.YANDEX_METRIKA_ID} />
        <CookieBanner />
      </body>
    </html>
  );
}
