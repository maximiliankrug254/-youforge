import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { CatalogFilmJump } from "@/components/catalog/CatalogFilmJump";
import { Button } from "@/components/ui/Button";
import {
  getCatalogNavItems,
  isExternalCatalogHref,
  type CatalogStyle,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";

function CatalogDemoLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (isExternalCatalogHref(href)) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function SingleDemoArticle({
  style,
  index,
  reverse,
}: {
  style: CatalogStyle;
  index: number;
  reverse: boolean;
}) {
  return (
    <article
      id={style.slug}
      className="scroll-mt-36 border-b border-border sm:scroll-mt-40"
    >
      <div className="mx-auto grid max-w-[92rem] lg:grid-cols-12 lg:items-stretch">
        <CatalogDemoLink
          href={style.href}
          className={cn(
            "group relative block bg-black lg:col-span-7",
            reverse && "lg:order-2"
          )}
        >
          <span className="relative block aspect-[16/10] w-full">
            <Image
              src={style.image}
              alt={`${style.industry} — ${style.title}`}
              fill
              quality={92}
              priority={index === 0}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-contain transition duration-500 group-hover:opacity-95"
            />
          </span>
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/80 backdrop-blur-sm">
            {style.format
              ? `Living Demo · ${style.format}`
              : "Living Demo"}
          </span>
        </CatalogDemoLink>

        <div
          className={cn(
            "flex flex-col justify-between px-6 py-12 sm:px-10 lg:col-span-5 lg:px-14 lg:py-16",
            reverse && "lg:order-1"
          )}
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
              {style.industry}
              {style.format ? ` · ${style.format}` : ""}
            </p>
            <p className="mt-8 font-mono text-[clamp(3.5rem,8vw,6.5rem)] font-bold leading-none tracking-tighter text-foreground/8">
              {String(index + 1).padStart(2, "0")}
            </p>
          </div>

          <div className="mt-10">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {style.title}
            </h2>
            <p className="mt-4 max-w-sm text-lg leading-relaxed text-muted">
              {style.line}
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {style.format
                ? `Living Demo · ${style.format} · frei klickbar`
                : "Living Demo · frei klickbar"}
            </p>
            <CatalogDemoLink
              href={style.href}
              className="mt-8 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:text-accent"
            >
              <span className="h-px w-10 bg-accent" aria-hidden />
              Demo öffnen →
            </CatalogDemoLink>
          </div>
        </div>
      </div>
    </article>
  );
}

function GroupedDemosArticle({
  id,
  industry,
  demos,
  index,
}: {
  id: string;
  industry: string;
  demos: CatalogStyle[];
  index: number;
}) {
  return (
    <article
      id={id}
      className="scroll-mt-36 border-b border-border sm:scroll-mt-40"
    >
      <div className="mx-auto max-w-[92rem] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
              {industry}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {industry}
            </h2>
            <p className="mt-3 max-w-md text-muted">
              Zwei Auftritte auf Englisch — Tattoo und Rent auf Bali.
            </p>
          </div>
          <p className="font-mono text-[clamp(3.5rem,8vw,6.5rem)] font-bold leading-none tracking-tighter text-foreground/8">
            {String(index + 1).padStart(2, "0")}
          </p>
        </div>

        <ul className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          {demos.map((demo) => (
            <li key={demo.slug} id={demo.slug} className="scroll-mt-40">
              <CatalogDemoLink
                href={demo.href}
                className="group relative block overflow-hidden bg-black ring-1 ring-border/60"
              >
                <span className="relative block aspect-[16/10] w-full">
                  <Image
                    src={demo.image}
                    alt={`${demo.format ?? demo.industry} — ${demo.title}`}
                    fill
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-contain transition duration-500 group-hover:opacity-95"
                  />
                </span>
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/80 backdrop-blur-sm">
                  Living Demo · {demo.format ?? industry}
                </span>
              </CatalogDemoLink>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                {demo.format}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">
                {demo.title}
              </h3>
              <p className="mt-2 max-w-sm text-muted">{demo.line}</p>
              <CatalogDemoLink
                href={demo.href}
                className="mt-5 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:text-accent"
              >
                <span className="h-px w-10 bg-accent" aria-hidden />
                Demo öffnen →
              </CatalogDemoLink>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function CatalogLookbook() {
  const navItems = getCatalogNavItems();

  return (
    <div className="bg-background pt-20">
      <header className="border-b border-border px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">
          <FadeIn>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
              Vol. 01 · {String(navItems.length).padStart(2, "0")} Stile
            </p>
            <h1 className="mt-6 text-[clamp(3rem,9vw,7.5rem)] font-bold uppercase leading-[0.88] tracking-tight">
              Katalog
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
              Auftritte zum Durchblättern. Eine Branche, eine Demo — oder ein
              International-Block. Kein Portfolio — ein Lookbook.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <ol className="border-t border-border">
              {navItems.map((item, i) => (
                <li key={item.id} className="border-b border-border">
                  <a
                    href={`#${item.id}`}
                    className="group flex items-baseline justify-between gap-4 py-3"
                  >
                    <span className="font-mono text-[10px] tabular-nums tracking-[0.18em] text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-sm font-medium tracking-tight transition-colors group-hover:text-accent">
                      {item.industry}
                      {item.format ? (
                        <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                          · {item.format}
                        </span>
                      ) : item.demos.length > 1 ? (
                        <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                          · {item.demos.length} Demos
                        </span>
                      ) : null}
                    </span>
                    <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted/70 sm:block">
                      {item.demos.length > 1
                        ? item.demos.map((d) => d.title).join(" · ")
                        : item.title}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </FadeIn>
        </div>
      </header>

      <CatalogFilmJump />

      <div>
        {navItems.map((item, i) => {
          if (item.demos.length > 1) {
            return (
              <GroupedDemosArticle
                key={item.id}
                id={item.id}
                industry={item.industry}
                demos={item.demos}
                index={i}
              />
            );
          }

          return (
            <SingleDemoArticle
              key={item.id}
              style={item.demos[0]}
              index={i}
              reverse={i % 2 === 1}
            />
          );
        })}
      </div>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-border pt-16 lg:flex-row lg:items-end lg:justify-between">
          <FadeIn>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              Maßarbeit
            </p>
            <h2 className="mt-4 max-w-lg text-3xl font-bold tracking-tight sm:text-4xl">
              Deine Branche ist nicht dabei.
            </h2>
            <p className="mt-4 max-w-md text-muted">
              Dann wird sie der nächste Eintrag. Festpreis nach Briefing — du
              weißt vorher, was du zahlst.
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <Button href="/briefing" size="lg">
              Briefing starten →
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
