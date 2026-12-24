import { Gallery } from "@/components/gallery";
import { Greeting } from "@/components/greeting";
import { Hero } from "@/components/hero";
import { loadCards, loadLogos } from "@/lib/assets";

export default function HomePage() {
  return (
    <main>
      <Hero logos={loadLogos()} />
      <Greeting />
      <Gallery cards={loadCards()} />
      <footer className="bg-night-deep px-6 py-8 text-center text-[15px] text-cream/80">
        Giáng sinh 2026, từ Phúc Thiện Pharma, Phúc Thịnh Vaccine và 3D Tech Vision.
      </footer>
    </main>
  );
}
