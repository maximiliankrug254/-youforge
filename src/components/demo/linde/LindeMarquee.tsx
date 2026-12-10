import { LINDE_MARQUEE } from "@/components/demo/linde/linde-content";

export function LindeMarquee() {
  const loop = [...LINDE_MARQUEE, ...LINDE_MARQUEE, ...LINDE_MARQUEE];

  return (
    <div className="overflow-hidden border-y border-[var(--linde-line)] bg-[var(--linde-paper)] py-4 text-[var(--linde-ink)]">
      <div className="linde-marquee flex w-max gap-8">
        {loop.map((word, index) => (
            <span key={`${word}-${index}`} className="text-[13px] tracking-[0.18em]" aria-hidden={index >= LINDE_MARQUEE.length}>
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}
