export const tc = {
  name: "Thomaschewski GmbH",
  place: "Großen-Buseck",
  street: "Fischbach 8",
  city: "35418 Buseck",
  phoneDisplay: "06408 2668",
  phoneHref: "tel:+4964082668",
  email: "info@thomaschewski-tiefbau.de",
  jobsEmail: "bewerbung@thomaschewski-tiefbau.de",
  instagram: "https://www.instagram.com/thomaschewski_tiefbau/",
  instagramHandle: "thomaschewski_tiefbau",
  directors: "Armin Thomaschewski und Boris Thomaschewski",
  register: "Amtsgericht Gießen, HRB 1716",
} as const;

export const tcFacts = [
  { value: "1989", label: "Die GmbH besteht seit diesem Jahr. Im Tiefbau ist die Familie länger dabei." },
  { value: "4.", label: "Generation im Handwerk. Der Betrieb ist ein Familienunternehmen." },
  { value: "35", label: "Postleitzahlgebiet, in dem der Betrieb vor allem arbeitet." },
  { value: "3", label: "Gewerke unter einem Dach: Straße, Erde und Leitung." },
] as const;

export const tcWorks = [
  {
    n: "01",
    title: "Straßenbau",
    text: "Straßen und Wege für Städte, Gemeinden und Betriebe. Von der Vorbereitung der Fläche bis zur Straße, die befahren wird.",
  },
  {
    n: "02",
    title: "Erdbau",
    text: "Boden abtragen, auftragen und die Fläche für den weiteren Bau herrichten. Erdbau liegt hier direkt neben Straße und Leitung.",
  },
  {
    n: "03",
    title: "Leitungsbau",
    text: "Leitungen im Boden verlegen, zusammen mit Straße und Erde. Was genau gebaut wird, klären wir mit Ihnen, bevor die Arbeit beginnt.",
  },
] as const;

/** Freie Filme (Pexels). Atmosphäre, nicht die Baustelle oder der Fuhrpark der GmbH. */
export const tcHeroFilm = {
  src: "/demo/thomaschewski/film-weich-bagger.mp4",
  poster: "/demo/thomaschewski/poster-weich-bagger.jpg",
  alt: "Bagger hebt Erde auf einer Baustelle aus.",
} as const;

export const tcFilms = [
  {
    src: "/demo/thomaschewski/film-weich-strasse.mp4",
    poster: "/demo/thomaschewski/poster-weich-strasse.jpg",
    alt: "Fräse und Lkw beim Straßenbau.",
    caption: "Straßenbau",
    focus: "object-center",
  },
  {
    src: "/demo/thomaschewski/film-weich-luft.mp4",
    poster: "/demo/thomaschewski/poster-weich-luft.jpg",
    alt: "Bagger im Erdbau, aus der Luft gefilmt.",
    caption: "Erdbau",
    focus: "object-center",
  },
] as const;

/** Stellenanzeige, von der Firma als aktuell bestätigt. GaLaBau nur als gesuchter Beruf. */
export const tcRoles = [
  "Baumaschinenführer",
  "Tief- oder Straßenbauer",
  "GaLaBauer",
  "Lkw-Fahrer (CE)",
] as const;

export const tcJobTerms = [
  "Geregelte, familienfreundliche Arbeitszeiten",
  "30 Tage Urlaub und Urlaubsgeld",
  "Möglichkeiten zu Fortbildungen",
  "Tariflich geregelter Lohn",
] as const;

/** Nur der Ablauf für die Vorführung. Keine Fragen der Firma. */
export const tcApplyDemo = {
  note: "Beispiel für den Ablauf. Die Kreuze und die offenen Fragen sind Platzhalter und noch nicht die Fragen der Firma.",
  checks: [
    "Führerschein der Klasse B",
    "Führerschein der Klasse CE",
    "Erfahrung auf dem Bagger",
    "Erfahrung im Straßenbau",
    "Erfahrung im Erdbau",
    "Erfahrung im Leitungsbau",
    "Einsatz im Postleitzahlgebiet 35 möglich",
    "Arbeit zu den genannten Zeiten möglich",
    "Abgeschlossene Ausbildung im Bau",
    "Arbeit im Team",
  ],
  opens: [
    "Seit wann arbeiten Sie im Tiefbau oder im Bau?",
    "Welche Maschinen und Fahrzeuge fahren Sie?",
    "Ab wann können Sie anfangen?",
  ],
} as const;

export const tcJobsFilm = {
  src: "/demo/thomaschewski/film-weich-luft.mp4",
  poster: "/demo/thomaschewski/poster-weich-luft.jpg",
} as const;

/** Eigene Fotos aus dem Betrieb. Keine Beschriftung als konkrete Baustelle. */
export const tcPhotos = [
  {
    src: "/demo/thomaschewski/2022-08.jpg",
    alt: "Blauer Bagger mit dem Schriftzug Thomaschewski Tiefbau an der Tür.",
    focus: "object-center",
  },
  {
    src: "/demo/thomaschewski/2024-05.jpg",
    alt: "Blauer Mercedes-Lkw auf einem Hof.",
    focus: "object-center",
  },
  {
    src: "/demo/thomaschewski/2024-10.jpg",
    alt: "Blauer Scania-Lkw mit Anhänger.",
    focus: "object-center",
  },
  {
    src: "/demo/thomaschewski/2025-03.jpg",
    alt: "Blauer Lkw auf einem Hof im Abendlicht.",
    focus: "object-[center_72%]",
  },
] as const;
