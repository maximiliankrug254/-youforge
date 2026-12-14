"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AUE_EASE } from "@/components/demo/aue/aue-motion";

const BEATS = ["Ankommen", "Befund", "Behandlung"] as const;

export function AueBeat() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden bg-[#14211d] px-5 py-16 text-[#f3efe6] lg:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        {BEATS.map((word, index) => (
          <motion.p
            key={word}
            className="aue-display text-[clamp(2.8rem,7vw,5.4rem)] italic leading-[0.9]"
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: index * 0.12, ease: AUE_EASE }}
          >
            {word}
            {index < BEATS.length - 1 ? <span className="text-[#3f6b56]">.</span> : <span className="text-[#d5e6da]">.</span>}
          </motion.p>
        ))}
      </div>
    </section>
  );
}
