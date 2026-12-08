"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { RSI_COPY } from "@/components/demo/royal-spirit/rsi-content";
import { RSI_FEED, RSI_FEED_LEAD } from "@/components/demo/royal-spirit/rsi-feed";

export type RsiShot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  meta: string;
};

const FRAME: Record<string, string> = {
  koi: "lg:col-span-7",
  mask: "lg:col-span-5 lg:mt-16",
  cover: "lg:col-span-5",
  cartoon: "lg:col-span-7 lg:mt-12",
  script: "lg:col-span-6 lg:col-start-4",
  yug: "lg:col-span-5 lg:mt-10",
  work: "lg:col-span-7",
  studio: "lg:col-span-7 lg:mt-14",
  dance: "lg:col-span-5",
};

function Clip({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) node.play().catch(() => undefined);
        else node.pause();
      },
      { threshold: 0.45 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      className="aspect-[3/4] w-full object-cover object-[center_32%]"
    />
  );
}

function FeedGrid({
  items,
  onOpen,
}: {
  items: readonly (typeof RSI_FEED)[number][];
  onOpen: (shot: RsiShot) => void;
}) {
  return (
    <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-x-8 gap-y-12 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
      {items.map((item) => (
        <figure key={item.id} className={FRAME[item.id] ?? "lg:col-span-6"}>
          <div className="overflow-hidden rounded-[1.75rem] bg-[#100e0c] ring-1 ring-[#f4efe8]/10">
            {item.kind === "video" ? (
              <Clip src={item.src} />
            ) : (
              <button
                type="button"
                data-rsi-hot
                className="block w-full text-left"
                onClick={() =>
                  onOpen({
                    src: item.src,
                    alt: item.caption,
                    width: item.width,
                    height: item.height,
                    title: item.title,
                    meta: item.meta,
                  })
                }
              >
                <Image
                  src={item.src}
                  alt={item.caption}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-auto w-full"
                />
              </button>
            )}
          </div>
          <figcaption className="mt-4 flex items-baseline justify-between gap-4 px-1">
            <span>
              <span className="block font-rsi-display text-xl italic leading-none">{item.title}</span>
              <span className="mt-1.5 block text-[0.62rem] uppercase tracking-[0.22em] text-[#c6a36a]/80">
                {item.meta}
              </span>
            </span>
            <a href={item.href} data-rsi-hot className="text-[0.62rem] uppercase tracking-[0.2em] text-[#f4efe8]/45">
              Post
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function RsiWork({ onOpen }: { onOpen: (shot: RsiShot) => void }) {
  const pieces = RSI_FEED.filter((item) => item.lane === "piece");
  const days = RSI_FEED.filter((item) => item.lane === "day");

  return (
    <section id="work" className="bg-[#070605] pb-16 text-[#f4efe8]">
      <div className="mx-auto flex max-w-[1600px] items-end justify-between gap-6 px-5 pb-6 pt-10 sm:px-8">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.42em] text-[#c6a36a]">
            {RSI_COPY.workKicker}
          </p>
          <h2 className="mt-3 font-rsi-display text-[clamp(2.8rem,6vw,4.8rem)] font-medium italic leading-[0.88]">
            {RSI_COPY.workTitle}
          </h2>
        </div>
        <p className="hidden max-w-xs text-right text-sm leading-relaxed text-[#c9c0b6] md:block">
          {RSI_FEED_LEAD}
        </p>
      </div>
      <FeedGrid items={pieces} onOpen={onOpen} />
      <div className="mx-auto max-w-[1600px] px-5 pb-5 pt-12 sm:px-8">
        <p className="text-[0.68rem] uppercase tracking-[0.42em] text-[#c6a36a]">Also on the feed</p>
      </div>
      <FeedGrid items={days} onOpen={onOpen} />
    </section>
  );
}
