"use client";

import { useState } from "react";
import { AA, AA_IMG } from "@/components/demo/stelzer/aa-config";
import { AA_JOBS } from "@/components/demo/stelzer/aa-content";
import { AaButton } from "@/components/demo/stelzer/AaButton";
import Image from "next/image";

export function AaJobs() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="stellen"
      data-aa-tone="tan"
      className="relative z-10 scroll-mt-24 bg-[var(--aa-tan)] px-5 py-20 text-[var(--aa-ink)] sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1100px]">
        <p className="text-[13px] uppercase tracking-[0.18em] opacity-55">Jobangebote</p>
        <h2 className="mt-3 max-w-3xl font-aa-display text-[clamp(2rem,4vw,3.2rem)] leading-none tracking-[-0.03em]">
          Starte deine Karriere bei der A1 Dachwelt GmbH.
        </h2>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed">
          Einfacher Bewerbungsprozess ohne Anschreiben: Schicke uns eine E-Mail und wir melden uns für ein unkompliziertes und schnelles Kennenlernen.
        </p>

        <div className="relative mt-10 min-h-[220px] overflow-hidden rounded-[1.8rem] sm:min-h-[280px]">
          <Image
            src={AA_IMG.dach2}
            alt="Demoaufnahme zum Dachhandwerk, keine Baustelle von A1 Dachwelt"
            fill
            sizes="(max-width: 1100px) 100vw, 1100px"
            quality={90}
            className="object-cover"
          />
        </div>

        <ul className="mt-10">
          {AA_JOBS.map((job, idx) => {
            const isOpen = open === idx;
            return (
              <li key={job.title} className="border-t border-[var(--aa-ink)]/15">
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  onClick={() => setOpen(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                >
                  <span className="flex-1 font-aa-display text-[clamp(1.5rem,3vw,2.2rem)] leading-none tracking-[-0.03em]">
                    {job.title}
                  </span>
                  <span className="text-lg leading-none">{isOpen ? "–" : "+"}</span>
                </button>
                {isOpen ? (
                  <div className="space-y-6 pb-8 text-[16px] leading-relaxed">
                    <p>{job.lead}</p>
                    <div>
                      <p className="text-[12px] uppercase tracking-[0.16em] opacity-55">Das bieten wir</p>
                      <ul className="mt-3 list-disc space-y-1 pl-5">
                        {job.offer.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[12px] uppercase tracking-[0.16em] opacity-55">Deine Aufgaben</p>
                      <ul className="mt-3 list-disc space-y-1 pl-5">
                        {job.tasks.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[12px] uppercase tracking-[0.16em] opacity-55">Das erwarten wir</p>
                      <ul className="mt-3 list-disc space-y-1 pl-5">
                        {job.expect.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>

        <div className="mt-8">
          <AaButton href={`mailto:${AA.contact.email}`} className="bg-[var(--aa-ink)] text-[var(--aa-cream)]">
            Per E-Mail bewerben
          </AaButton>
        </div>
      </div>
    </section>
  );
}
