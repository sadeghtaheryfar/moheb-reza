export const routes = {
  home: "/",
  about: "/about",
  guide: "/guide",
  contact: "/contact",
  login: "/login",
  register: "/register",
  support: "/support",
  ahd: "/ahd",
} as const;

export const navItems = [
  { href: routes.home, label: "صفحه اصلی", icon: "home" },
  { href: routes.about, label: "درباره سامانه", icon: "info" },
  { href: routes.guide, label: "راهنمای استفاده", icon: "book" },
  { href: routes.contact, label: "ارتباط با ما", icon: "headset" },
] as const;

export type NavIcon = (typeof navItems)[number]["icon"];
