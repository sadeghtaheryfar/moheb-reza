import Link from "next/link";
import { routes } from "@/config/routes";
import { BookIcon, HeadsetIcon, ShieldIcon } from "@/components/icons";

const actions = [
  { href: routes.register, label: "ثبت‌نام", Icon: ShieldIcon },
  { href: routes.guide, label: "راهنما", Icon: BookIcon },
  { href: routes.support, label: "پشتیبانی", Icon: HeadsetIcon },
];

export function QuickActions() {
  return (
    <section className="quick" aria-label="دسترسی سریع">
      <span className="rule rule-start" aria-hidden="true" />
      {actions.map(({ href, label, Icon }) => (
        <Link key={href} href={href} className="pill">
          <Icon />
          <span>{label}</span>
        </Link>
      ))}
      <span className="rule rule-end" aria-hidden="true" />
    </section>
  );
}
