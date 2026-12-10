"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LindeCard } from "@/components/demo/linde/LindeCard";
import { formatEur } from "@/components/demo/linde/linde-content";
import { LINDE_EASE } from "@/components/demo/linde/linde-motion";
import { useLindeOrder } from "@/components/demo/linde/linde-order";

export function LindeHero() {
  const reduceMotion = useReducedMotion();
  const { bouquet } = useLindeOrder();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const calm = () => {
      video.playbackRate = 0.5;
    };
    calm();
    video.addEventListener("loadedmetadata", calm);
    video.addEventListener("play", calm);
    return () => {
      video.removeEventListener("loadedmetadata", calm);
      video.removeEventListener("play", calm);
    };
  }, [reduceMotion]);

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-[#3a241c] text-white">
      {reduceMotion ? (
        <img
          src="/demo/linde/ranunkel-shop.jpg"
          alt="Ranunkeln in Pfirsich und Weiß"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          className="linde-hero-drift absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/demo/linde/ranunkel-shop.jpg"
          aria-hidden
        >
          <source src="/demo/linde/arrange.mp4" type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(88,42,28,0.72)_0%,rgba(92,48,32,0.42)_48%,rgba(140,78,40,0.18)_100%)]" />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end gap-8 px-5 pb-8 pt-28 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:pb-16 lg:pt-28">
        <motion.div
          className="max-w-xl"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: LINDE_EASE }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/80">Vierzehn Sträuße im Laden</p>
          <h1 className="linde-display mt-3 text-[clamp(3.2rem,8vw,6.2rem)] leading-[0.9] text-white">
            Wählen Sie
            <span className="block italic text-[#ffe7d4]">den Strauß.</span>
          </h1>
          <p className="linde-display mt-4 text-[clamp(2.4rem,5vw,3.6rem)] leading-none text-[#ffd0b8]">
            {formatEur(bouquet.price)}
          </p>
          <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-white/90">
            {bouquet.name}. {bouquet.line} Mo–Fr oder Samstag abholen.
          </p>
        </motion.div>
        <motion.div
          className="w-full lg:w-auto"
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: LINDE_EASE }}
        >
          <LindeCard />
        </motion.div>
      </div>
    </section>
  );
}
