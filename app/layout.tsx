import type { Metadata } from "next";
import { Footer } from "../components/site/Footer";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import YandexMetrika from "@/components/site/YandexMetrika";
import { siteName, siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteDescription =
  "Охотничьи угодья в Соколье: охота в Ленинградской области, Всеволожский район, на лося, кабана, пушнину и птицу с проживанием в гостевых домах.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Охота в Соколье — охотничьи угодья в Ленинградской области",
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
    shortcut: "/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName,
    url: "/",
    title: siteName,
    description: siteDescription,
    images: ["/logo.jpg"],
  },
  twitter: {
    card: "summary",
    title: siteName,
    description: siteDescription,
    images: ["/logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <YandexMetrika />
        <Footer />
      </body>
    </html>
  );
}
