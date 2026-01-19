import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ali Mohmed AI | محرر وسائط ذكي",
  description:
    "منصة ويب متكاملة لتحرير الصور والفيديوهات بالذكاء الاصطناعي مع واجهة محادثة تفاعلية وتحديثات مستمرة.",
  metadataBase: new URL("https://agentic-a2d220ee.vercel.app"),
  openGraph: {
    title: "Ali Mohmed AI | محرر وسائط ذكي",
    description:
      "اختبر قوة الذكاء الاصطناعي لتحسين الصور والفيديوهات في واجهة واحدة تشبه تجارب الدردشة الحديثة.",
    url: "https://agentic-a2d220ee.vercel.app",
    siteName: "Ali Mohmed AI",
    locale: "ar_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ali Mohmed AI | محرر وسائط ذكي",
    description:
      "أدوات متقدمة لتحرير الصور والفيديوهات مع مساعد ذكي وتحديثات متواصلة.",
  },
  keywords: [
    "تحرير الصور",
    "تحرير الفيديو",
    "ذكاء اصطناعي",
    "ali mohmed ai",
    "محرر وسائط",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-100`}
      >
        {children}
      </body>
    </html>
  );
}
