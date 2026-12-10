"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LINDE, LINDE_NAV } from "@/components/demo/linde/linde-content";

export function LindeNav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-linde-nav
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-300 sm:pr-56 ${
        solid ? "bg-[#f3e4d4]/95 text-[var(--linde-ink)] backdrop-blur-md" : "text-white"
      }`}
    >
      <Link href="/demo/linde" className="pointer-events-auto">
        <span className="linde-display block text-[1.7rem] leading-none">{LINDE.brand}</span>
        <span className={`mt-1 block text-[10px] uppercase tracking-[0.22em] ${solid ? "text-[var(--linde-ink-soft)]" : "text-white/75"}`}>
          Blumen
        </span>
      </Link>
      <nav className="pointer-events-auto hidden items-center gap-6 md:flex">
        {LINDE_NAV.map((item) => (
          <a key={item.href} href={item.href} className={solid ? "text-[13px] hover:text-[var(--linde-blush-deep)]" : "text-[13px] text-white/85 hover:text-white"}>
            {item.label}
          </a>
        ))}
      </nav>
      <a
        href="#strauss"
        className={`pointer-events-auto hidden rounded-full px-4 py-2 text-[13px] font-medium md:inline-flex ${
          solid ? "bg-[var(--linde-blush)] text-white" : "bg-white text-[var(--linde-ink)]"
        }`}
      >
        Vorbestellen
      </a>
    </header>
  );
}
