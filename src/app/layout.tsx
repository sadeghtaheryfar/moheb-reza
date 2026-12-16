import type { Metadata } from "next";
import { Gulzar, Vazirmatn } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-vazir",
});

const gulzar = Gulzar({
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
  variable: "--font-gulzar",
});

export const metadata: Metadata = {
  title: {
    default: "سامانه هیئت محبان امام رضا (علیه‌السلام)",
    template: "%s | هیئت محبان امام رضا",
  },
  description:
    "سامانه هیئت محبان امام رضا علیه‌السلام؛ معرفت، برنامه‌ریزی و مدیریت برای ارتقای فعالیت هیئت، و درگاه عهد خدمت.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} ${gulzar.variable}`}>
      <body className={vazirmatn.className}>
        <a className="skip" href="#content">
          رفتن به محتوای اصلی
        </a>
        <div className="page">
          <Header />
          <div id="content" className="content">
            {children}
          </div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
