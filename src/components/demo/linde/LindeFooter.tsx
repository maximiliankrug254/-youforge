import { LINDE } from "@/components/demo/linde/linde-content";

export function LindeFooter() {
  return (
    <footer className="border-t border-[var(--linde-line)] bg-[#f8ecdf] px-5 py-12 text-[var(--linde-ink)] lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="linde-display text-[2.4rem] leading-none">{LINDE.brand}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--linde-ink-soft)]">
            Abholung Mo–Fr 14–18 Uhr, Samstag 9–13 Uhr. Im Laden.
          </p>
        </div>
        <div className="max-w-sm text-sm leading-relaxed text-[var(--linde-ink-soft)]">
          <p>Fiktive Marke. Living Demo von YouForge.</p>
          <a href={LINDE.youforge.contact} className="mt-2 inline-block text-[var(--linde-blush-deep)]">
            Seite wie diese anfragen
          </a>
          <p className="mt-4 text-[12px]">Filme und Fotos: Pexels, freie Lizenz.</p>
        </div>
      </div>
    </footer>
  );
}
