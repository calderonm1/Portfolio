"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/site";
import { easeOutExpo } from "@/lib/motion";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Scroll progress across the hero drives layered parallax + fade.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yTitle = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const yBadge = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const yOrbA = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 220]);
  const yOrbB = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6"
    >
      {/* Parallax orbs behind the text */}
      <motion.div
        style={{ y: yOrbA }}
        className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-accent/25 blur-[100px]"
        aria-hidden
      />
      <motion.div
        style={{ y: yOrbB }}
        className="pointer-events-none absolute -right-24 bottom-16 h-96 w-96 rounded-full bg-accent-2/20 blur-[120px]"
        aria-hidden
      />

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div style={{ y: yBadge }}>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-fg-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-2" />
            </span>
            Available for opportunities · {site.location}
          </motion.span>
        </motion.div>

        <motion.h1 style={{ y: yTitle }} className="text-balance">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.05 }}
            className="block text-sm font-medium uppercase tracking-[0.3em] text-fg-subtle"
          >
            {site.role}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.12 }}
            className="text-gradient mt-4 block text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl"
          >
            {site.name}
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.24 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-fg-muted sm:text-xl"
        >
          {site.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.34 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="group relative overflow-hidden rounded-xl bg-fg px-6 py-3 text-sm font-semibold text-base transition-transform hover:scale-105"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent/50 hover:bg-white/5"
          >
            Get in touch
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-fg-muted"
          />
        </div>
      </motion.div>
    </section>
  );
}
