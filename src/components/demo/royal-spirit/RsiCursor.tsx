"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function RsiCursor() {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || reduce) return;
    setOn(true);
    document.documentElement.classList.add("rsi-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let raf = 0;

    const move = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      const target = event.target instanceof Element ? event.target : null;
      const hot = Boolean(target?.closest("[data-rsi-hot]"));
      ring.current?.classList.toggle("is-hot", hot);
    };

    const loop = () => {
      cx += (x - cx) * 0.16;
      cy += (y - cy) * 0.16;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove("rsi-cursor");
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  if (!on) return null;

  return (
    <div
      ref={ring}
      className="rsi-ring pointer-events-none fixed left-0 top-0 z-[70]"
      aria-hidden
    />
  );
}
