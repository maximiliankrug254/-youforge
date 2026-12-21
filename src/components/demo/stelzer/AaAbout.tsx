"use client";

import Image from "next/image";
import { AA, AA_IMG } from "@/components/demo/stelzer/aa-config";
import { AA_FACTS, AA_VALUES } from "@/components/demo/stelzer/aa-content";
import { AaButton } from "@/components/demo/stelzer/AaButton";

const PEOPLE = [
  {
    name: AA.makers.wood.name,
    role: AA.makers.wood.role,
    text: "Im Impressum als Vertretung der A1 Dachwelt GmbH genannt.",
  },
  {
    name: AA.makers.clay.name,
    role: AA.makers.clay.role,
    text: "Im Impressum als Vertretung der A1 Dachwelt GmbH genannt.",
  },
] as const;

export function AaAbout() {
  return (
    <section
      id="werkstatt"
      data-aa-tone="tan"
      className="relative z-10 scroll-mt-24 bg-[var(--aa-tan)] px-5 py-20 text-[var(--aa-ink)] sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1100px]">
        <p className="text-[10px] uppercase tracking-[0.32em] opacity-60">Der Betrieb</p>
        <h2 className="mt-4 max-w-3xl font-aa-display text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.035em]">
          Meisterbetrieb
          <br />
          in Duisburg.
        </h2>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed opacity-75">
          Die A1 Dachwelt GmbH ist ein Unternehmen der Klein Gruppe. Die Gruppe besteht seit über 100 Jahren und hat ihren Ursprung im Handwerk.
        </p>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed opacity-75">
          Zu den Kunden gehören gewerbliche Großkunden und Hausverwaltungen aus dem Ruhrgebiet, ebenso private Hausbesitzer. Mit dem eigenen Hubsteiger sind Dacharbeiten bis 23 m möglich.
        </p>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed opacity-75">
          Je nach Zustand Ihres Daches muss schnell gehandelt werden. Dafür haben wir vorgesorgt und unser Team inklusive Ausrüstung und Fahrzeugflotte vergrößert. So können wir Ihnen eine zeitnahe Besichtigung garantieren.
        </p>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed opacity-75">
          Durch unsere breit aufgestellte und moderne Fahrzeugflotte inklusive Hubsteiger können wir auch Dacharbeiten in Höhe von bis zu 23 m leisten und sind nicht auf Mietfahrzeuge angewiesen.
        </p>

        <div className="mt-12 grid gap-8 border-t border-[var(--aa-ink)]/20 pt-10 sm:grid-cols-2">
          {AA_VALUES.map((item) => (
            <article key={item.title}>
              <h3 className="font-aa-display text-[clamp(1.6rem,2.4vw,2.1rem)] leading-none tracking-[-0.03em]">
                {item.title}
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed opacity-75">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 grid border-t border-[var(--aa-ink)]/20 md:grid-cols-2">
          {PEOPLE.map((person, i) => (
            <article
              key={person.name}
              className={`py-10 md:py-14 ${i === 0 ? "md:pr-12" : "border-t border-[var(--aa-ink)]/20 md:border-l md:border-t-0 md:pl-12"}`}
            >
              <p className="text-[10px] uppercase tracking-[0.28em] opacity-50">
                0{i + 1} · {person.role}
              </p>
              <h3 className="mt-4 font-aa-display text-[clamp(2.4rem,4vw,3.6rem)] leading-[0.95] tracking-[-0.03em]">
                {person.name}
              </h3>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed opacity-80">{person.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid items-stretch gap-6 border-t border-[var(--aa-ink)]/20 pt-8 lg:grid-cols-[0.9fr_1.1fr]">
          <dl className="grid grid-cols-2 content-center gap-y-8">
            {AA_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="font-aa-display text-4xl tracking-[-0.04em] sm:text-5xl">{fact.n}</dt>
                <dd className="mt-2 text-[13px] uppercase tracking-[0.16em] opacity-60">{fact.label}</dd>
              </div>
            ))}
          </dl>
          <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] lg:min-h-[480px]">
            <Image
              src={AA_IMG.haus}
              alt="Demoaufnahme eines Hauses, keine Aufnahme von A1 Dachwelt"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={90}
              className="aa-breathe object-cover"
            />
          </div>
        </div>

        <div className="mt-10">
          <AaButton href={`tel:${AA.contact.phoneTel}`} className="bg-[var(--aa-ink)] text-[var(--aa-cream)]">
            Anrufen
          </AaButton>
        </div>
      </div>
    </section>
  );
}
