import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/config/routes";
import { ChevronIcon, PeopleIcon, PersonIcon } from "@/components/icons";

const cards = [
  {
    id: "heyat",
    href: routes.login,
    title: "هیئت محبان امام رضا",
    suffix: "(علیه السلام)",
    image: "/images/card-heyat.webp",
    alt: "نمای شب دو گنبد طلایی حرم امام رضا علیه‌السلام",
    Icon: PeopleIcon,
    lines: ["معرفت، برنامه‌ریزی و مدیریت", "برای ارتقای فعالیت هیئت"],
    width: 182,
    curve: "M83 0C40 20 1.2 55 1.2 98C1.2 140 20 178 41 202",
  },
  {
    id: "ahd",
    href: routes.ahd,
    title: "عهد خدمت",
    suffix: "",
    image: "/images/card-ahd.webp",
    alt: "نمای شب گنبد و گلدسته حرم امام رضا علیه‌السلام",
    Icon: PersonIcon,
    lines: ["با هدف درگاه مردم در مسیر خدمت", "و عشق به امام رضا (علیه السلام)"],
    width: 217,
    curve: "M66 0C28 22 1.2 55 1.2 96C1.2 138 18 178 40 202",
  },
];

export function PortalCards() {
  return (
    <section className="cards" aria-label="درگاه‌های سامانه">
      {cards.map(({ id, href, title, suffix, image, alt, Icon, lines, width, curve }) => (
        <article key={id} className={`portal-card portal-${id}`}>
          <div className="portal-photo">
            <svg className="portal-defs" aria-hidden="true">
              <clipPath id={`clip-${id}`} clipPathUnits="objectBoundingBox">
                <path transform={`scale(${1 / width} ${1 / 202})`} d={`${curve}H${width}V0Z`} />
              </clipPath>
            </svg>
            <div className="portal-clip" style={{ "--clip": `url(#clip-${id})` } as CSSProperties}>
              <Image src={image} alt={alt} fill sizes="(max-width: 559px) 100vw, 420px" />
            </div>
            <svg className="portal-curve" viewBox={`0 0 ${width} 202`} aria-hidden="true">
              <path d={curve} fill="none" stroke="#e6c06a" strokeWidth="2.4" />
            </svg>
          </div>
          <div className="portal-copy">
            <div className="portal-head">
              <Icon className="portal-ico" />
              <h2>
                {title}
                {suffix && <small> {suffix}</small>}
              </h2>
            </div>
            <div className="portal-body">
              <p>
                {lines[0]}
                <br />
                {lines[1]}
              </p>
              <Link href={href} className="enter" aria-label={`ورود به سامانه ${title}`}>
                <span>ورود به سامانه</span>
                <span className="enter-ico">
                  <ChevronIcon />
                </span>
              </Link>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
