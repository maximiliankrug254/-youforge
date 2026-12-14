import { AUE } from "@/components/demo/aue/aue-content";

export function AueFooter() {
  return (
    <footer
      data-aue-footer
      className="border-t border-[var(--aue-line)] bg-[#e7efe8] px-5 py-12 text-[var(--aue-ink)] lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="aue-display text-[2.4rem] leading-none">{AUE.brand}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--aue-ink-soft)]">
            Termine nach Vereinbarung. Vormittag oder Nachmittag, in der Praxis.
          </p>
        </div>
        <div className="max-w-sm text-sm leading-relaxed text-[var(--aue-ink-soft)]">
          <p>Fiktive Praxis. Living Demo von YouForge.</p>
          <a href={AUE.youforge.contact} className="mt-2 inline-block text-[var(--aue-sage-deep)]">
            Seite wie diese anfragen
          </a>
          <p className="mt-4 text-[12px]">Fotos und Filme: Pexels, freie Lizenz.</p>
        </div>
      </div>
    </footer>
  );
}
