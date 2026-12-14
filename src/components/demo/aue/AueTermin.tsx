import { AUE_SLOTS } from "@/components/demo/aue/aue-content";
import { AueReveal } from "@/components/demo/aue/AueReveal";

export function AueTermin() {
  return (
    <section id="termin" className="scroll-mt-32 bg-[var(--aue-paper)] px-5 py-20 text-[var(--aue-ink)] lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <AueReveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--aue-sage)]">Termin</p>
          <h2 className="aue-display mt-3 max-w-xl text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95]">
            Ihr Termin. Ihr Fenster.
          </h2>
          <p className="mt-4 max-w-lg text-[1.05rem] leading-relaxed text-[var(--aue-ink-soft)]">
            Sie wählen die Leistung und das Fenster. Erst ankommen, dann der Befund, dann die Behandlung.
            Vormittag 9–12 Uhr oder Nachmittag 15–18 Uhr.
          </p>
        </AueReveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {AUE_SLOTS.map((slot, index) => (
            <li key={slot.id}>
              <AueReveal delay={index * 0.08}>
                <div className="rounded-[1.4rem] bg-[var(--aue-card)] px-6 py-8">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--aue-sage)]">{slot.day}</p>
                  <p className="aue-display mt-2 text-[3rem] leading-none">{slot.hours}</p>
                </div>
              </AueReveal>
            </li>
          ))}
        </ul>
        <a
          href="#karte"
          className="mt-10 inline-flex rounded-full bg-[var(--aue-sage)] px-5 py-3.5 text-sm font-medium text-white"
        >
          Ihren Termin wählen
        </a>
      </div>
    </section>
  );
}
