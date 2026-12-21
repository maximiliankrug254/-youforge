"use client";

import { AnaHero } from "@/components/demo/strassen-galabau/AnaHero";
import { AnaDemoStrip } from "@/components/demo/strassen-galabau/AnaDemoStrip";
import { AnaMarquee } from "@/components/demo/strassen-galabau/AnaMarquee";
import { AnaStatement } from "@/components/demo/strassen-galabau/AnaStatement";
import { AnaCinema } from "@/components/demo/strassen-galabau/AnaCinema";
import { AnaPillars } from "@/components/demo/strassen-galabau/AnaPillars";
import { AnaAtelier } from "@/components/demo/strassen-galabau/AnaAtelier";
import { AnaServices } from "@/components/demo/strassen-galabau/AnaServices";
import { AnaProjects } from "@/components/demo/strassen-galabau/AnaProjects";
import { AnaFilmStrip } from "@/components/demo/strassen-galabau/AnaFilmStrip";
import { AnaGallery } from "@/components/demo/strassen-galabau/AnaGallery";
import { AnaProcess } from "@/components/demo/strassen-galabau/AnaProcess";
import { AnaOffer } from "@/components/demo/strassen-galabau/AnaOffer";
import { AnaAbout } from "@/components/demo/strassen-galabau/AnaAbout";
import { AnaContact } from "@/components/demo/strassen-galabau/AnaContact";
import { AnaStickyCta } from "@/components/demo/strassen-galabau/AnaStickyCta";
import { AnaDesktopCta } from "@/components/demo/strassen-galabau/AnaDesktopCta";
import { ANA_MARQUEE } from "@/components/demo/strassen-galabau/ana-content";

export function AnaPage() {
  return (
    <main className="relative pb-20 lg:pb-24">
      <AnaHero />
      <AnaDemoStrip />
      <AnaMarquee words={ANA_MARQUEE} />
      <AnaStatement />
      <AnaCinema />
      <AnaPillars />
      <AnaAtelier />
      <AnaServices />
      <AnaProjects />
      <AnaFilmStrip />
      <AnaGallery />
      <AnaProcess />
      <AnaOffer />
      <AnaAbout />
      <AnaContact />
      <AnaStickyCta />
      <AnaDesktopCta />
    </main>
  );
}
