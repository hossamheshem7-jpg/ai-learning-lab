import type { Metadata } from "next";
import { Geist_Mono, Tajawal } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "معمل الذكاء الاصطناعي | تعلّم وطبّق",
    template: "%s | معمل الذكاء الاصطناعي",
  },
  description:
    "منصة عربية تفاعلية لتعلّم الذكاء الاصطناعي وتطبيقه: دروس مبسطة، مختبر محادثة مع نماذج مجانية عبر OpenRouter، مولّد صور مجاني داخل الموقع عبر FLUX مع إمكانية رفع صورة لتعديلها، مكتبة مشاريع GitHub، واستوديو وسائط لنماذج الصور والفيديو المفتوحة المصدر.",
  keywords: [
    "ذكاء اصطناعي",
    "تعلم الآلة",
    "LLM",
    "وكلاء",
    "OpenRouter",
    "دروس عربية",
    "مولّد صور مجاني",
    "تعديل الصور بالذكاء الاصطناعي",
    "توليد الصور",
    "FLUX",
    "توليد الفيديو",
    "نماذج مفتوحة المصدر",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${tajawal.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
