"use client";

import { useEffect, useState } from "react";

export function AueProgress() {
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScale(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5 bg-transparent" aria-hidden>
      <div className="h-full origin-left bg-[var(--aue-sage)]" style={{ transform: `scaleX(${scale})` }} />
    </div>
  );
}
