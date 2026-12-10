import { LindeFilm } from "@/components/demo/linde/LindeFilm";
import { LindeFooter } from "@/components/demo/linde/LindeFooter";
import { LindeHero } from "@/components/demo/linde/LindeHero";
import { LindeMarquee } from "@/components/demo/linde/LindeMarquee";
import { LindeNav } from "@/components/demo/linde/LindeNav";
import { LindeOrderProvider } from "@/components/demo/linde/linde-order";
import { LindePickup } from "@/components/demo/linde/LindePickup";
import { LindeRail } from "@/components/demo/linde/LindeRail";
import { LindeShelf } from "@/components/demo/linde/LindeShelf";
import { LindeSticky } from "@/components/demo/linde/LindeSticky";

export function LindePage() {
  return (
    <LindeOrderProvider>
      <LindeNav />
      <main className="pb-24 lg:pb-0">
        <LindeHero />
        <LindeMarquee />
        <LindeShelf />
        <LindeFilm />
        <LindeRail />
        <LindePickup />
        <LindeFooter />
      </main>
      <LindeSticky />
    </LindeOrderProvider>
  );
}
