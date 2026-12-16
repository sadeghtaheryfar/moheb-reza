import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";

export const metadata: Metadata = { title: "ارتباط با ما" };

export default function ContactPage() {
  return (
    <InnerPage
      title="ارتباط با ما"
      lede="برای پرسش، پیشنهاد یا هماهنگی با هیئت محبان امام رضا (علیه‌السلام) از راه‌های ارتباطی سامانه استفاده کنید."
    />
  );
}
