import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";

export const metadata: Metadata = { title: "ورود به سامانه" };

export default function LoginPage() {
  return (
    <InnerPage
      title="ورود به سامانه"
      lede="درگاه ورود هیئت محبان امام رضا (علیه‌السلام) برای معرفت، برنامه‌ریزی و مدیریت فعالیت هیئت."
    />
  );
}
