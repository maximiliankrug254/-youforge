"use client";

import Image from "next/image";
import { useState } from "react";
import {
  AUE_FILTERS,
  AUE_SERVICES,
  formatEur,
  type AueFilterId,
} from "@/components/demo/aue/aue-content";
import { useAueOrder } from "@/components/demo/aue/aue-order";
import { AueReveal } from "@/components/demo/aue/AueReveal";

export function AueShelf() {
  const { id, setId } = useAueOrder();
  const [filter, setFilter] = useState<AueFilterId>("alle");
  const list = AUE_SERVICES.filter((item) => filter === "alle" || item.group === filter);
  const prices = AUE_SERVICES.map((item) => item.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);

  function choose(next: (typeof AUE_SERVICES)[number]["id"]) {
    setId(next);
    document.getElementById("karte")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <section id="praxis" className="scroll-mt-32 bg-[var(--aue-paper)] px-5 py-20 text-[var(--aue-ink)] lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <AueReveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--aue-sage)]">Die Praxis</p>
          <h2 className="aue-display mt-3 max-w-xl text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95]">
            Sechs Termine. Sie wählen.
          </h2>
          <p className="mt-4 max-w-lg text-[1.05rem] leading-relaxed text-[var(--aue-ink-soft)]">
            Von {formatEur(min)} bis {formatEur(max)}. Ein Tipp, und die Karte oben übernimmt den Termin.
            Für Kinder bleibt ein Elternteil im Raum.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {AUE_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded-full px-4 py-2 text-sm ${
                  filter === item.id ? "bg-[var(--aue-sage)] text-white" : "bg-white/70 text-[var(--aue-ink)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </AueReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((item) => (
            <article
              key={item.id}
              className={`group overflow-hidden rounded-[1.4rem] bg-[var(--aue-card)] transition duration-500 ${
                id === item.id ? "ring-2 ring-[var(--aue-sage)]" : "hover:-translate-y-1"
              }`}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 50vw"
                  className={`${item.fit} transition duration-700 ease-out group-hover:scale-[1.05]`}
                />
              </div>
              <div className="p-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--aue-sage)]">{item.tag}</p>
                <h3 className="aue-display mt-1 text-[1.8rem] leading-none">{item.name}</h3>
                <p className="mt-2 text-sm leading-snug text-[var(--aue-ink-soft)]">{item.line}</p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">
                    {item.minutes} Min. · {formatEur(item.price)}
                  </p>
                  <button
                    type="button"
                    onClick={() => choose(item.id)}
                    className="rounded-full bg-[var(--aue-sage)] px-3 py-2 text-[13px] font-medium text-white"
                  >
                    {id === item.id ? "Gewählt" : "Anfragen"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
