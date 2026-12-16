import Link from "next/link";
import { routes } from "@/config/routes";

export function InnerPage({ title, lede }: { title: string; lede: string }) {
  return (
    <main className="inner">
      <article className="inner-card">
        <h1>{title}</h1>
        <p>{lede}</p>
        <Link href={routes.home} className="enter">
          <span>بازگشت به صفحه اصلی</span>
        </Link>
      </article>
    </main>
  );
}
