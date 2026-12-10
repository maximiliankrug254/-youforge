"use client";

import { useEffect, useState } from "react";
import { formatEur } from "@/components/demo/linde/linde-content";
import { useLindeOrder } from "@/components/demo/linde/linde-order";

export function LindeSticky() {
  const { bouquet } = useLindeOrder();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("strauss");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/40 bg-[rgba(243,228,212,0.94)] px-3 py-2.5 backdrop-blur-md lg:hidden pb-[max(0.65rem,env(safe-area-inset-bottom))]">
      <a
        href="#strauss"
        className="mx-auto flex max-w-lg items-center justify-between rounded-full bg-[var(--linde-blush)] px-4 py-3 text-sm font-medium text-white"
      >
        <span>{bouquet.name}</span>
        <span>{formatEur(bouquet.price)}</span>
      </a>
    </div>
  );
}
