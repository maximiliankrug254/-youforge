import { AUE_MARQUEE } from "@/components/demo/aue/aue-content";

export function AueMarquee() {
  const loop = [...AUE_MARQUEE, ...AUE_MARQUEE, ...AUE_MARQUEE];

  return (
    <div className="overflow-hidden border-y border-[var(--aue-line)] bg-[var(--aue-paper)] py-4 text-[var(--aue-ink)]">
      <div className="aue-marquee flex w-max gap-8">
        {loop.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="text-[13px] tracking-[0.18em]"
            aria-hidden={index >= AUE_MARQUEE.length}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}
