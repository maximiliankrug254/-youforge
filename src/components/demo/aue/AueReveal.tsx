"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AUE_EASE } from "@/components/demo/aue/aue-motion";

export function AueReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: AUE_EASE }}
    >
      {children}
    </motion.div>
  );
}
