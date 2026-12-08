"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RSI_IMG } from "@/components/demo/royal-spirit/rsi-config";

const EASE = [0.16, 1, 0.3, 1] as const;

export function RsiIntro() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduce) {
      setVisible(false);
      return;
    }
    const end = window.setTimeout(() => setVisible(false), 2800);
    return () => window.clearTimeout(end);
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#070605] text-[#f4efe8]"
          exit={{ y: "-100%" }}
          transition={{ duration: 1.05, ease: EASE }}
          aria-hidden
        >
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <span className="rsi-spin pointer-events-none absolute -inset-8 rounded-full border border-[#c6a36a]/45">
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#c6a36a]" />
            </span>
            <span className="pointer-events-none absolute -inset-16 rounded-full border border-[#c6a36a]/15" />
            <Image
              src={RSI_IMG.logo}
              alt=""
              width={1290}
              height={1271}
              priority
              className="relative h-auto w-[min(84vw,30rem)] rounded-[2rem] object-cover shadow-[0_0_110px_rgba(198,163,106,0.5)] ring-1 ring-[#c6a36a]/80"
            />
          </motion.div>
          <motion.p
            className="mt-12 font-rsi-display text-[clamp(3.4rem,8vw,6.4rem)] italic leading-none tracking-[0.02em]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
          >
            Royal Spirit
          </motion.p>
          <motion.span
            className="mt-6 block h-px w-16 origin-left bg-[#c6a36a]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
