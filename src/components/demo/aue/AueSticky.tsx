"use client";

import { useEffect, useState } from "react";
import { formatEur } from "@/components/demo/aue/aue-content";
import { useAueOrder } from "@/components/demo/aue/aue-order";

export function AueSticky() {
  const { service } = useAueOrder();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("karte");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/40 bg-[rgba(243,239,230,0.94)] px-3 py-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
      <a
        href="#karte"
        className="mx-auto flex max-w-lg items-center justify-between rounded-full bg-[var(--aue-sage)] px-4 py-3 text-sm font-medium text-white"
      >
        <span>{service.name}</span>
        <span>{formatEur(service.price)}</span>
      </a>
    </div>
  );
}
