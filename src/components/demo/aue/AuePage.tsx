import { AueBeat } from "@/components/demo/aue/AueBeat";
import { AueFilm } from "@/components/demo/aue/AueFilm";
import { AueFooter } from "@/components/demo/aue/AueFooter";
import { AueGrain } from "@/components/demo/aue/AueGrain";
import { AueHero } from "@/components/demo/aue/AueHero";
import { AueIntro } from "@/components/demo/aue/AueIntro";
import { AueMarquee } from "@/components/demo/aue/AueMarquee";
import { AueNav } from "@/components/demo/aue/AueNav";
import { AueOrderProvider } from "@/components/demo/aue/aue-order";
import { AueProgress } from "@/components/demo/aue/AueProgress";
import { AueRail } from "@/components/demo/aue/AueRail";
import { AueShelf } from "@/components/demo/aue/AueShelf";
import { AueSticky } from "@/components/demo/aue/AueSticky";
import { AueTermin } from "@/components/demo/aue/AueTermin";

export function AuePage() {
  return (
    <AueOrderProvider>
      <AueIntro />
      <AueGrain />
      <AueProgress />
      <AueNav />
      <main className="pb-24 lg:pb-0">
        <AueHero />
        <AueMarquee />
        <AueShelf />
        <AueBeat />
        <AueFilm />
        <AueRail />
        <AueTermin />
        <AueFooter />
      </main>
      <AueSticky />
    </AueOrderProvider>
  );
}
