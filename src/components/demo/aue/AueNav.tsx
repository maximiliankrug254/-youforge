"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AUE, AUE_NAV } from "@/components/demo/aue/aue-content";

export function AueNav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-aue-nav
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-4 py-4 pl-5 pr-44 transition-colors duration-300 sm:pr-56 ${
        solid ? "bg-[#f3efe6]/95 text-[var(--aue-ink)] backdrop-blur-md" : "text-white"
      }`}
    >
      <Link href="/demo/aue" className="pointer-events-auto">
        <span className="aue-display block text-[1.7rem] leading-none">{AUE.brand}</span>
        <span
          className={`mt-1 block text-[10px] uppercase tracking-[0.22em] ${solid ? "text-[var(--aue-ink-soft)]" : "text-white/75"}`}
        >
          Heilpraktik
        </span>
      </Link>
      <nav className="pointer-events-auto hidden items-center gap-6 md:flex">
        {AUE_NAV.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={
              solid
                ? "text-[13px] hover:text-[var(--aue-sage-deep)]"
                : "text-[13px] text-white/85 hover:text-white"
            }
          >
            {item.label}
          </a>
        ))}
      </nav>
      <a
        href="#karte"
        className={`pointer-events-auto hidden rounded-full px-4 py-2 text-[13px] font-medium md:inline-flex ${
          solid ? "bg-[var(--aue-sage)] text-white" : "bg-white text-[var(--aue-ink)]"
        }`}
      >
        Anfragen
      </a>
    </header>
  );
}
