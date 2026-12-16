import Image from "next/image";
import { PlaqueFrame, Rosette } from "@/components/frames";

export function Hero() {
  return (
    <section className="hero" aria-label="معرفی سامانه">
      <div className="backdrop">
        <Image
          className="hero-img"
          src="/images/hero-sahn.webp"
          alt="صحن و گنبد طلایی حرم امام رضا علیه‌السلام هنگام غروب"
          fill
          sizes="(max-width: 979px) 240vw, 100vw"
          preload
        />
      </div>
      <svg className="wave wave-start" viewBox="0 0 640 200" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="wave-a" x1="0" y1="0" x2=".5" y2="1">
            <stop offset="0" stopColor="#0f6a3e" />
            <stop offset=".35" stopColor="#0a5230" />
            <stop offset="1" stopColor="#0a5230" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="wave-b" x1="0" y1="0" x2="1" y2=".4">
            <stop offset="0" stopColor="#06391f" stopOpacity=".9" />
            <stop offset="1" stopColor="#06391f" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 0C50 34 110 62 200 78C330 100 480 96 640 130V200H0Z" fill="url(#wave-a)" />
        <path d="M0 52C90 108 200 92 330 116C440 134 540 130 640 160V200H0Z" fill="url(#wave-b)" />
      </svg>
      <svg className="wave wave-end" viewBox="0 0 640 200" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="wave-c" x1="1" y1="0" x2=".4" y2="1">
            <stop offset="0" stopColor="#0b6a3f" stopOpacity=".75" />
            <stop offset="1" stopColor="#0b6a3f" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M640 0C590 40 520 60 420 92C300 130 160 120 0 160V200H640Z" fill="url(#wave-c)" />
        <path d="M640 64C560 96 480 110 380 130C260 154 120 150 0 180V200H640Z" fill="url(#wave-c)" />
      </svg>
      <span className="pattern pattern-hero" aria-hidden="true" />
      <div className="plaque">
        <PlaqueFrame />
        <div className="plaque-copy">
          <h1>
            سامانه هیئت محبان{" "}
            <em>
              امام رضا <small>(علیه السلام)</small>
            </em>
          </h1>
          <p>السلام علیک یا علی بن موسی الرضا</p>
        </div>
        <Rosette />
      </div>
    </section>
  );
}
