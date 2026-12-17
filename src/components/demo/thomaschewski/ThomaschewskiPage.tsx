"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { BewerbungDialog } from "@/components/demo/thomaschewski/BewerbungDialog";
import {
  tc,
  tcFacts,
  tcFilms,
  tcHeroFilm,
  tcJobTerms,
  tcJobsFilm,
  tcPhotos,
  tcRoles,
  tcWorks,
} from "@/components/demo/thomaschewski/content";

function Film({
  src,
  poster,
  alt,
  className,
}: {
  src: string;
  poster: string;
  alt: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce]);

  if (reduce) {
    return <img src={poster} alt={alt} className={className} />;
  }

  return (
    <video
      ref={ref}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden={alt === "" ? true : undefined}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

const EASE = [0.16, 1, 0.3, 1] as const;

function InstagramRail() {
  return (
    <a
      href={tc.instagram}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Instagram: ${tc.instagramHandle}`}
      className="group fixed right-0 z-30 flex items-center overflow-hidden rounded-l-full border border-r-0 border-white/10 bg-[#07090c]/90 text-white shadow-[0_12px_40px_rgba(7,9,12,0.35)] backdrop-blur-md bottom-[calc(5.35rem+env(safe-area-inset-bottom))] lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center bg-[var(--tc-red)]">
        <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5">
          <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" fill="none" stroke="white" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="white" strokeWidth="1.7" />
          <circle cx="17.15" cy="6.85" r="0.95" fill="white" />
        </svg>
      </span>
      <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-out motion-reduce:transition-none lg:group-hover:grid-cols-[1fr] lg:group-focus-visible:grid-cols-[1fr]">
        <span className="overflow-hidden">
          <span className="block whitespace-nowrap px-3.5 text-sm font-medium tracking-tight">
            {tc.instagramHandle}
          </span>
        </span>
      </span>
    </a>
  );
}

export function ThomaschewskiPage() {
  const reduceMotion = useReducedMotion();
  const [solid, setSolid] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease: EASE, delay },
        };

  return (
    <div className="bg-[#f4f7f8] text-[#14181c]">
      <header
        data-tc-nav
        className={`fixed inset-x-0 top-0 z-40 ${solid ? "bg-[#f4f7f8]/95 text-[#14181c] backdrop-blur-md" : "bg-gradient-to-b from-black/75 to-transparent text-white"}`}
      >
        <div className="tc-wrap flex items-center justify-between gap-3 py-2.5">
          <a href="#top" className="shrink-0 bg-white px-2 py-1">
            <img
              src="/demo/thomaschewski/logo.png"
              alt="Thomaschewski Tiefbau"
              width={1400}
              height={478}
              className="h-12 w-auto max-w-[58vw] object-contain object-left sm:h-[4.5rem] sm:max-w-[360px]"
            />
          </a>
          <nav
            className={`hidden items-center gap-8 text-sm font-medium md:flex ${solid ? "text-[#14181c]/70" : "text-white/75"}`}
            aria-label="Seite"
          >
            <a href="#arbeit" className="hover:text-[var(--tc-sky)]">
              Gewerke
            </a>
            <a href="#betrieb" className="hover:text-[var(--tc-sky)]">
              Betrieb
            </a>
            <a href="#stellen" className="hover:text-[var(--tc-sky)]">
              Stellen
            </a>
            <a href="#kontakt" className="hover:text-[var(--tc-sky)]">
              Kontakt
            </a>
          </nav>
          <a
            href={tc.phoneHref}
            className="inline-flex min-h-11 items-center bg-[var(--tc-sky)] px-4 text-sm font-semibold text-[#041018]"
          >
            Anrufen
          </a>
        </div>
        <div className="h-[3px] bg-[var(--tc-red)]" aria-hidden />
      </header>

      <main className="pb-24 lg:pb-0">
        <section id="top" className="relative isolate min-h-[100svh] overflow-hidden bg-black text-white">
          <Film
            src={tcHeroFilm.src}
            poster={tcHeroFilm.poster}
            alt={tcHeroFilm.alt}
            className="absolute inset-0 h-full w-full object-cover object-[center_28%]"
          />
          <div
            className="pointer-events-none absolute -left-[6%] bottom-[8%] h-[36vw] w-[36vw] rounded-full bg-[radial-gradient(circle,rgba(0,170,228,0.18),transparent_70%)] blur-3xl"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,9,12,0.78)_0%,rgba(7,9,12,0.28)_48%,rgba(7,9,12,0.34)_100%)]"
            aria-hidden
          />

          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pb-28 pt-24 sm:px-8 lg:px-12 lg:pb-16">
            <motion.p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--tc-sky)]" {...rise(0)}>
              <span className="mr-2 inline-block h-1.5 w-1.5 bg-[var(--tc-sky)] align-middle" aria-hidden />
              {tc.place}
            </motion.p>
            <motion.h1
              className="tc-display mt-4 max-w-[12ch] text-[clamp(4.2rem,16vw,8.5rem)] font-semibold leading-[0.84] tracking-[-0.045em]"
              {...rise(0.08)}
            >
              Tiefbau
              <span className="mt-1 block text-[clamp(1.7rem,5.4vw,3.4rem)] font-medium tracking-[-0.04em] text-[var(--tc-sky)]">
                seit 1989
              </span>
            </motion.h1>
            <motion.p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg" {...rise(0.18)}>
              Straßenbau, Erdbau und Leitungsbau für Städte, Gemeinden und Unternehmen. Die Thomaschewski
              GmbH ist ein Familienunternehmen. Das Handwerk ist in der vierten Generation.
            </motion.p>
            <motion.div className="mt-8 flex flex-wrap gap-3" {...rise(0.28)}>
              <a
                href={tc.phoneHref}
                className="inline-flex min-h-12 items-center bg-[var(--tc-sky)] px-5 text-sm font-semibold text-[#041018]"
              >
                {tc.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => setApplyOpen(true)}
                className="inline-flex min-h-12 items-center bg-white px-5 text-sm font-semibold text-[#041018]"
              >
                Jetzt bewerben
              </button>
              <a
                href={`mailto:${tc.email}?subject=Anfrage%20Tiefbau`}
                className="inline-flex min-h-12 items-center border border-white/35 px-5 text-sm font-semibold text-white"
              >
                Nachricht schreiben
              </a>
            </motion.div>
          </div>
        </section>

        <section className="px-3 py-3 sm:px-4 sm:py-4 lg:px-6" aria-label="Aus dem Betrieb">
          <ul className="mx-auto grid max-w-[1440px] grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {tcPhotos.map((photo) => (
              <li key={photo.src} className="aspect-square overflow-hidden bg-[#d5e3ea]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={640}
                  height={640}
                  className={`h-full w-full object-cover ${photo.focus}`}
                />
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-[var(--tc-sky)] text-[#041018]" aria-label="Eckdaten">
          <dl className="mx-auto grid max-w-[1440px] sm:grid-cols-2 lg:grid-cols-4">
            {tcFacts.map((fact) => (
              <div key={fact.value} className="border-b border-[#041018]/15 px-5 py-8 last:border-b-0 sm:px-8 lg:border-b-0 lg:border-l lg:px-8 lg:first:border-l-0">
                <dt className="tc-display text-[clamp(3.2rem,6vw,4.6rem)] font-semibold leading-none tracking-[-0.045em]">
                  {fact.value}
                </dt>
                <dd className="mt-3 max-w-[22ch] text-sm leading-relaxed text-[#041018]/80">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="arbeit" className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-[1440px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--tc-sky-deep)]">Gewerke</p>
            <h2 className="tc-display mt-3 max-w-[14ch] text-[clamp(2.6rem,7vw,4.6rem)] font-semibold leading-[0.9] tracking-[-0.04em]">
              Straße, Erde, Leitung
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#14181c]/75 sm:text-lg">
              Ein Ansprechpartner für alle drei. Der Sitz ist Großen-Buseck, der Einsatz liegt vor allem im
              Postleitzahlgebiet 35.
            </p>
            <ol className="mt-12 border-t border-[#14181c]/12">
              {tcWorks.map((work) => (
                <li key={work.title} className="grid gap-3 border-b border-[#14181c]/12 py-8 lg:grid-cols-12 lg:items-start lg:gap-8 lg:py-10">
                  <p className="text-sm font-semibold tracking-[0.18em] text-[var(--tc-sky-deep)] lg:col-span-1">{work.n}</p>
                  <h3 className="tc-display text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[0.92] tracking-[-0.04em] lg:col-span-4">
                    {work.title}
                  </h3>
                  <p className="max-w-xl text-base leading-relaxed text-[#14181c]/75 sm:text-lg lg:col-span-7 lg:pt-2">
                    {work.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-4 pb-8 sm:px-6 lg:px-10" aria-label="Straßenbau und Erdbau">
          <div className="mx-auto grid max-w-[1440px] gap-4 md:grid-cols-2 md:gap-5">
            {tcFilms.map((film) => (
              <figure key={film.src} className="relative aspect-video overflow-hidden rounded-[1.6rem] sm:rounded-[1.85rem]">
                <Film
                  src={film.src}
                  poster={film.poster}
                  alt={film.alt}
                  className={`absolute inset-0 h-full w-full object-cover ${film.focus}`}
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-5 pb-16 pt-12 text-sm font-medium text-white lg:pb-5">
                  {film.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="betrieb" className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--tc-sky-deep)]">
                Familie aus Großen-Buseck
              </p>
              <h2
                aria-label="Armin Thomaschewski und Boris Thomaschewski"
                className="tc-display mt-3 max-w-[12ch] text-[clamp(2.8rem,7vw,4.8rem)] font-semibold leading-[0.92] tracking-[-0.04em]"
              >
                Armin und Boris
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#14181c]/75 sm:text-lg">
                Wir führen den Betrieb in der vierten Generation. Unsere GmbH gibt es seit 1989. Im Tiefbau
                ist unsere Familie schon länger dabei.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#14181c]/75 sm:text-lg">
                {`Von der ${tc.street} in Buseck aus sind wir unterwegs, vor allem im Postleitzahlgebiet\u00a035.`}
              </p>
            </div>
            <div className="overflow-hidden rounded-[1.6rem] bg-[#d5e3ea] sm:rounded-[1.85rem] lg:col-span-6">
              <img
                src={tcPhotos[3].src}
                alt={tcPhotos[3].alt}
                className={`aspect-[4/3] w-full object-cover ${tcPhotos[3].focus}`}
              />
            </div>
          </div>
        </section>

        <section id="stellen">
          <div className="relative isolate min-h-[48svh] overflow-hidden bg-black text-white sm:min-h-[56vh]">
            <Film
              src={tcJobsFilm.src}
              poster={tcJobsFilm.poster}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,9,12,0.72),rgba(7,9,12,0.28))]" aria-hidden />
            <div className="relative z-10 mx-auto flex min-h-[48svh] max-w-[1440px] flex-col justify-end px-5 py-12 sm:min-h-[56vh] sm:px-8 lg:px-12 lg:py-16">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--tc-sky)] [text-shadow:0_1px_8px_rgba(0,0,0,0.85)]">
                Team
              </p>
              <h2 className="tc-display mt-3 max-w-[10ch] text-[clamp(3.2rem,10vw,6.2rem)] font-semibold leading-[0.86] tracking-[-0.045em]">
                Wir suchen Mitarbeiter
              </h2>
            </div>
          </div>
          <div className="px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--tc-sky-deep)]">Gesucht</p>
                <ul className="mt-4 border-t border-[#14181c]/12">
                  {tcRoles.map((role) => (
                    <li key={role} className="border-b border-[#14181c]/12 py-4 text-lg font-medium sm:text-xl">
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--tc-sky-deep)]">Konditionen</p>
                <ul className="mt-4 border-t border-[#14181c]/12">
                  {tcJobTerms.map((term) => (
                    <li key={term} className="border-b border-[#14181c]/12 py-4 text-base text-[#14181c]/85 sm:text-lg">
                      {term}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mx-auto mt-12 max-w-[1440px]">
              <p className="text-base text-[#14181c]/75 sm:text-lg">Bewerbung per Mail an</p>
              <a
                href={`mailto:${tc.jobsEmail}?subject=Bewerbung`}
                className="mt-2 block max-w-full break-words text-lg font-semibold tracking-tight text-[var(--tc-sky-deep)] underline decoration-[var(--tc-sky)]/40 underline-offset-4 sm:text-xl"
              >
                {tc.jobsEmail}
              </a>
              <button
                type="button"
                onClick={() => setApplyOpen(true)}
                className="mt-6 inline-flex min-h-12 w-fit items-center bg-[var(--tc-sky)] px-5 text-sm font-semibold text-[#041018]"
              >
                Jetzt bewerben
              </button>
            </div>
          </div>
        </section>

        <section id="kontakt" className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-[1440px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--tc-sky-deep)]">
              Erreichbar in {tc.place}
            </p>
            <h2 className="tc-display mt-4 text-[clamp(2.6rem,9vw,6.6rem)] font-semibold leading-none tracking-[-0.045em] text-[var(--tc-sky-deep)]">
              <a href={tc.phoneHref} className="hover:text-[#041018]">
                {tc.phoneDisplay}
              </a>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#14181c]/75 sm:text-lg">
              Rufen Sie an oder schreiben Sie uns. Nennen Sie den Ort, das Gewerk und worum es geht.
            </p>
            <div className="mt-10 grid gap-8 border-t border-[#14181c]/12 pt-8 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--tc-sky-deep)]">Adresse</p>
                <p className="mt-2 text-[#14181c]/75">
                  {tc.name}
                  <br />
                  {tc.street}
                  <br />
                  {tc.city}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--tc-sky-deep)]">E-Mail</p>
                <a href={`mailto:${tc.email}`} className="mt-2 block font-medium break-words text-[#14181c] hover:text-[var(--tc-sky-deep)]">
                  {tc.email}
                </a>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--tc-sky-deep)]">Instagram</p>
                <a
                  href={tc.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block font-medium text-[#14181c] hover:text-[var(--tc-sky-deep)]"
                >
                  {tc.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer data-tc-foot className="border-t border-[#14181c]/10 px-5 pb-28 pt-6 text-sm text-[#14181c]/55 lg:px-12 lg:pb-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/demo/thomaschewski/impressum" className="text-[#14181c]/80 hover:text-[#14181c]">
            Impressum
          </Link>
          <Link href="/demo/thomaschewski/datenschutz" className="text-[#14181c]/80 hover:text-[#14181c]">
            Datenschutz
          </Link>
          <span>Entwurf für die {tc.name}</span>
        </div>
      </footer>

      <InstagramRail />
      <BewerbungDialog open={applyOpen} onClose={() => setApplyOpen(false)} />

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#14181c]/10 bg-[#f4f7f8]/95 px-3 py-2.5 backdrop-blur-md lg:hidden pb-[max(0.65rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-lg gap-2">
          <a
            href={tc.phoneHref}
            className="inline-flex min-h-12 flex-1 items-center justify-center bg-[var(--tc-sky)] text-sm font-semibold text-[#041018]"
          >
            Anrufen
          </a>
          <a
            href="#kontakt"
            className="inline-flex min-h-12 flex-1 items-center justify-center border border-[#14181c]/20 text-sm font-semibold text-[#14181c]"
          >
            Anfrage
          </a>
        </div>
      </div>
    </div>
  );
}
