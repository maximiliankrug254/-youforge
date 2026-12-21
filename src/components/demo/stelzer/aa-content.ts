import { AA_IMG } from "@/components/demo/stelzer/aa-config";

const HOME = "/demo/a1-dachwelt";

export const AA_NAV = [
  [`${HOME}#werkstatt`, "Betrieb"],
  [`${HOME}#leistungen`, "Leistungen"],
  [`${HOME}#ort`, "Duisburg"],
  [`${HOME}#aktuelles`, "Stimmen"],
  [`${HOME}#stellen`, "Stellen"],
  [`${HOME}#besuch`, "Kontakt"],
] as const;

export const AA_VALUES = [
  {
    title: "Zuverlässigkeit",
    text: "Pünktlich und budgettreu – Ihre Zeit ist uns wichtig.",
  },
  {
    title: "Erfahrung",
    text: "Unsere jahrelange Expertise bringt Ihr Vorhaben erfolgreich voran.",
  },
  {
    title: "Qualifikationen",
    text: "Ihre Projekte in sicheren Händen – zertifizierte und geschulte Fachkräfte.",
  },
  {
    title: "Qualität",
    text: "Für Ihre langfristige Zufriedenheit – robuste und hochwertige Materialien mit fachgerechter Montage.",
  },
] as const;

export const AA_STEPS = [
  {
    n: "01",
    title: "Dachdeckung",
    fact: "Neu, Reparatur, Teilsanierung",
    text: "Egal ob Neugestaltung, Reparatur oder Teilsanierung. Wir beraten Sie umfassend und nachhaltig.",
    img: AA_IMG.dach,
  },
  {
    n: "02",
    title: "Flachdachbau",
    fact: "Material und Ausführung",
    text: "Flachdächer müssen akribisch durchdacht sein im Hinblick auf Material und Ausführungsart.",
    img: AA_IMG.flach,
  },
  {
    n: "03",
    title: "Photovoltaik",
    fact: "Installation",
    text: "Unser zertifiziertes Fachpersonal berät Sie über die Photovoltaik-Installation.",
    img: AA_IMG.pv,
  },
  {
    n: "04",
    title: "Klempnerarbeit",
    fact: "Individuell geformt",
    text: "Wir finden den richtigen Werkstoff für ein harmonisches Gesamtbild Ihrer Immobilie.",
    img: AA_IMG.klempner,
  },
] as const;

export const AA_FACTS = [
  { n: "100", label: "Jahre Klein Gruppe" },
  { n: "23 m", label: "mit Hubsteiger" },
  { n: "7–16", label: "Uhr im Büro" },
  { n: "HRB", label: "Duisburg" },
] as const;

export const AA_FILM_CHAPTERS = [
  { at: 0, title: "Kontakt", note: "Sie rufen an oder schreiben", src: AA_IMG.first },
  { at: 1, title: "Besichtigung", note: "Wir schauen uns die Baustelle an", src: AA_IMG.dach },
  { at: 2, title: "Angebot", note: "Danach erhalten Sie ein Angebot", src: AA_IMG.flach },
  { at: 3, title: "Absprache", note: "Nichts geschieht ohne Ihre Zustimmung", src: AA_IMG.haus },
] as const;

export const AA_COLLAGE = [
  {
    src: AA_IMG.dach,
    label: "DACHDECKUNG",
    rot: -6,
    shift: -70,
    pos: "left-[6%] top-[8%] w-[38%] sm:w-[32%]",
  },
  {
    src: AA_IMG.fassade,
    label: "FASSADE",
    rot: 3,
    shift: 40,
    pos: "left-[42%] top-[18%] w-[40%] sm:w-[34%]",
  },
  {
    src: AA_IMG.kamin,
    label: "KAMIN",
    rot: 7,
    shift: -28,
    pos: "left-[18%] top-[54%] w-[36%] sm:w-[30%]",
  },
  {
    src: AA_IMG.rinne,
    label: "DACHRINNE",
    rot: -3,
    shift: 64,
    pos: "right-[8%] top-[52%] w-[34%] sm:w-[28%]",
  },
] as const;

export const AA_FLOW = [
  {
    n: "01",
    title: "Kontakt",
    text: "Sie rufen an oder schreiben eine E-Mail mit einer kurzen Beschreibung. Wir melden uns zurück.",
  },
  {
    n: "02",
    title: "Besichtigung",
    text: "Nach dem ersten Kontakt besichtigen wir mit Ihnen die Baustelle und verschaffen uns einen Überblick.",
  },
  {
    n: "03",
    title: "Angebot",
    text: "Nach der Besichtigung erhalten Sie ein detailliertes und individuelles Angebot.",
  },
  {
    n: "04",
    title: "Absprache",
    text: "Ihr Ansprechpartner bespricht die Posten mit Ihnen. Nichts geschieht ohne Ihre Zustimmung.",
  },
] as const;

export const AA_NEAR = [
  {
    n: "07",
    unit: "UHR",
    label: "BÜRO ÖFFNET, MONTAG BIS FREITAG",
    img: AA_IMG.first,
  },
  {
    n: "16",
    unit: "UHR",
    label: "BÜRO SCHLIESST, MONTAG BIS FREITAG",
    img: AA_IMG.dach,
  },
  {
    n: "23",
    unit: "M",
    label: "DACHARBEITEN MIT HUBSTEIGER",
    img: AA_IMG.fassade,
  },
  {
    n: "100",
    unit: "JAHRE",
    label: "KLEIN GRUPPE, IM HANDWERK",
    img: AA_IMG.flach,
  },
] as const;

export const AA_TIMELINE = [
  ["KLEIN GRUPPE, URSPRUNG IM HANDWERK", "ÜBER 100 JAHRE"],
  ["MEISTERBETRIEB IN DUISBURG", "A1 DACHWELT"],
  ["HUBSTEIGER, ARBEITEN BIS 23 M", "FUHRPARK"],
  ["BÜRO MONTAG BIS FREITAG", "7 BIS 16 UHR"],
] as const;

export const AA_NEWS = [
  {
    when: "Duisburg",
    title: "R. Seidel",
    paragraphs: [
      "Die Bedachung unter einer Dachterrasse musste erneuert werden, die Dachterrasse selbst wurde neu angelegt, gestaltet und mit einem vorhandenen Wintergarten verbunden. Wasserabläufe und Regenrinnen wurden erneuert, dazu kamen noch etliche Renovierungsarbeiten an Balkon-, Fassaden- und Brüstungswänden, zudem wurden Reparaturen und Neuanlagen der Zink-Simse ausgeführt.",
      "Diesen Rundumschlag hat A1 Dachwelt in kurzer Zeit mit virtuoser Professionalität, kreativ höchst geschmackvollen Lösungen und beeindruckender Hingabe an das Kundenwohl in Beratung, Planung und Ausführung ausgeführt. Alle Mitarbeiter waren sehr freundlich, zuvorkommend und hilfsbereit, auch in komplizierteren Fragen. Das Preis-Leistungsverhältnis ist nicht nur gut, es ist sogar großzügig dem Kunden gegenüber zu nennen. A1 Dachwelt ist für mich immer die erste Wahl und wärmstens zu empfehlen. Ich bin mehr mehr als begeistert, ich bin dankbar!",
    ],
    images: [] as { src: string; alt: string }[],
  },
  {
    when: "Duisburg",
    title: "S. Hirscher",
    paragraphs: [
      "Alles ist bestens gelaufen, wir können die Firma A1 Dachwelt nur empfehlen. Alle Mitarbeiter sind sehr freundlich, der Ablauf war völlig unkompliziert und flexibel. Top Beratung beim ersten Termin und zügige Auftragsabwicklung. An der Qualität der ausgeführten Arbeiten gibt es nichts auszusetzen. Wir werden für weitere Arbeiten am Dach sicherlich wieder die Dienste der A1 Dachwelt in Anspruch nehmen.",
    ],
    images: [] as { src: string; alt: string }[],
  },
  {
    when: "Duisburg",
    title: "S. Von Mallek",
    paragraphs: [
      "Sehr netter Kontakt. Schnelles Durchführen der besprochenen Arbeiten. Materialien sehr hochwertig und wie versprochen. Schnelles, genaues und kostensparendes Arbeiten durch qualifizierte und pünktliche Mitarbeiter. Die Beratung war ehrlich und sehr ausführlich. Immer wieder und sehr weiterzuempfehlen! Einfach 1A die A1 Dachwelt!",
    ],
    images: [] as { src: string; alt: string }[],
  },
  {
    when: "Duisburg",
    title: "C. Stang",
    paragraphs: [
      "Sehr kompetente und zuvorkommende Firma, die Arbeit wurde sehr zügig erledigt und das Preis-Leistungsverhältnis stimmt auch.",
    ],
    images: [] as { src: string; alt: string }[],
  },
] as const;

export type AaPiece = {
  id: string;
  label: string;
  from: string;
  unit: string;
  wait: string;
  pills: string[];
  lead: string;
  body: string;
  image: string;
  icon: string;
  stills: string[];
};

export const AA_PIECES: AaPiece[] = [
  {
    id: "dachdeckung",
    label: "Dachdeckung",
    from: "01",
    unit: "Leistung",
    wait: "Neu, Reparatur, Teilsanierung",
    pills: ["Neugestaltung", "Reparatur", "Teilsanierung"],
    lead: "Egal ob Neugestaltung, Reparatur oder Teilsanierung.",
    body: "Wir beraten Sie umfassend und nachhaltig.",
    image: AA_IMG.dach,
    icon: AA_IMG.dachIcon,
    stills: [AA_IMG.dach, AA_IMG.dach2],
  },
  {
    id: "flachdach",
    label: "Flachdachbau",
    from: "02",
    unit: "Leistung",
    wait: "Material und Ausführung",
    pills: ["Material", "Ausführung", "Flachdach"],
    lead: "Flachdächer müssen akribisch durchdacht sein.",
    body: "Wir finden die passende Lösung für Ihr individuelles Flachdach.",
    image: AA_IMG.flach,
    icon: AA_IMG.flachIcon,
    stills: [AA_IMG.flach, AA_IMG.flach2],
  },
  {
    id: "absturz",
    label: "Absturzsicherung",
    from: "03",
    unit: "Leistung",
    wait: "Prüfung und Montage",
    pills: ["ZVDH", "Prüfung", "Protokoll"],
    lead: "Sicher auf dem Dach arbeiten.",
    body: "Unser ZVDH-zertifiziertes Fachpersonal berät Sie nach Vorschrift, inklusive Prüfung und Montage mit Protokoll.",
    image: AA_IMG.absturz,
    icon: AA_IMG.absturzIcon,
    stills: [AA_IMG.absturz, AA_IMG.absturz2],
  },
  {
    id: "photovoltaik",
    label: "Photovoltaik",
    from: "04",
    unit: "Leistung",
    wait: "Installation",
    pills: ["Beratung", "Installation", "Dach"],
    lead: "Investieren Sie in eine nachhaltige Zukunft.",
    body: "Unser zertifiziertes Fachpersonal berät Sie über die Photovoltaik-Installation.",
    image: AA_IMG.pv,
    icon: AA_IMG.pvIcon,
    stills: [AA_IMG.pv, AA_IMG.pv2],
  },
  {
    id: "fassade",
    label: "Fassadenbekleidung",
    from: "05",
    unit: "Leistung",
    wait: "Sanierung bis Reparatur",
    pills: ["Sanierung", "Dämmung", "Abdichtung"],
    lead: "Wir bieten Ihnen das Gesamtpaket.",
    body: "Sanierung, Verkleidung, Abdichtung, Dämmung und Reparatur.",
    image: AA_IMG.fassade,
    icon: AA_IMG.fassadeIcon,
    stills: [AA_IMG.fassade, AA_IMG.fassade2],
  },
  {
    id: "klempner",
    label: "Dachklempnerarbeit",
    from: "06",
    unit: "Leistung",
    wait: "Werkstoff und Form",
    pills: ["Werkstoff", "Form", "Montage"],
    lead: "Der richtige Werkstoff für Ihre Immobilie.",
    body: "Individuell geformt und montiert.",
    image: AA_IMG.klempner,
    icon: AA_IMG.klempnerIcon,
    stills: [AA_IMG.klempner, AA_IMG.klempner2],
  },
  {
    id: "kamin",
    label: "Kaminbau",
    from: "07",
    unit: "Leistung",
    wait: "Sanierung und Reparatur",
    pills: ["Sanierung", "Einkleidung", "Reparatur"],
    lead: "Schornsteine verschleißen durch die Hitze.",
    body: "Sanierung, Neueinkleidung oder Reparatur. Lassen Sie den Zustand von unserem Fachpersonal bewerten.",
    image: AA_IMG.kamin,
    icon: AA_IMG.kaminIcon,
    stills: [AA_IMG.kamin, AA_IMG.kamin2],
  },
  {
    id: "rinnen",
    label: "Dachrinnen",
    from: "08",
    unit: "Leistung",
    wait: "Reinigung und Wartung",
    pills: ["Reinigung", "Wartung", "Rinne"],
    lead: "Beugen Sie Schäden vor.",
    body: "Lassen Sie Ihre Dachrinnen regelmäßig reinigen und warten.",
    image: AA_IMG.rinne,
    icon: AA_IMG.rinneIcon,
    stills: [AA_IMG.rinne, AA_IMG.rinne2],
  },
  {
    id: "handel",
    label: "Baustoffhandel",
    from: "09",
    unit: "Leistung",
    wait: "Groß- und Einzelhandel",
    pills: ["Baustoffe", "Preise", "Lieferung"],
    lead: "Groß- und Einzelhandel mit Baumaterialien aller Art.",
    body: "Wir beraten Sie unverbindlich über die aktuellen Preise und Lieferbedingungen.",
    image: AA_IMG.handel,
    icon: AA_IMG.handelIcon,
    stills: [AA_IMG.handel, AA_IMG.handel2],
  },
  {
    id: "balkon",
    label: "Balkon und Terrasse",
    from: "10",
    unit: "Leistung",
    wait: "Abdichtung und Gestaltung",
    pills: ["Balkon", "Terrasse", "Abdichtung"],
    lead: "Terrassen und Balkone sind der Witterung ausgesetzt.",
    body: "Robuste Materialien und fachmännische Montage sorgen für eine langfristige Abdichtung.",
    image: AA_IMG.balkon,
    icon: AA_IMG.balkonIcon,
    stills: [AA_IMG.balkon, AA_IMG.balkon2],
  },
  {
    id: "fenster",
    label: "Dachfenster",
    from: "11",
    unit: "Leistung",
    wait: "Velux und Roto",
    pills: ["Velux", "Roto", "Montage"],
    lead: "Gemeinsam finden wir das passende Fenster.",
    body: "Wir montieren Velux- und Roto-Dachfenster fachgerecht.",
    image: AA_IMG.fenster,
    icon: AA_IMG.fensterIcon,
    stills: [AA_IMG.fenster, AA_IMG.fenster2],
  },
  {
    id: "daemmung",
    label: "Wärmedämmung",
    from: "12",
    unit: "Leistung",
    wait: "Dach und Wohnklima",
    pills: ["Dämmung", "Kosten", "Wohnklima"],
    lead: "Eine fachgerechte Wärmedämmung spart Kosten.",
    body: "Sie hat Einfluss auf die Innentemperatur und damit auf Ihr Wohnklima.",
    image: AA_IMG.daemmung,
    icon: AA_IMG.daemmungIcon,
    stills: [AA_IMG.daemmung, AA_IMG.daemmung2],
  },
];

export const AA_JOBS = [
  {
    title: "Dachdeckermeister (m/w/d)",
    lead: "Wir suchen einen erfahrenen Dachdeckermeister, der unser Team mit Fachwissen und Führungskompetenz bereichert.",
    offer: [
      "Faires Gehalt – zwischen 60.000 € und 96.000 € brutto Jahresgehalt, abhängig von Qualifikationen, immer pünktlich ausgezahlt",
      "Firmenwagen – inklusive Tankkarte zur privaten Nutzung",
      "Firmenhandy – modernes iPhone von Apple",
      "Geregelte Arbeitszeiten – Montag bis Freitag 7.00–16.00 Uhr",
      "Weiterbildung – individuelle Förderung und Entwicklungsmöglichkeiten",
      "Top Ausstattung – hochwertige Maschinen, Werkzeuge und eine moderne Fahrzeugflotte inklusive Hubsteiger",
      "Energie für den Tag – täglich frisches Frühstück, Getränke und Obst von lokalen Lieferanten und Metzgern",
      "Firmenkredit – Möglichkeit auf einen Firmenkredit nach einem Jahr Betriebszugehörigkeit",
    ],
    tasks: [
      "Angebotserstellung und Rechnungswesen",
      "Personalführung und Bürokoordination",
      "Planung und Koordination von Baustellen",
      "PC-basierte Verwaltungsaufgaben",
    ],
    expect: [
      "Abgeschlossener Meisterbrief im Dachdeckerhandwerk",
      "Relevante Berufserfahrung in der Branche",
      "Führerschein der Klasse B oder C1",
      "Ausgeprägtes Organisationstalent und Führungskompetenz",
    ],
  },
  {
    title: "Dachdecker (m/w/d)",
    lead: "Verstärke unser Team als Dachdeckergeselle und bringe dein handwerkliches Geschick in vielfältige Projekte ein.",
    offer: [
      "Faires Gehalt: überdurchschnittliches Gehalt und immer pünktlich ausgezahlt",
      "Weiterbildung: individuelle Förderung und Entwicklungsmöglichkeiten",
      "Top Ausstattung: hochwertige Maschinen, Werkzeuge und eine moderne Fahrzeugflotte inklusive Hubsteiger",
      "Energie für den Tag: täglich frisches Frühstück, Getränke und Obst von lokalen Lieferanten und Metzgern",
      "Firmenkredit: Möglichkeit auf einen Firmenkredit nach einem Jahr Betriebszugehörigkeit",
    ],
    tasks: [
      "Durchführung von Dachdeckungs- und Abdichtungsarbeiten",
      "Mitarbeit bei der Installation von Photovoltaik-Anlagen",
      "Wartung und Reparatur von Dachrinnen und Fassaden",
      "Unterstützung bei der Baustellenkoordination",
    ],
    expect: [
      "Abgeschlossene Ausbildung als Dachdeckergeselle",
      "Führerschein Klasse B",
      "Zuverlässigkeit und handwerkliches Geschick",
    ],
  },
  {
    title: "Ausbildung zum Dachdecker (m/w/d)",
    lead: "Starte deine berufliche Zukunft mit einer Ausbildung zum Dachdecker und lerne das Handwerk von der Pike auf.",
    offer: [
      "Ausbildungsvergütung: faire Bezahlung während der gesamten Ausbildungszeit – stets überpünktlich ausgezahlt",
      "Persönliche Betreuung: Wir wissen, dass der Anfang herausfordernd sein kann. Deshalb wirst du von erfahrenen Meistern und Gesellen begleitet, die dich unterstützen und dein Talent fördern",
      "Praktische Erfahrung: vielfältige Einsätze auf unterschiedlichen Baustellen",
      "Zukunftsperspektive: gute Übernahmechancen nach erfolgreicher Ausbildung",
      "Energie für den Tag: täglich frisches Frühstück, Getränke und Obst von lokalen Lieferanten und Metzgern",
      "Keine Wochenendarbeit",
    ],
    tasks: [
      "Erlernen aller Aspekte des Dachdeckerhandwerks",
      "Unterstützung bei verschiedenen Bauprojekten",
      "Teilnahme an internen und externen Schulungen und Workshops",
    ],
    expect: [
      "Mindestens einen Hauptschulabschluss mitbringen",
      "Interesse am Handwerk und Bereitschaft zum Lernen zeigen",
      "Teamfähigkeit und Zuverlässigkeit besitzen",
      "Schwindelfrei sind",
    ],
  },
] as const;

export const AA_FAQ = [
  {
    q: "Wie erreichen Sie uns?",
    a: "Telefon 0203 608 607 07, E-Mail info@a1dachwelt.de. Das Büro ist montags bis freitags von 7 bis 16 Uhr besetzt.",
  },
  {
    q: "Was passiert nach dem ersten Kontakt?",
    a: "Wir besichtigen mit Ihnen die Baustelle. Danach erhalten Sie ein detailliertes und individuelles Angebot. Nichts geschieht ohne Ihre Zustimmung.",
  },
  {
    q: "Arbeiten Sie auch für Hausverwaltungen?",
    a: "Ja. Zu den Kunden gehören gewerbliche Großkunden und Hausverwaltungen aus dem Ruhrgebiet, ebenso private Hausbesitzer.",
  },
  {
    q: "Kommen Sie auch in größere Höhe?",
    a: "Mit dem eigenen Hubsteiger sind Dacharbeiten in einer Höhe von bis zu 23 m möglich.",
  },
  {
    q: "Wo ist der Sitz?",
    a: "Rudolf-Schönstedt-Straße 31, 47053 Duisburg. Der Meisterbetrieb arbeitet in Duisburg und Umgebung.",
  },
  {
    q: "Bieten Sie auch Baumaterial an?",
    a: "Ja. Groß- und Einzelhandel mit Baumaterialien aller Art. Preise und Lieferbedingungen nennen wir auf Anfrage.",
  },
] as const;

export const AA_MARQUEE = [
  "Dachdeckung",
  "Flachdach",
  "Photovoltaik",
  "Klempner",
  "Fassade",
  "Sturmschäden",
  "Duisburg",
] as const;
