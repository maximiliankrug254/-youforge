"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { RSI, RSI_IMG, rsiWhatsApp } from "@/components/demo/royal-spirit/rsi-config";
import { RSI_COPY, RSI_NAV, RSI_TICKER } from "@/components/demo/royal-spirit/rsi-content";
import { RsiWork, type RsiShot } from "@/components/demo/royal-spirit/RsiFeed";
import { RSI_HERO_REEL } from "@/components/demo/royal-spirit/rsi-feed";
import { RsiCursor } from "@/components/demo/royal-spirit/RsiCursor";
import { RsiIntro } from "@/components/demo/royal-spirit/RsiIntro";
import { RsiLenis } from "@/components/demo/royal-spirit/RsiLenis";

type WorkItem = RsiShot;

export function RsiPage() {
  return (
    <RsiLenis>
      <RsiIntro />
      <RsiCursor />
      <Experience />
    </RsiLenis>
  );
}

function Experience() {
  const reduce = useReducedMotion();
  const [menu, setMenu] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<WorkItem | null>(null);
  const book = rsiWhatsApp();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu && !active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        setActive(null);
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menu, active]);

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-px origin-left bg-[#c6a36a]"
        style={{ scaleX: reduce ? 1 : scrollYProgress }}
      />

      <header
        data-rsi-nav
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
          solid || menu ? "bg-[#070605]/88 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[4.25rem] max-w-[1600px] items-center gap-6 px-5 sm:px-8">
          <a href="#top" className="font-rsi-display text-[1.35rem] italic leading-none text-[#f4efe8]" data-rsi-hot>
            Royal Spirit
          </a>
          <nav className="ml-auto hidden items-center gap-8 md:flex" aria-label="Studio">
            {RSI_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-rsi-hot
                className="text-[0.68rem] uppercase tracking-[0.28em] text-[#f4efe8]/75 transition-colors hover:text-[#f4efe8]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={book}
              data-rsi-hot
              className="text-[0.68rem] uppercase tracking-[0.28em] text-[#c6a36a]"
            >
              {RSI_COPY.book}
            </a>
          </nav>
          <button
            type="button"
            className="ml-auto text-[0.68rem] uppercase tracking-[0.28em] text-[#f4efe8] md:hidden"
            aria-expanded={menu}
            onClick={() => setMenu((value) => !value)}
          >
            {menu ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {menu ? (
        <div className="fixed inset-0 z-30 flex flex-col justify-end bg-[#070605] px-6 pb-16 pt-24 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Studio">
            {RSI_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenu(false)}
                className="font-rsi-display text-5xl italic text-[#f4efe8]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a href={book} className="mt-10 text-[0.72rem] uppercase tracking-[0.28em] text-[#c6a36a]">
            {RSI_COPY.book}
          </a>
        </div>
      ) : null}

      <main id="top">
        <Hero book={book} />
        <BookStrip />
        <Ticker />
        <RsiWork onOpen={setActive} />
        <Studio />
        <Visit book={book} />
      </main>

      <div className="flex items-center justify-between gap-6 bg-[#070605] px-5 py-8 text-[0.68rem] uppercase tracking-[0.22em] text-[#8a8178] sm:px-8">
        <span className="font-rsi-display text-xl normal-case tracking-normal text-[#f4efe8]">
          {RSI.name}
        </span>
        <span className="max-w-[16rem] text-right normal-case tracking-normal">
          {RSI_COPY.footerNote}
        </span>
      </div>

      <BookFab book={book} hidden={Boolean(active)} />

      {active ? <Lightbox item={active} onClose={() => setActive(null)} /> : null}
    </>
  );
}

function Hero({ book }: { book: string }) {
  const prefersReduce = useReducedMotion();
  const [reduce, setReduce] = useState(false);
  const [frame, setFrame] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    setReduce(Boolean(prefersReduce));
  }, [prefersReduce]);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setFrame((value) => (value === 0 ? 1 : 0)), 6400);
    return () => window.clearInterval(id);
  }, [reduce]);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const rise = reduce ? undefined : { opacity: fade };

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#070605] lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,42vw)]"
    >
      <motion.div
        className="relative z-10 order-2 flex flex-col justify-between gap-8 overflow-hidden px-5 py-8 sm:px-8 lg:order-1 lg:min-h-[100svh] lg:px-12 lg:py-10"
        style={rise}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-[#c6a36a]/20 blur-3xl rsi-breathe" />
          <div className="absolute inset-0 flex items-center">
            <p className="font-rsi-display text-[clamp(8rem,34vw,32rem)] italic leading-none text-[#c6a36a]/[0.2] rsi-drift">
              Bali
            </p>
          </div>
          <p className="absolute bottom-10 right-6 top-10 hidden items-center text-[0.68rem] uppercase tracking-[0.48em] text-[#c6a36a]/80 [writing-mode:vertical-rl] lg:flex">
            Tattoo · Piercing · Tumbak Bayuh
          </p>
        </div>
        <div className="relative flex items-center gap-5">
          <div className="relative shrink-0">
            <span className="rsi-spin pointer-events-none absolute -inset-3 rounded-full border border-[#c6a36a]/40">
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#c6a36a]" />
            </span>
            <Image
              src={RSI_IMG.logo}
              alt=""
              width={1290}
              height={1271}
              priority
              className="relative h-36 w-36 rounded-2xl object-cover ring-1 ring-[#c6a36a]/80 sm:h-44 sm:w-44 lg:h-52 lg:w-52 rsi-breathe"
            />
          </div>
          <p className="text-[0.68rem] uppercase leading-[1.8] tracking-[0.38em] text-[#c6a36a]">
            {RSI_COPY.kicker}
            <span className="mt-1 block text-[#f4efe8]/75">Body piercing</span>
          </p>
        </div>
        <h1 className="relative max-w-[8ch] overflow-hidden font-rsi-display text-[clamp(4.4rem,8vw,7.4rem)] font-medium leading-[0.82] tracking-[-0.035em] text-[#f4efe8]">
          <span className="pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden">
            <span className="rsi-sheen absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#f4efe8]/30 to-transparent" />
          </span>
          <motion.span
            className="block"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.75, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            Royal
          </motion.span>
          <motion.span
            className="block italic"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.95, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            Spirit
          </motion.span>
          <motion.span
            className="mt-3 block font-rsi-sans text-[0.28em] font-normal not-italic uppercase tracking-[0.46em] text-[#c6a36a]"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.25, duration: 0.6 }}
          >
            Ink
          </motion.span>
        </h1>
        <motion.div
          className="mt-8 flex flex-wrap items-end justify-between gap-6"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.35, duration: 0.7 }}
        >
          <p className="max-w-xs text-sm leading-relaxed text-[#f4efe8]/80">
            {RSI_COPY.lead}
            <span className="mt-1 block uppercase tracking-[0.28em] text-[#c6a36a]">
              {RSI_COPY.aside}
            </span>
          </p>
          <a
            href={book}
            data-rsi-hot
            className="inline-flex bg-[#c6a36a] px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.22em] text-[#1a140c]"
          >
            {RSI_COPY.bookNow}
          </a>
        </motion.div>
      </motion.div>
      <div className="relative order-1 h-[68svh] overflow-hidden lg:order-2 lg:h-auto lg:min-h-[100svh]">
        <motion.div className="absolute inset-0" style={reduce ? undefined : { y }}>
          {reduce ? (
            <Image
              src={RSI_IMG.mask}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-[72%_36%]"
            />
          ) : (
            <>
              <video
                src={RSI_HERO_REEL}
                muted
                loop
                playsInline
                autoPlay
                className={`absolute inset-0 h-full w-full object-cover object-[center_38%] transition-opacity duration-[1800ms] ${
                  frame === 0 ? "opacity-100" : "opacity-0"
                }`}
              />
              <Image
                src={RSI_IMG.mask}
                alt=""
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className={`object-cover object-[72%_36%] transition-opacity duration-[1800ms] ${
                  frame === 1 ? "opacity-100" : "opacity-0"
                }`}
              />
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#070605] via-transparent to-[#070605]/25 lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-[#070605]/40" />
        </motion.div>
      </div>
    </section>
  );
}

function BookFab({ book, hidden }: { book: string; hidden: boolean }) {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("main section");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(entry.intersectionRatio < 0.4),
      { threshold: [0, 0.4, 1] },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const visible = pastHero && !hidden;

  return (
    <a
      href={book}
      data-rsi-hot
      className={`fixed bottom-5 right-5 z-40 bg-[#c6a36a] px-4 py-3 text-[0.68rem] uppercase tracking-[0.18em] text-[#1a140c] transition-opacity duration-500 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      WhatsApp
    </a>
  );
}

function BookStrip() {
  return (
    <section className="border-y border-[#c6a36a]/30 bg-[#0c0a09] px-5 py-6 text-[#f4efe8] sm:px-8">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <dl className="grid flex-1 grid-cols-3 gap-4">
          <div>
            <dt className="text-[0.62rem] uppercase tracking-[0.28em] text-[#c6a36a]">Place</dt>
            <dd className="mt-1 font-rsi-display text-2xl italic leading-none md:text-3xl">Mengwi</dd>
          </div>
          <div>
            <dt className="text-[0.62rem] uppercase tracking-[0.28em] text-[#c6a36a]">Hours</dt>
            <dd className="mt-1 font-rsi-display text-2xl italic leading-none md:text-3xl">10–23</dd>
            <dd className="mt-1 text-[0.68rem] text-[#8a8178]">Daily, as listed on Google</dd>
          </div>
          <div>
            <dt className="text-[0.62rem] uppercase tracking-[0.28em] text-[#c6a36a]">Google</dt>
            <dd className="mt-1 font-rsi-display text-2xl italic leading-none md:text-3xl">5.0</dd>
            <dd className="mt-1 text-[0.68rem] text-[#8a8178]">32 reviews</dd>
          </div>
        </dl>
        <p className="max-w-sm text-sm leading-relaxed text-[#c9c0b6]">{RSI_COPY.visitBody}</p>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="overflow-hidden border-y border-[#c6a36a]/25 bg-[#070605] py-3 text-[#c6a36a]">
      <div className="rsi-marquee flex w-max">
        {[0, 1].map((copy) => (
          <p key={copy} className="flex shrink-0 items-center">
            {[0, 1, 2].map((repeat) =>
              RSI_TICKER.map((word) => (
                <span
                  key={`${copy}-${repeat}-${word}`}
                  className="px-4 text-[0.68rem] uppercase tracking-[0.42em]"
                >
                  {word}
                  <span className="ml-8 text-[#f4efe8]/35">·</span>
                </span>
              )),
            )}
          </p>
        ))}
      </div>
    </div>
  );
}

function Studio() {
  return (
    <section id="studio" className="bg-[#070605] px-5 py-20 text-[#f4efe8] sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.42em] text-[#c6a36a]">
            {RSI_COPY.studioKicker}
          </p>
          <h2 className="mt-4 font-rsi-display text-[clamp(3.2rem,7vw,6.2rem)] font-medium italic leading-[0.88] tracking-[-0.03em]">
            {RSI_COPY.studioTitle}
          </h2>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-[#c9c0b6] md:text-base">
            {RSI_COPY.studioBody}
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-10">
          <Spec k="Hours" v="10–23" n="Daily, as listed on Google" />
          <Spec k="Google" v="5.0" n="32 reviews" />
          <Spec k="Piercing" v="Yes" n="On the studio sign" />
          <Spec k="Villa" v="Ask" n="Highlight: work in villa" />
        </dl>
      </div>
    </section>
  );
}

function Spec({ k, v, n }: { k: string; v: string; n: string }) {
  return (
    <div>
      <dt className="text-[0.66rem] uppercase tracking-[0.28em] text-[#c6a36a]">{k}</dt>
      <dd className="mt-2 font-rsi-display text-4xl italic leading-none md:text-5xl">{v}</dd>
      <dd className="mt-2 text-sm text-[#8a8178]">{n}</dd>
    </div>
  );
}

function Visit({ book }: { book: string }) {
  return (
    <section id="visit" className="bg-[#070605] px-5 pb-24 text-[#f4efe8] sm:px-8">
      <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.42em] text-[#c6a36a]">
            {RSI_COPY.visitKicker}
          </p>
          <h2 className="mt-4 max-w-[14ch] font-rsi-display text-[clamp(3rem,6vw,5.4rem)] font-medium italic leading-[0.92]">
            {RSI_COPY.visitTitle}
          </h2>
          <a
            href={book}
            data-rsi-hot
            className="mt-8 block font-rsi-display text-[clamp(1.8rem,4vw,3rem)] italic leading-none text-[#c6a36a]"
          >
            {RSI.phoneDisplay}
          </a>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#c9c0b6]">
            {RSI_COPY.visitBody} {RSI_COPY.villaBody}
          </p>
          <address className="mt-10 not-italic">
            {RSI.address.map((line) => (
              <span key={line} className="block text-lg leading-snug">
                {line}
              </span>
            ))}
          </address>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-[0.72rem] uppercase tracking-[0.24em]">
            <a href={book} data-rsi-hot className="text-[#c6a36a]">
              WhatsApp
            </a>
            <a href={RSI.maps} data-rsi-hot className="text-[#f4efe8]/80">
              {RSI_COPY.maps}
            </a>
            <a href={RSI.instagram} data-rsi-hot className="text-[#f4efe8]/80">
              {RSI.instagramHandle}
            </a>
            <a href={RSI.tiktok} data-rsi-hot className="text-[#f4efe8]/80">
              TikTok
            </a>
            <a href={RSI.catalog} data-rsi-hot className="text-[#f4efe8]/80">
              Catalog
            </a>
            <a href={RSI.facebook} data-rsi-hot className="text-[#f4efe8]/80">
              Facebook
            </a>
            <a href={RSI.youtube} data-rsi-hot className="text-[#f4efe8]/80">
              YouTube
            </a>
          </div>
        </div>
        <iframe
          title="Royal Spirit Ink on Google Maps"
          src="https://maps.google.com/maps?q=Jl.+Raya+Tumbakbayuh+No.12,+Tumbak+Bayuh,+Mengwi,+Badung,+Bali+80351&z=16&output=embed"
          className="h-[460px] w-full border-0 grayscale contrast-125"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

function Lightbox({ item, onClose }: { item: WorkItem; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[80] bg-[#070605]/95" role="dialog" aria-modal="true" aria-label={item.title}>
      <button type="button" className="absolute inset-0" aria-label="Close photo" onClick={onClose} />
      <button
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 z-10 text-[0.68rem] uppercase tracking-[0.28em] text-[#f4efe8]"
      >
        Close
      </button>
      <figure className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-4 pb-16 pt-16">
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          className="max-h-[78svh] w-auto object-contain"
        />
        <figcaption className="mt-5 flex w-full max-w-5xl items-baseline justify-between gap-4 text-[#f4efe8]">
          <span className="font-rsi-display text-3xl italic">{item.title}</span>
          <span className="text-[0.68rem] uppercase tracking-[0.22em] text-[#c6a36a]">{item.meta}</span>
        </figcaption>
      </figure>
    </div>
  );
}
