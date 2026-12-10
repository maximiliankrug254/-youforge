import { LINDE_SLOTS } from "@/components/demo/linde/linde-content";
import { LindeReveal } from "@/components/demo/linde/LindeReveal";

export function LindePickup() {
  return (
    <section id="abholung" className="scroll-mt-24 bg-[var(--linde-paper)] px-5 py-20 text-[var(--linde-ink)] lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <LindeReveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--linde-blush)]">Abholung</p>
          <h2 className="linde-display mt-3 max-w-xl text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95]">
            Ihr Strauß. Ihr Tag.
          </h2>
          <p className="mt-4 max-w-lg text-[1.05rem] leading-relaxed text-[var(--linde-ink-soft)]">
            Sie wählen den Strauß und den Tag. Mo–Fr 14–18 Uhr oder Samstag 9–13 Uhr.
          </p>
        </LindeReveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {LINDE_SLOTS.map((slot, index) => (
            <li key={slot.id}>
              <LindeReveal delay={index * 0.08}>
                <div className="rounded-[1.4rem] bg-[var(--linde-card)] px-6 py-8">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--linde-blush)]">{slot.day}</p>
                  <p className="linde-display mt-2 text-[3rem] leading-none">{slot.hours}</p>
                </div>
              </LindeReveal>
            </li>
          ))}
        </ul>
        <a
          href="#theke"
          className="mt-10 inline-flex rounded-full bg-[var(--linde-blush)] px-5 py-3.5 text-sm font-medium text-white"
        >
          Ihren Strauß wählen
        </a>
      </div>
    </section>
  );
}
