"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { AA_IMG } from "@/components/demo/stelzer/aa-config";

export function AaFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce]);

  if (reduce) return null;

  return (
    <section data-aa-tone="dark" className="relative z-10 bg-[var(--aa-ink)] px-5 py-16 text-[var(--aa-cream)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <p className="text-[10px] uppercase tracking-[0.32em] opacity-60">Am Dach</p>
        <div className="relative mt-6 aspect-[16/8] overflow-hidden rounded-[1.8rem]">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={AA_IMG.workFilm}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Demoaufnahme: Dachdecker mit Sicherung auf einem Schrägdach"
          />
        </div>
      </div>
    </section>
  );
}
