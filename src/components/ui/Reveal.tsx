"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in seconds before this element animates in. */
  delay?: number;
  /** How much of the element must be visible before it reveals (0–1). */
  amount?: number;
};

/**
 * Wraps content in a scroll-triggered fade-up reveal.
 * Animates once when it enters the viewport.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  amount = 0.3,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
