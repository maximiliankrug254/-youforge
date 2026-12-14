"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AueCard } from "@/components/demo/aue/AueCard";
import { formatEur } from "@/components/demo/aue/aue-content";
import { AUE_EASE } from "@/components/demo/aue/aue-motion";
import { useAueOrder } from "@/components/demo/aue/aue-order";

export function AueHero() {
  const reduceMotion = useReducedMotion();
  const { service } = useAueOrder();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;
    const calm = () => {
      video.playbackRate = 0.55;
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
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-[#1c2a26] text-white">
      {reduceMotion ? (
        <img
          src="/demo/aue/haltung.jpg"
          alt="Haltungsbefund im Stand, vor dem Fenster der Praxis"
          className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
        />
      ) : (
        <video
          ref={videoRef}
          className="aue-hero-drift absolute inset-0 h-full w-full object-cover object-[center_30%]"
          autoPlay
          muted
          loop
          playsInline
          poster="/demo/aue/poster-behandlung.jpg"
          aria-hidden
        >
          <source src="/demo/aue/behandlung.mp4" type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(18,32,28,0.78)_0%,rgba(18,32,28,0.48)_46%,rgba(18,32,28,0.22)_100%)]" />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end gap-8 px-5 pb-8 pt-28 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:pb-16 lg:pt-28">
        <motion.div
          className="max-w-xl"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: AUE_EASE, delay: reduceMotion ? 0 : 2.05 }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/80">
            Sechs Termine in der Praxis
          </p>
          <h1 className="aue-display mt-3 text-[clamp(3.2rem,8vw,6.2rem)] leading-[0.9] text-white">
            Wählen Sie
            <span className="block italic text-[#e7f2ea]">den Termin.</span>
          </h1>
          <motion.p
            key={service.id}
            className="aue-display mt-4 text-[clamp(2.4rem,5vw,3.6rem)] leading-none text-[#d5e6da]"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: AUE_EASE }}
          >
            {formatEur(service.price)}
          </motion.p>
          <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-white/90">
            {service.name}. {service.line} {service.minutes} Minuten, vormittags oder nachmittags.
          </p>
        </motion.div>
        <motion.div
          className="w-full lg:w-auto"
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: reduceMotion ? 0 : 2.2, ease: AUE_EASE }}
        >
          <AueCard />
        </motion.div>
      </div>
    </section>
  );
}
