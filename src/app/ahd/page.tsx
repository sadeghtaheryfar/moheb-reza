import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";

export const metadata: Metadata = { title: "عهد خدمت" };

export default function AhdPage() {
  return (
    <InnerPage
      title="عهد خدمت"
      lede="درگاه عهد خدمت، مسیر دوم خدمت و عشق به امام رضا (علیه‌السلام) برای همراهی در کار هیئت است."
    />
  );
}
