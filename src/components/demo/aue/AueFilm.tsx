"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function AueFilm() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;
    const calm = () => {
      video.playbackRate = 0.8;
    };
    calm();
    video.addEventListener("loadedmetadata", calm);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("loadedmetadata", calm);
    };
  }, [reduceMotion]);

  return (
    <section className="relative isolate min-h-[78svh] overflow-hidden bg-[#1c2a26] text-white">
      {reduceMotion ? (
        <img
          src="/demo/aue/poster-gespraech.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
        />
      ) : (
        <video
          ref={videoRef}
          className="aue-drift absolute inset-0 h-full w-full object-cover object-[center_40%]"
          muted
          loop
          playsInline
          preload="metadata"
          poster="/demo/aue/poster-gespraech.jpg"
          aria-hidden
        >
          <source src="/demo/aue/gespraech.mp4" type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,32,28,0.12)_0%,rgba(18,32,28,0.62)_100%)]" />
      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-6xl flex-col justify-end px-5 py-16 lg:px-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/75">In der Praxis</p>
        <h2 className="aue-display mt-3 max-w-xl text-[clamp(2.8rem,6vw,5rem)] leading-[0.95]">
          Ruhig, hell, mit Zeit für den Befund.
        </h2>
      </div>
    </section>
  );
}
