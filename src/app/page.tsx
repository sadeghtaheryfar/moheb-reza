import { Hero } from "@/components/hero";
import { PortalCards } from "@/components/portal-cards";
import { QuickActions } from "@/components/quick-actions";

export default function HomePage() {
  return (
    <main className="home">
      <Hero />
      <PortalCards />
      <QuickActions />
    </main>
  );
}
