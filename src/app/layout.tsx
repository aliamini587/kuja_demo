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
  title: "کوجا — ماجراجویی شهری | بازی‌های کاوش شهر به فارسی",
  description:
    "کوجا (Kooja) پلتفرم بازی‌های کاوش شهری در ایران. شهرها را از طریق ماموریت‌ها، معماها و شکار گنج کشف کنید. تهران، اصفهان، کیاسر و نوشهر — گردشگری مسئولانه، جواهرات پنهان، بازی فرار، معمای قتل و بیشتر.",
  keywords: [
    "کوجا",
    "بازی شهری",
    "کاوش شهر",
    "گردشگری تهران",
    "گردشگری اصفهان",
    "گردشگری کیاسر",
    "گردشگری نوشهر",
    "گردشگری مسئولانه",
    "جنگل هیرکانی",
    "شکار گنج",
    "بازی فرار",
    "معمای قتل",
  ],
  authors: [{ name: "Kooja" }],
  icons: {
    icon: [
      { url: "/favicon.jpg", type: "image/jpeg" },
    ],
    shortcut: ["/favicon.jpg"],
    apple: ["/favicon.jpg"],
  },
  openGraph: {
    title: "کوجا — ماجراجویی شهری",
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
