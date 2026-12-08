import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { catalogStyles, getCatalogNavItems } from "@/lib/catalog";

const TEASER_COUNT = 8;

function SprocketRow({ count = 14 }: { count?: number }) {
  return (
    <div className="flex justify-between gap-1 px-2 py-1.5" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="h-2 w-2 shrink-0 rounded-[2px] bg-black/80 ring-1 ring-white/15"
        />
      ))}
    </div>
  );
}

export function CatalogTeaser() {
  const styles = catalogStyles.slice(0, TEASER_COUNT);
  const total = getCatalogNavItems().length;

  return (
    <section className="border-t border-border px-6 py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <SectionLabel number="07" title="KATALOG" />
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
            Website-Stile zum Durchblättern.
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Ein Lookbook — keine Portfolio-Cases. Eine Branche, eine Demo.
          </p>
        </FadeIn>

        <FadeIn delay={0.08} className="mt-12">
          <div className="overflow-hidden rounded-lg border border-border/70 bg-[#0c0c0c] shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2 sm:px-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/55">
                Filmstreifen · Vorschau
              </p>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
                {String(total).padStart(2, "0")} Stile
              </p>
            </div>

            <SprocketRow />

            <div className="relative border-y border-white/10 bg-black">
              <ul
                className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-2 py-2.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                aria-label="Katalog-Vorschau"
              >
                {styles.map((style, i) => (
                  <li key={style.slug} className="snap-start">
                    <Link
                      href="/katalog"
                      className="group relative block h-[7.5rem] w-[11.5rem] shrink-0 overflow-hidden rounded-[2px] bg-neutral-950 ring-1 ring-white/10 transition hover:ring-accent/55 sm:h-[8.5rem] sm:w-[13rem]"
                    >
                      <Image
                        src={style.image}
                        alt={`${style.industry} — ${style.title}`}
                        fill
                        quality={82}
                        sizes="(max-width: 640px) 184px, 208px"
                        className="object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent px-2.5 pb-2 pt-8">
                        <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                          {String(i + 1).padStart(2, "0")} ·{" "}
                          {style.format ?? style.industry}
                        </span>
                        <span className="mt-0.5 block text-sm font-medium tracking-tight text-white">
                          {style.title}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <span
                className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black to-transparent"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black to-transparent"
                aria-hidden
              />
            </div>

            <SprocketRow />
          </div>
        </FadeIn>

        <FadeIn delay={0.16} className="mt-10">
          <Button href="/katalog" size="lg">
            Katalog öffnen →
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
