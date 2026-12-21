import { ANA_DEMO } from "@/components/demo/strassen-galabau/ana-config";

const BASE = ANA_DEMO.assetsBase;

/**
 * Freie Stock-Motive (Pexels / Mixkit / Garten-Demo).
 * Keine Kundenfotos, keine Firmenbeschriftung.
 */
export const ANA_IMG = {
  hero: `${BASE}/px-36861831.jpg`,
  heroAlt: "Asphaltkolonne bei Straßenbauarbeiten in einer Wohnstraße",
  excavator: `${BASE}/px-36657008.jpg`,
  excavatorWork: `${BASE}/still-excavator.jpg`,
  sand: `${BASE}/still-timelapse.jpg`,
  pavingWet: `${BASE}/px-36779943.jpg`,
  driveway: `${BASE}/px-8092378.jpg`,
  steps: `${BASE}/gala-stufen.jpg`,
  path: `${BASE}/px-32959283.jpg`,
  lawn: `${BASE}/px-280222.jpg`,
  wall: `${BASE}/gala-hang.jpg`,
  terrace: `${BASE}/gala-hof.jpg`,
  detail: `${BASE}/px-14492862.jpg`,
  workClose: `${BASE}/still-paving.jpg`,
  site: `${BASE}/px-34053335.jpg`,
  stones: `${BASE}/px-14776796.jpg`,
  finish: `${BASE}/gala-ziegelweg.jpg`,
  edge: `${BASE}/px-14492862.jpg`,
  yard: `${BASE}/gala-hof.jpg`,
  build: `${BASE}/px-2219024.jpg`,
  build2: `${BASE}/px-585419.jpg`,
  handwork: `${BASE}/still-paving.jpg`,
  trench: `${BASE}/still-dig.jpg`,
  prep: `${BASE}/still-timelapse.jpg`,
  crew: `${BASE}/px-36861831.jpg`,
  asphalt: `${BASE}/px-36861831.jpg`,
  asphaltTruck: `${BASE}/px-34053335.jpg`,
  cobble: `${BASE}/px-35995969.jpg`,
  beds: `${BASE}/gala-beete.jpg`,
  park: `${BASE}/gala-park.jpg`,
  gravelPath: `${BASE}/gala-kiesweg.jpg`,
  hedge: `${BASE}/px-33162373.jpg`,
  lawnPark: `${BASE}/gala-rasen.jpg`,
  logo: `${BASE}/logo.png`,
  atmSite: `${BASE}/still-dig.jpg`,
  atmCrane: `${BASE}/still-drone.jpg`,
  atmPaving: `${BASE}/still-paving.jpg`,
  atmGarden: `${BASE}/gala-park.jpg`,
  atmLawn: `${BASE}/gala-rasen.jpg`,
  atmTerrace: `${BASE}/gala-hof.jpg`,
  atmPool: `${BASE}/gala-park.jpg`,
  atmWorker: `${BASE}/px-585419.jpg`,
  atmTools: `${BASE}/still-paving.jpg`,
  atmGravel: `${BASE}/px-1029604.jpg`,
} as const;

/** Freie Stock-Filme (Pexels / Mixkit) — Atmosphäre, nicht Kundenbaustelle */
export const ANA_FILM = {
  hero: `${BASE}/film-paving.mp4`,
  excavator: `${BASE}/film-excavator.mp4`,
  dig: `${BASE}/film-dig.mp4`,
  timelapse: `${BASE}/film-timelapse.mp4`,
  green: `${BASE}/film-green.mp4`,
  drone: `${BASE}/film-drone.mp4`,
} as const;

export const ANA_CINEMA = [
  {
    src: ANA_FILM.hero,
    title: "Pflaster",
    text: "Stein für Stein. Unterbau, Fuge, Kante.",
  },
  {
    src: ANA_FILM.excavator,
    title: "Gerät",
    text: "Erdreich bewegen. Fläche schaffen.",
  },
  {
    src: ANA_FILM.green,
    title: "Grün",
    text: "Landschaft, die bleibt.",
  },
] as const;

export const ANA_MARQUEE = [
  "Pflasterung",
  "Asphalt",
  "Hofeinfahrt",
  "Bordstein",
  "Baggerarbeiten",
  "Naturstein",
  "Beton",
  "Entwässerung",
  "Gartengestaltung",
  "Wege",
  "GaLaBau",
  "Musterstadt",
] as const;

export const ANA_STATEMENT = {
  eyebrow: "Was wir tun",
  lines: ["Jedes Grundstück", "hat seine Eigenheiten.", "Wir setzen sie um."],
  text: "Ob Hofeinfahrt, Wohnstraße oder Gartenweg — zuerst kommen Untergrund, Entwässerung und Nutzung. Danach Stein, Asphalt oder Grün. Diese Demo zeigt den Auftritt, nicht einen echten Betrieb.",
} as const;

export const ANA_PILLARS = [
  {
    id: "pflaster",
    index: "01",
    title: "Pflaster & Naturstein",
    claim: "Wege, Höfe und Einfahrten.",
    text: "Pflastersteine in Einfahrten, Wegen und Höfen — mit tragfähigem Unterbau, klarer Fuge und sauberer Kante.",
    items: [
      "Hof- und Einfahrtspflasterung",
      "Natursteinarbeiten",
      "Wege und Stellplätze",
      "Plattenflächen",
    ],
    image: ANA_IMG.driveway,
    alt: "Gepflasterte Hofeinfahrt vor einem Wohnhaus",
  },
  {
    id: "galabau",
    index: "02",
    title: "Garten & Landschaft",
    claim: "Außenanlagen, die bleiben.",
    text: "Wege, Beete, Rasen und Einfassungen — abgestimmt auf Grundstück und Nutzung.",
    items: [
      "Gartengestaltung",
      "Rasen und Beete",
      "Kies- und Gartenwege",
      "Hecken und Gehölze",
    ],
    image: ANA_IMG.park,
    alt: "Gestaltete Parkanlage mit Rasen, Kieswegen und geschnittenen Gehölzen",
  },
  {
    id: "tiefbau",
    index: "03",
    title: "Straßen- & Erdbau",
    claim: "Fläche, Asphalt, Gerät.",
    text: "Asphaltarbeiten, Bordsteine, Bagger- und Erdarbeiten — vom Leitungsgraben bis zur Wohnstraße.",
    items: [
      "Asphalt und Straßenbau",
      "Bordsteine und Rinnen",
      "Bagger- und Erdarbeiten",
      "Betonarbeiten",
    ],
    image: ANA_IMG.asphalt,
    alt: "Asphaltkolonne bei Straßenbauarbeiten in einer Wohnstraße",
  },
] as const;

export const ANA_SERVICES = [
  {
    title: "Gartengestaltung",
    group: "Garten",
    text: "Wege, Beete, Rasen und Einfassungen — angelegt nach Grundstück und Nutzung.",
    image: ANA_IMG.beds,
    alt: "Beet mit Stauden, Formschnitt und Ziegelweg in einer Parkanlage",
  },
  {
    title: "Naturstein- und Pflasterarbeiten",
    group: "Pflaster",
    text: "Höfe, Hauswege und Stellplätze. Unterbau, Fuge und Kante gehören zusammen.",
    image: ANA_IMG.pavingWet,
    alt: "Geschwungener Pflasterweg aus dunklem Verbundstein",
  },
  {
    title: "Hof- und Einfahrtspflasterung",
    group: "Pflaster",
    text: "Zufahrten und Hofflächen, die Last tragen und sauber an Haus und Garten anschließen.",
    image: ANA_IMG.driveway,
    alt: "Mehrfarbig gepflasterte Hofeinfahrt vor einem Wohnhaus",
  },
  {
    title: "Bordsteine und Rinnen",
    group: "Straßenbau",
    text: "Bordsteinkanten, Rinnen und Übergänge zwischen Fahrbahn, Gehweg und Zufahrt.",
    image: ANA_IMG.edge,
    alt: "Bordstein und Rinne zwischen Pflaster und Asphalt",
  },
  {
    title: "Asphalt und Straßenbau",
    group: "Straßenbau",
    text: "Asphaltflächen für Wohnstraßen, Zufahrten und Stellplätze — vom Einbau bis zur fertigen Decke.",
    image: ANA_IMG.asphalt,
    alt: "Asphaltkolonne beim Einbau einer Wohnstraße",
  },
  {
    title: "Baggerarbeiten",
    group: "Tiefbau",
    text: "Erd- und Baggerarbeiten: Leitungsgräben, Flächenabtrag und Laden von Boden.",
    image: ANA_IMG.excavator,
    alt: "Kettenbagger bei Erdarbeiten auf einer Baustelle",
  },
  {
    title: "Betonarbeiten",
    group: "Bau",
    text: "Beton für Flächen, Einfassungen und Anschlüsse — eingebracht und abgezogen.",
    image: ANA_IMG.build,
    alt: "Frisch eingebrachter Beton wird mit der Kartätsche abgezogen",
  },
  {
    title: "Entwässerung",
    group: "Technik",
    text: "Wasser muss von der Fläche. Rinnen, Gefälle und Leitungen gehören zur Planung.",
    image: ANA_IMG.trench,
    alt: "Baggerlöffel und Raupenfahrzeug bei Erdarbeiten in steinigem Boden",
  },
  {
    title: "Wege und Kiesflächen",
    group: "Garten",
    text: "Gartenwege aus Stein oder Kies, mit klarer Kante zum Rasen.",
    image: ANA_IMG.gravelPath,
    alt: "Kiesweg zwischen Beet und Rasen in einer Gartenanlage",
  },
  {
    title: "Natursteinmauern",
    group: "Bau",
    text: "Mauern und Hangbefestigungen aus Stein — als Kante, Sitz oder Böschung.",
    image: ANA_IMG.wall,
    alt: "Natursteinmauer mit Kiesweg und Rasenfläche",
  },
] as const;

/** Beispielmotive der Demo — keine echten Kundenprojekte */
export const ANA_PROJECTS = [
  {
    place: "Beispiel",
    title: "Asphalt in der Wohnstraße",
    image: ANA_IMG.asphalt,
    alt: "Asphaltkolonne bei Straßenbauarbeiten in einer Wohnstraße",
  },
  {
    place: "Beispiel",
    title: "Hofeinfahrt",
    image: ANA_IMG.driveway,
    alt: "Gepflasterte Hofeinfahrt vor einem Wohnhaus",
  },
  {
    place: "Beispiel",
    title: "Gartenweg",
    image: ANA_IMG.path,
    alt: "Gartenweg aus Trittsteinen zwischen Blumen und Gras",
  },
  {
    place: "Beispiel",
    title: "Pflasterhof",
    image: ANA_IMG.pavingWet,
    alt: "Geschwungener Pflasterweg aus dunklem Verbundstein",
  },
  {
    place: "Beispiel",
    title: "Natursteinmauer",
    image: ANA_IMG.wall,
    alt: "Natursteinmauer mit Kiesweg und Rasenfläche",
  },
  {
    place: "Beispiel",
    title: "Parkanlage",
    image: ANA_IMG.park,
    alt: "Gestaltete Parkanlage mit Rasen, Kieswegen und Gehölzen",
  },
  {
    place: "Beispiel",
    title: "Erdarbeiten",
    image: ANA_IMG.excavatorWork,
    alt: "Bagger lädt Erdreich auf einen Kipper",
  },
  {
    place: "Beispiel",
    title: "Bordstein und Rinne",
    image: ANA_IMG.edge,
    alt: "Bordstein und Rinne zwischen Pflaster und Asphalt",
  },
] as const;

export const ANA_GALLERY = [
  {
    src: ANA_IMG.pavingWet,
    label: "Pflasterweg",
    alt: "Geschwungener Pflasterweg aus dunklem Verbundstein",
    portrait: true,
  },
  {
    src: ANA_IMG.excavator,
    label: "Gerät im Einsatz",
    alt: "Kettenbagger bei Erdarbeiten auf einer Baustelle",
    portrait: true,
  },
  {
    src: ANA_IMG.steps,
    label: "Stufen im Garten",
    alt: "Steinstufen zwischen Rasen und Kiesweg",
    portrait: true,
  },
  {
    src: ANA_IMG.asphaltTruck,
    label: "Asphalteinbau",
    alt: "Lkw und Fertiger beim Asphalteinbau an einer Landstraße",
    portrait: false,
  },
  {
    src: ANA_IMG.lawnPark,
    label: "Rasenfläche",
    alt: "Gepflegte Rasenfläche mit Bäumen und Beeten",
    portrait: false,
  },
  {
    src: ANA_IMG.driveway,
    label: "Einfahrt",
    alt: "Gepflasterte Hofeinfahrt vor einem Wohnhaus",
    portrait: false,
  },
  {
    src: ANA_IMG.excavatorWork,
    label: "Erdarbeiten",
    alt: "Bagger lädt Erdreich auf einen Kipper",
    portrait: false,
  },
  {
    src: ANA_IMG.cobble,
    label: "Pflastergasse",
    alt: "Schmale Gasse mit Kopfsteinpflaster zwischen Häusern",
    portrait: true,
  },
] as const;

export const ANA_PROCESS = [
  {
    step: "01",
    title: "Gespräch",
    text: "Pläne, Vorgaben, Grundstück. Daraus entsteht ein klares Bild der Fläche.",
  },
  {
    step: "02",
    title: "Planung",
    text: "Untergrund, Entwässerung, Material und Ablauf — bevor das Gerät anrückt.",
  },
  {
    step: "03",
    title: "Umsetzung",
    text: "Pflaster, Asphalt, Erde oder Stein: ausgeführt mit Team und Gerät.",
  },
  {
    step: "04",
    title: "Übergabe",
    text: "Saubere Fläche, klare Kanten. Gemeinsam abnehmen — dann ist das Projekt fertig.",
  },
] as const;

export const ANA_ABOUT = {
  eyebrow: "Beispielbetrieb",
  headline: "Straßenbau und GaLaBau.",
  paragraphs: [
    "Hofkante ist ein fiktiver Beispielbetrieb für diese Living Demo. Gezeigt wird, wie ein Betrieb aus Straßenbau, Pflaster und GaLaBau online auftreten kann.",
    "Die Leistungsfelder reichen von Hofeinfahrt und Asphalt über Bordsteine und Erdarbeiten bis zu Gartenwegen, Beeten und Natursteinmauern.",
    "Fotos und Filme sind freie Stock-Motive. In der Kundenversion stehen hier Ihre Baustellen, Ihr Name und Ihre Kontaktdaten.",
  ],
  facts: [
    ["Betrieb", "Hofkante Straßen- und GaLaBau"],
    ["Art", "Fiktiver Beispielbetrieb"],
    ["Schwerpunkt", "Straßenbau, Pflaster, GaLaBau"],
    ["Einsatz", "Musterstadt und Umgebung"],
    ["Hinweis", "Living Demo von YouForge"],
  ] as const,
} as const;

export const ANA_STATS = ANA_DEMO.stats;
