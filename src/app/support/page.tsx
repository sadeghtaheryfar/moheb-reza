import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";

export const metadata: Metadata = { title: "پشتیبانی" };

export default function SupportPage() {
  return (
    <InnerPage
      title="پشتیبانی"
      lede="اگر در استفاده از سامانه به راهنمایی نیاز دارید، پشتیبانی هیئت محبان همراه شماست."
    />
  );
}
