/** Pexels, freie Lizenz.
 * Fotos Yan Krukau: 5793653, 5793804, 5793688, 5793961, 5794010, 5793651, 5793700, 5793713, 5793902.
 * Filme: 6111091 Kampus Production, 8428204 Kampus Production.
 */

export function formatEur(value: number) {
  return value.toLocaleString("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export const AUE = {
  brand: "Praxis Aue",
  youforge: {
    contact: "/kontakt",
    pitch:
      "Das ist eine Living Demo von YouForge. Es geht keine Anfrage hinaus. So kann eine Praxis Leistung, Dauer und Termin auf eine Seite setzen.",
  },
} as const;

export const AUE_SLOTS = [
  {
    id: "vormittag",
    day: "Vormittag",
    hours: "9–12 Uhr",
    ready: "Der Termin liegt vormittags, zwischen 9 und 12 Uhr.",
  },
  {
    id: "nachmittag",
    day: "Nachmittag",
    hours: "15–18 Uhr",
    ready: "Der Termin liegt nachmittags, zwischen 15 und 18 Uhr.",
  },
] as const;

export type AueSlotId = (typeof AUE_SLOTS)[number]["id"];
export type AueGroup = "osteopathie" | "gespraech";

export const AUE_SERVICES = [
  {
    id: "erst",
    name: "Ersttermin",
    line: "Gespräch und erste Behandlung. Für den Anfang.",
    minutes: 60,
    price: 120,
    tag: "Erster Termin",
    group: "osteopathie",
    image: "/demo/aue/erst.jpg",
    alt: "Hände am Rücken, im Stehen, vor einem hellen Fenster",
    fit: "object-cover object-[center_40%]",
  },
  {
    id: "folge",
    name: "Folgebehandlung",
    line: "Die nächste Stunde. Am selben Befund.",
    minutes: 45,
    price: 90,
    tag: "Osteopathie",
    group: "osteopathie",
    image: "/demo/aue/folge.jpg",
    alt: "Sitzende Behandlung an der Schulter, auf der Liege",
    fit: "object-cover object-[center_20%]",
  },
  {
    id: "anamnese",
    name: "Anamnese",
    line: "Langes Erstgespräch. Alltag, Beschwerden, was schon versucht wurde.",
    minutes: 90,
    price: 140,
    tag: "Heilpraktiker",
    group: "gespraech",
    image: "/demo/aue/gespraech.jpg",
    alt: "Gespräch auf der Liege, eine Hand an der Schulter",
    fit: "object-cover object-[center_30%]",
  },
  {
    id: "nacken",
    name: "Nacken und Kiefer",
    line: "Nacken, Schulter und Kiefer.",
    minutes: 45,
    price: 90,
    tag: "Osteopathie",
    group: "osteopathie",
    image: "/demo/aue/nacken.jpg",
    alt: "Hände an Schulter und Brustkorb, im Sitzen",
    fit: "object-cover object-[center_25%]",
  },
  {
    id: "schwangerschaft",
    name: "Schwangerschaft",
    line: "Sanfte Behandlung. Seitenlage, wenn sie angenehmer ist.",
    minutes: 50,
    price: 100,
    tag: "Osteopathie",
    group: "osteopathie",
    image: "/demo/aue/seite.jpg",
    alt: "Behandlung in Seitenlage auf der Liege",
    fit: "object-cover object-center",
  },
  {
    id: "haltung",
    name: "Haltung",
    line: "Im Stand. Knie, Becken, Aufrichtung.",
    minutes: 40,
    price: 85,
    tag: "Osteopathie",
    group: "osteopathie",
    image: "/demo/aue/haltung.jpg",
    alt: "Haltungsbefund im Stand, vor dem Fenster",
    fit: "object-cover object-[62%_center]",
  },
] as const;

export type AueServiceId = (typeof AUE_SERVICES)[number]["id"];

export const AUE_FILTERS = [
  { id: "alle", label: "Alle" },
  { id: "osteopathie", label: "Osteopathie" },
  { id: "gespraech", label: "Gespräch" },
] as const;

export type AueFilterId = (typeof AUE_FILTERS)[number]["id"];

export function serviceById(id: AueServiceId) {
  return AUE_SERVICES.find((item) => item.id === id) ?? AUE_SERVICES[0];
}

export const AUE_NAV = [
  { href: "#praxis", label: "Praxis" },
  { href: "#termin", label: "Termin" },
] as const;

export const AUE_MARQUEE = [
  "Rücken",
  "Nacken",
  "Kiefer",
  "Haltung",
  "Schwangerschaft",
  "Anamnese",
  "Vormittag",
  "Nachmittag",
] as const;

export const AUE_RAIL = [
  { src: "/demo/aue/erst.jpg", alt: "Hände am Rücken vor dem Fenster" },
  { src: "/demo/aue/folge.jpg", alt: "Behandlung im Sitzen auf der Liege" },
  { src: "/demo/aue/nacken.jpg", alt: "Hände an der Schulter" },
  { src: "/demo/aue/haltung.jpg", alt: "Haltungsbefund im Stand" },
  { src: "/demo/aue/seite.jpg", alt: "Behandlung in Seitenlage" },
  { src: "/demo/aue/gespraech.jpg", alt: "Gespräch auf der Liege" },
  { src: "/demo/aue/arm.jpg", alt: "Arm und Schulter im hellen Raum" },
  { src: "/demo/aue/fuss.jpg", alt: "Hände an Fuß und Unterschenkel" },
] as const;
