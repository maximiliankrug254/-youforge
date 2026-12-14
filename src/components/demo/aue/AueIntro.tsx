"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AUE_EASE } from "@/components/demo/aue/aue-motion";

const INTRO_MS = 2200;

export function AueIntro() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduceMotion) {
      setVisible(false);
      return;
    }
    const end = window.setTimeout(() => setVisible(false), INTRO_MS);
    return () => window.clearTimeout(end);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#14211d] text-[#f3efe6]"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: AUE_EASE }}
          aria-hidden
        >
          <motion.p
            className="text-[11px] font-medium uppercase tracking-[0.34em] text-[#d5e6da]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: AUE_EASE }}
          >
            Praxis
          </motion.p>
          <motion.p
            className="aue-display mt-2 italic text-[clamp(5rem,16vw,9.5rem)] leading-[0.85]"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: AUE_EASE }}
          >
            Aue
          </motion.p>
          <motion.span
            className="mt-8 block h-px bg-[#3f6b56]"
            initial={{ width: 0 }}
            animate={{ width: 112 }}
            transition={{ duration: 0.7, delay: 0.4, ease: AUE_EASE }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
