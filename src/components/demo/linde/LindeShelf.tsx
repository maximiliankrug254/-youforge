"use client";

import Image from "next/image";
import { useState } from "react";
import {
  LINDE_BOUQUETS,
  LINDE_FILTERS,
  formatEur,
  type LindeFilterId,
} from "@/components/demo/linde/linde-content";
import { useLindeOrder } from "@/components/demo/linde/linde-order";
import { LindeReveal } from "@/components/demo/linde/LindeReveal";

export function LindeShelf() {
  const { id, setId } = useLindeOrder();
  const [filter, setFilter] = useState<LindeFilterId>("alle");
  const list = LINDE_BOUQUETS.filter((item) => filter === "alle" || item.occasion === filter);

  function choose(next: (typeof LINDE_BOUQUETS)[number]["id"]) {
    setId(next);
    document.getElementById("strauss")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <section id="theke" className="scroll-mt-24 bg-[var(--linde-paper)] px-5 py-20 text-[var(--linde-ink)] lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <LindeReveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--linde-blush)]">Die Theke</p>
          <h2 className="linde-display mt-3 max-w-xl text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95]">
            Vierzehn Sträuße. Sie wählen.
          </h2>
          <p className="mt-4 max-w-lg text-[1.05rem] leading-relaxed text-[var(--linde-ink-soft)]">
            Von 16,90 € bis 39,90 €. Ein Tipp, und die Karte oben übernimmt den Strauß zur Vorbestellung.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {LINDE_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded-full px-4 py-2 text-sm ${
                  filter === item.id
                    ? "bg-[var(--linde-blush)] text-white"
                    : "bg-white/70 text-[var(--linde-ink)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </LindeReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((item) => (
            <article
              key={item.id}
              className={`overflow-hidden rounded-[1.4rem] bg-[var(--linde-card)] ${
                id === item.id ? "ring-2 ring-[var(--linde-blush)]" : ""
              }`}
            >
              <div className="relative aspect-[4/5]">
                <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 30vw, 50vw" className={item.fit} />
              </div>
              <div className="p-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--linde-blush)]">{item.tag}</p>
                <h3 className="linde-display mt-1 text-[1.8rem] leading-none">{item.name}</h3>
                <p className="mt-2 text-sm leading-snug text-[var(--linde-ink-soft)]">{item.line}</p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">{formatEur(item.price)}</p>
                  <button
                    type="button"
                    onClick={() => choose(item.id)}
                    className="rounded-full bg-[var(--linde-blush)] px-3 py-2 text-[13px] font-medium text-white"
                  >
                    {id === item.id ? "Gewählt" : "Vorbestellen"}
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
