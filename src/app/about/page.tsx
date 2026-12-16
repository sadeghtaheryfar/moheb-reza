import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";

export const metadata: Metadata = { title: "درباره سامانه" };

export default function AboutPage() {
  return (
    <InnerPage
      title="درباره سامانه"
      lede="سامانه هیئت محبان امام رضا (علیه‌السلام) برای معرفت، برنامه‌ریزی و مدیریت فعالیت هیئت، و خدمت عاشقانه به زائران حضرت رضا شکل گرفته است."
    />
  );
}
