/** Pexels, freie Lizenz.
 * Film: 4621369 Antoni Shkraba, 11973093 Hughes Designs.
 * Fotos: 4238334, 36534335, 31046050, 17330149, 35486089,
 * 17275116, 31265179, 29658176, 33784374, 30190441,
 * 10652717, 3648977, 31046039, 2879824.
 */

export function formatEur(value: number) {
  return value.toLocaleString("de-DE", { style: "currency", currency: "EUR" });
}

export const LINDE = {
  assets: "/demo/linde",
  brand: "Linde",
  youforge: {
    contact: "/kontakt",
    pitch:
      "Das ist eine Living Demo von YouForge. Es geht keine Bestellung hinaus. So kann ein Blumenladen mehrere Sträuße und die Abholung auf eine Seite setzen.",
  },
} as const;

export const LINDE_SLOTS = [
  {
    id: "mf",
    day: "Mo–Fr",
    hours: "14–18 Uhr",
    ready: "Der Strauß liegt von Montag bis Freitag ab 14 Uhr bereit.",
  },
  {
    id: "sa",
    day: "Samstag",
    hours: "9–13 Uhr",
    ready: "Der Strauß liegt am Samstag ab 9 Uhr bereit.",
  },
] as const;

export type LindeSlotId = (typeof LINDE_SLOTS)[number]["id"];

export const LINDE_BOUQUETS = [
  {
    id: "ranunkel",
    name: "Ranunkel",
    line: "Pfirsich und Weiß, diese Woche gebunden.",
    price: 19.9,
    tag: "Diese Woche",
    occasion: "alltag",
    image: "/demo/linde/ranunkel-shop.jpg",
    alt: "Ranunkeln in Pfirsich und Weiß, dicht gebunden",
    fit: "object-cover",
  },
  {
    id: "vase",
    name: "Für die Vase",
    line: "Ranunkeln lose, für den Tisch zu Hause.",
    price: 24.9,
    tag: "Alltag",
    occasion: "alltag",
    image: "/demo/linde/ranunkel-licht.jpg",
    alt: "Ranunkeln im warmen Streiflicht",
    fit: "object-cover",
  },
  {
    id: "rose",
    name: "Rose & Eukalyptus",
    line: "Hell gebunden, für die Feier.",
    price: 34.9,
    tag: "Fest",
    occasion: "fest",
    image: "/demo/linde/rose-eukalyptus.jpg",
    alt: "Heller Strauß aus Rosen, Nelken und Eukalyptus",
    fit: "object-cover",
  },
  {
    id: "calla",
    name: "Calla",
    line: "Weiß, mit Schleife. Für den großen Tag.",
    price: 39.9,
    tag: "Fest",
    occasion: "fest",
    image: "/demo/linde/lilien.jpg",
    alt: "Weiße Calla mit schmaler Schleife",
    fit: "object-cover object-[center_40%]",
  },
  {
    id: "weiss",
    name: "Weiß",
    line: "Margeriten und Schleierkraut. Still und hell.",
    price: 22.9,
    tag: "Trauer",
    occasion: "trauer",
    image: "/demo/linde/weiss-papier.jpg",
    alt: "Weißer Strauß aus Margeriten und Schleierkraut in Papier",
    fit: "object-cover object-[center_22%]",
  },
  {
    id: "pfingstrose",
    name: "Pfingstrose",
    line: "Rosa, mit Schleierkraut, in Seidenpapier.",
    price: 36.9,
    tag: "Fest",
    occasion: "fest",
    image: "/demo/linde/pfingstrose.jpg",
    alt: "Rosa Pfingstrosen mit Schleierkraut in rosa Papier",
    fit: "object-cover",
  },
  {
    id: "tulpe",
    name: "Tulpe",
    line: "Pink, fest gebunden, mit grüner Schleife.",
    price: 18.9,
    tag: "Alltag",
    occasion: "alltag",
    image: "/demo/linde/tulpe.jpg",
    alt: "Pinke Tulpen in mintgrünem Papier mit grüner Schleife",
    fit: "object-cover object-[center_30%]",
  },
  {
    id: "sonne",
    name: "Sonnenblume",
    line: "Gelb und Weiß, in pfirsichfarbenem Papier.",
    price: 27.9,
    tag: "Alltag",
    occasion: "alltag",
    image: "/demo/linde/sonnenblume.jpg",
    alt: "Sonnenblumen und weiße Blüten in pfirsichfarbenem Papier",
    fit: "object-cover",
  },
  {
    id: "bunt",
    name: "Gelb & Blau",
    line: "Sonnenblumen, Rosen und Hortensien. Für die Feier.",
    price: 32.9,
    tag: "Fest",
    occasion: "fest",
    image: "/demo/linde/bunt.jpg",
    alt: "Bunter Strauß in Gelb und Blau, in dunkelblauem Papier",
    fit: "object-cover object-[center_35%]",
  },
  {
    id: "rot",
    name: "Rote Rose",
    line: "Rot, mit Schleierkraut und roter Schleife.",
    price: 29.9,
    tag: "Fest",
    occasion: "fest",
    image: "/demo/linde/rose-rot.jpg",
    alt: "Rote Rosen mit Schleierkraut und roter Schleife",
    fit: "object-cover",
  },
  {
    id: "lavendel",
    name: "Lavendel",
    line: "Getrocknet, schmal, für die Kommode.",
    price: 16.9,
    tag: "Alltag",
    occasion: "alltag",
    image: "/demo/linde/lavendel.jpg",
    alt: "Getrockneter Lavendel, gebündelt",
    fit: "object-cover object-[center_60%]",
  },
  {
    id: "rosa",
    name: "Rosa & Rot",
    line: "Lilien, Rosen und Nelken. Warm und dicht.",
    price: 31.9,
    tag: "Fest",
    occasion: "fest",
    image: "/demo/linde/lilie-rose.jpg",
    alt: "Rosa Lilien, rote Nelken und Rosen in rosa Papier",
    fit: "object-cover",
  },
  {
    id: "trocken",
    name: "Trockenstrauß",
    line: "Aprikosenrosen und Gräser. Hält über die Woche.",
    price: 26.9,
    tag: "Alltag",
    occasion: "alltag",
    image: "/demo/linde/trocken.jpg",
    alt: "Trockenstrauß aus Aprikosenrosen und Gräsern",
    fit: "object-cover",
  },
  {
    id: "aprikose",
    name: "Aprikose",
    line: "Nelken, Rosen und weiße Lisianthus.",
    price: 28.9,
    tag: "Alltag",
    occasion: "alltag",
    image: "/demo/linde/aprikose.jpg",
    alt: "Aprikosenfarbene Nelken und Rosen mit weißen Lisianthus",
    fit: "object-cover",
  },
] as const;

export type LindeBouquetId = (typeof LINDE_BOUQUETS)[number]["id"];
export type LindeOccasion = (typeof LINDE_BOUQUETS)[number]["occasion"];

export const LINDE_FILTERS = [
  { id: "alle", label: "Alle" },
  { id: "alltag", label: "Alltag" },
  { id: "fest", label: "Fest" },
  { id: "trauer", label: "Trauer" },
] as const;

export type LindeFilterId = (typeof LINDE_FILTERS)[number]["id"];

export function bouquetById(id: LindeBouquetId) {
  return LINDE_BOUQUETS.find((item) => item.id === id) ?? LINDE_BOUQUETS[0];
}

export const LINDE_NAV = [
  { href: "#theke", label: "Theke" },
  { href: "#abholung", label: "Abholung" },
] as const;

export const LINDE_MARQUEE = [
  "Ranunkel",
  "Tulpe",
  "Lavendel",
  "Sonnenblume",
  "Aprikose",
  "Pfingstrose",
  "Calla",
  "Rote Rose",
  "Mo–Fr abholbereit",
  "Samstag abholbereit",
] as const;

export const LINDE_RAIL = [
  { src: "/demo/linde/ranunkel-shop.jpg", alt: "Ranunkeln in Pfirsich und Weiß" },
  { src: "/demo/linde/tulpe.jpg", alt: "Pinke Tulpen" },
  { src: "/demo/linde/sonnenblume.jpg", alt: "Sonnenblumen und weiße Blüten" },
  { src: "/demo/linde/pfingstrose.jpg", alt: "Rosa Pfingstrosen" },
  { src: "/demo/linde/rose-eukalyptus.jpg", alt: "Heller Strauß mit Eukalyptus" },
  { src: "/demo/linde/bunt.jpg", alt: "Bunter Strauß in Gelb und Blau" },
  { src: "/demo/linde/lilien.jpg", alt: "Weiße Calla mit schmaler Schleife" },
  { src: "/demo/linde/trocken.jpg", alt: "Trockenstrauß aus Aprikosenrosen" },
] as const;

