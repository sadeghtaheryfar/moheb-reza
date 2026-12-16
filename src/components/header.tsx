"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { navItems, routes } from "@/config/routes";
import { HeaderFrame, HeaderPortrait } from "@/components/frames";
import { LoginIcon, MenuIcon, NavGlyph } from "@/components/icons";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const drawer = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab" || !drawer.current) return;
      const items = drawer.current.querySelectorAll<HTMLElement>("a, button");
      const edge = event.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <header className="header">
      <div className="header-inner">
        <HeaderFrame />
        <HeaderPortrait />
        <span className="pattern pattern-header" aria-hidden="true" />

        <Link href={routes.home} className="brand" aria-label="هیئت محبان امام رضا، صفحه اصلی">
          <span className="brand-mark" />
        </Link>

        <button
          type="button"
          className="menu-btn"
          aria-label="باز کردن منو"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(true)}
        >
          <MenuIcon open={false} />
        </button>

        <div className="scrim" data-open={open} onClick={() => setOpen(false)} />

        <div id="main-menu" ref={drawer} className="drawer" data-open={open}>
          <div className="drawer-head">
            <span className="drawer-logo">
              <span className="brand-mark" />
            </span>
            <p>
              هیئت محبان امام رضا
              <small>(علیه السلام)</small>
            </p>
            <button
              ref={closeBtn}
              type="button"
              className="menu-btn"
              aria-label="بستن منو"
              onClick={() => setOpen(false)}
            >
              <MenuIcon open />
            </button>
          </div>
          <nav className="nav" aria-label="ناوبری اصلی">
            {navItems.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                style={{ "--i": i } as CSSProperties}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <NavGlyph name={item.icon} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          <Link href={routes.login} className="drawer-login" onClick={() => setOpen(false)}>
            <LoginIcon className="login-ico" />
            <span>ورود به سامانه</span>
          </Link>
        </div>

        <Link href={routes.login} className="login-btn" hidden>
          <LoginIcon className="login-ico" />
          <span>
            ورود<span className="login-rest"> به سامانه</span>
          </span>
        </Link>
      </div>
    </header>
  );
}
