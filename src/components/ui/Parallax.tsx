"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /**
   * Vertical travel in pixels across the scroll range. Positive moves the
   * element down as you scroll (slower than the page); negative moves it up
   * (faster than the page). Small values feel subtle; large values dramatic.
   */
  offset?: number;
};

/**
 * Translates its children on the Y axis as it scrolls through the viewport,
 * creating a depth/parallax effect. Disabled for reduced-motion users.
 */
export function Parallax({ children, className, offset = 80 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: reduce ? 0 : y }}>{children}</motion.div>
    </div>
  );
}
