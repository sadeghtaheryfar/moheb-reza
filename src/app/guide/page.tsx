import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";

export const metadata: Metadata = { title: "راهنمای استفاده" };

export default function GuidePage() {
  return (
    <InnerPage
      title="راهنمای استفاده"
      lede="در این بخش مراحل کار با سامانه، از ثبت‌نام تا پیگیری فعالیت هیئت، به زبان ساده توضیح داده می‌شود."
    />
  );
}
