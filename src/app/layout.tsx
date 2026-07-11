import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "کوئستو — ماجراجویی شهری | بازی‌های کاوش شهر به فارسی",
  description:
    "کوئستو (Questo) پلتفرم بازی‌های کاوش شهری در ایران. شهرها را از طریق ماموریت‌ها، معماها و شکار گنج کشف کنید. تهران و اصفهان — گردشگری، جواهرات پنهان، بازی فرار، معمای قتل و بیشتر.",
  keywords: [
    "کوئستو",
    "بازی شهری",
    "کاوش شهر",
    "گردشگری تهران",
    "گردشگری اصفهان",
    "شکار گنج",
    "بازی فرار",
    "معمای قتل",
    "Questo",
  ],
  authors: [{ name: "Questo Farsi" }],
  openGraph: {
    title: "کوئستو — ماجراجویی شهری",
    description: "شهرها را از طریق ماموریت‌ها و معماها کشف کنید.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body
        className={`${vazirmatn.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
        <SonnerToaster position="top-center" richColors />
      </body>
    </html>
  );
}
