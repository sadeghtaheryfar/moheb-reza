import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";

export const metadata: Metadata = { title: "ثبت‌نام" };

export default function RegisterPage() {
  return (
    <InnerPage
      title="ثبت‌نام"
      lede="ثبت‌نام در سامانه هیئت محبان امام رضا (علیه‌السلام) از این بخش انجام می‌شود."
    />
  );
}
