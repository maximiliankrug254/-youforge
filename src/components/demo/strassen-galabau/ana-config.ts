/**
 * Hofkante Straßen- und GaLaBau — wiederverwendbare Living Demo.
 * Fiktiver Beispielbetrieb. Keine echten Kundendaten.
 */
export const ANA_DEMO = {
  assetsBase: "/demo/strassen-galabau",
  route: "/demo/strassen-galabau",

  brand: {
    short: "Hofkante",
    full: "Hofkante Straßen- und GaLaBau",
    legalName: "Hofkante Straßen- und GaLaBau (Beispielbetrieb)",
    tagline: "Straßenbau, Pflaster und GaLaBau.",
    navSubtitle: "Straßen- und GaLaBau",
    profession: "Straßen-, Tief-, Garten- und Landschaftsbau",
  },

  contact: {
    owner: "Ihr Ansprechpartner",
    ownerRole: "Beispielbetrieb",
    phoneTel: "+4917000000000",
    phoneDisplay: "0170 000 0000",
    email: "hallo@you-forge.de",
    addressLine1: "Musterstraße 12",
    addressLine2: "12345 Musterstadt",
    city: "Musterstadt",
    region: "Musterstadt und Umgebung",
    mapsQuery: "Musterstra%C3%9Fe+12,+12345+Musterstadt",
  },

  business: {
    sinceLabel: "Konzept-Demo",
    sinceYear: 0,
    sinceExact: "",
    register: "",
    subject: "Straßenbau, Pflasterarbeiten, Erd- und GaLaBau",
  },

  hero: {
    eyebrow: "Straßen- und GaLaBau · Konzept-Demo",
    brandLine: "Hofkante",
    headline: "Stein, Erde und Pflaster — sauber gesetzt.",
    text: "Von der Hofeinfahrt bis zur Asphaltfläche: Planung und Ausführung für Privat und Gewerbe. Diese Seite zeigt, wie ein Betrieb aus Straßenbau und GaLaBau online wirken kann.",
  },

  intro: {
    label: "Straßen · GaLaBau",
  },

  stats: [
    { value: 3, suffix: "", label: "Schwerpunkte", hint: "Pflaster, Garten, Erde" },
    { value: 10, suffix: "", label: "Leistungsfelder", hint: "von Asphalt bis Beet" },
    { value: 4, suffix: "", label: "Ablaufschritte", hint: "Gespräch bis Übergabe" },
    { value: 1, suffix: "", label: "Ansprechpartner", hint: "in der Demo" },
  ] as const,

  form: {
    placePlaceholder: "z. B. Musterstadt, Umland",
  },

  pitch: {
    badge: "Living Demo · YouForge",
    stripEyebrow: "Living Demo",
    stripTitle: "So könnte Ihre neue Website aussehen.",
    stripText:
      "Gebaut von YouForge — mit Ihren Leistungen, Ihren Baustellenfotos und einem direkten Draht zu Ihrem Betrieb.",
    stripCta: "Was Sie bekommen",
    offerEyebrow: "Was Sie bekommen",
    offerTitle: "Ihr Auftritt.\nKlar und modern.",
    offerText:
      "Eine Seite für Straßenbau und GaLaBau: Stein, Erde, Pflaster — und ein Anruf genügt.",
    offerPoints: [
      {
        title: "Film und Baustellenbilder",
        text: "Bewegung statt Stillstand — Fläche und Gerät im Blick.",
      },
      {
        title: "Leistungen auf einen Blick",
        text: "Zehn Felder, klar benannt — vom Asphalt bis zum Beet.",
      },
      {
        title: "Anfrage auf dem Handy",
        text: "Anrufen oder schreiben — ein Schritt, ein Ansprechpartner.",
      },
      {
        title: "YouForge dahinter",
        text: "Konzeption, Umsetzung und Feinschliff — damit die Seite verkauft.",
      },
    ],
    footerCredit: "Konzept & Umsetzung: YouForge",
    footerUrl: "https://you-forge.de",
    footerUrlLabel: "you-forge.de",
  },
} as const;
