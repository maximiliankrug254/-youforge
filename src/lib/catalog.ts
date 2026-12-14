export type CatalogStyle = {
  slug: string;
  industry: string;
  title: string;
  line: string;
  href: string;
  image: string;
  width: number;
  height: number;
  /** z. B. Onepager — zusätzlich zur Branche */
  format?: string;
  /** Mehrere Demos unter einer TOC-Bezeichnung (z. B. International) */
  group?: string;
};

export type CatalogNavItem = {
  id: string;
  industry: string;
  format?: string;
  title?: string;
  demos: CatalogStyle[];
};

export function isExternalCatalogHref(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

/** Lookbook: eine Live-Demo pro Branche — außer gruppierte Einträge. */
export const catalogStyles: CatalogStyle[] = [
  {
    slug: "syn",
    industry: "Fashion",
    title: "Pyra",
    line: "Feuer, Riss, Drag — ein Shop der schlägt.",
    href: "/demo/syn",
    image: "/portfolio/syn-website.png",
    width: 1800,
    height: 1125,
  },
  {
    slug: "vault",
    industry: "Spirituosen",
    title: "Single Malt",
    line: "Drei Reifestufen, ein Haus.",
    href: "/demo/vault",
    image: "/portfolio/vault-website.png",
    width: 1800,
    height: 1125,
  },
  {
    slug: "lane",
    industry: "Gastro",
    title: "Night Kitchen",
    line: "Zwölf Stühle an der Glut.",
    href: "/demo/lane",
    image: "/portfolio/lane-website.png",
    width: 1800,
    height: 1125,
  },
  {
    slug: "tukan",
    industry: "Food",
    title: "TUKAN",
    line: "Maracuja, 0 g Zucker, 14 g Protein.",
    href: "/demo/tukan",
    image: "/demo/tukan/popsicle-hero.jpg",
    width: 1920,
    height: 1080,
    format: "Onepager",
  },
  {
    slug: "ast-asche",
    industry: "Manufaktur",
    title: "Holz & Ton",
    line: "Werkstatt, kein Shop-Raster.",
    href: "/demo/ast-asche",
    image: "/portfolio/ast-asche-website.png",
    width: 1800,
    height: 1125,
  },
  {
    slug: "salon",
    industry: "Salon",
    title: "Colour Atelier",
    href: "/demo/aurea",
    line: "Flagship statt Buchungs-Template.",
    image: "/portfolio/salon-website.png",
    width: 1800,
    height: 1125,
  },
  {
    slug: "wolff",
    industry: "Barber",
    title: "Herrenzimmer",
    href: "/demo/wolff",
    line: "Klinge, Leder, 1972.",
    image: "/portfolio/wolff-website.png",
    width: 1800,
    height: 1125,
  },
  {
    slug: "garten",
    industry: "Garten",
    title: "Grünwerk",
    line: "Handwerk, das man sofort sieht.",
    href: "/demo/garten",
    image: "/portfolio/garten-website.png",
    width: 1800,
    height: 1125,
  },
  {
    slug: "bestattung",
    industry: "Bestattung",
    title: "Begleitung",
    line: "Ruhig, klar, rund um die Uhr.",
    href: "/demo/bestattung",
    image: "/portfolio/bestattungs-website.png",
    width: 1800,
    height: 1125,
  },
  {
    slug: "fliesen",
    industry: "Fliesen",
    title: "Meisterbetrieb",
    line: "Bad, Stein, Präzision.",
    href: "/demo/fliesen",
    image: "/portfolio/fliesen-website.png",
    width: 1800,
    height: 1125,
  },
  {
    slug: "rs-entruempelung",
    industry: "Entrümpelung",
    title: "Raumklar",
    line: "Leer. Sauber. Bereit.",
    href: "/demo/rs-entruempelung",
    image: "/portfolio/rs-website.png",
    width: 1800,
    height: 1125,
  },
  {
    slug: "kfz",
    industry: "KFZ",
    title: "Spurwerk",
    line: "Karosserie, Werkstatt, Tuning.",
    href: "/demo/kfz",
    image: "/demo/kfz/hero-workshop.jpg",
    width: 1920,
    height: 1080,
    format: "Onepager",
  },
  {
    slug: "linde",
    industry: "Floristik",
    title: "Linde",
    line: "Strauß der Woche, 19,90 €, Abholung.",
    href: "/demo/linde",
    image: "/demo/linde/ranunkel-shop.jpg",
    width: 1800,
    height: 1200,
    format: "Onepager",
  },
  {
    slug: "aue",
    industry: "Heilpraktik",
    title: "Praxis Aue",
    line: "Termin, Dauer, Preis. Osteopathie und Gespräch.",
    href: "/demo/aue",
    image: "/demo/aue/erst.jpg",
    width: 1800,
    height: 1200,
    format: "Onepager",
  },
  {
    slug: "royal-spirit-ink",
    industry: "International",
    group: "international",
    title: "Royal Spirit",
    line: "Bali · Tattoo Studio, Ink und Piercing.",
    href: "/demo/royal-spirit-ink",
    image: "/portfolio/royal-spirit-website.jpg",
    width: 1920,
    height: 1080,
    format: "Tattoo",
  },
  {
    slug: "aprilia-rent",
    industry: "International",
    group: "international",
    title: "Aprilia",
    line: "Bali · Roller zur Villa. WhatsApp, fertig.",
    href: "https://aprilia-rent.vercel.app/en",
    image: "/portfolio/aprilia-rent-website.jpg",
    width: 1920,
    height: 1080,
    format: "Rent",
  },
];

/** TOC / Abschnitte: gruppierte Demos erscheinen einmal. */
export function getCatalogNavItems(
  styles: CatalogStyle[] = catalogStyles
): CatalogNavItem[] {
  const items: CatalogNavItem[] = [];
  const groupIndex = new Map<string, number>();

  for (const style of styles) {
    if (style.group) {
      const existing = groupIndex.get(style.group);
      if (existing !== undefined) {
        items[existing].demos.push(style);
        continue;
      }
      groupIndex.set(style.group, items.length);
      items.push({
        id: style.group,
        industry: style.industry,
        demos: [style],
      });
      continue;
    }

    items.push({
      id: style.slug,
      industry: style.industry,
      format: style.format,
      title: style.title,
      demos: [style],
    });
  }

  return items;
}
