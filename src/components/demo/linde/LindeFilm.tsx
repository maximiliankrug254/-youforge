"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function LindeFilm() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <section className="relative isolate min-h-[70svh] overflow-hidden bg-[#1c2420] text-white">
      {reduceMotion ? (
        <img
          src="/demo/linde/ranunkel-licht.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          className="linde-drift absolute inset-0 h-full w-full object-cover"
          muted
          loop
          playsInline
          preload="auto"
          poster="/demo/linde/ranunkel-licht.jpg"
          aria-hidden
        >
          <source src="/demo/linde/hibiscus.mp4" type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,24,20,0.2)_0%,rgba(20,24,20,0.45)_100%)]" />
      <div className="relative z-10 mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-end px-5 py-16 lg:px-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/75">Warmes Licht</p>
        <h2 className="linde-display mt-3 max-w-xl text-[clamp(2.8rem,6vw,5rem)] leading-[0.95]">
          Frisch, hell, bereit zur Abholung.
        </h2>
      </div>
    </section>
  );
}
