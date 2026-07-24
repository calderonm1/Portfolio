"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative mx-auto w-full max-w-4xl scroll-mt-24 px-6 py-24 text-center sm:px-8 md:py-36"
    >
      {/* Glow behind the CTA */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-[36rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[120px]"
        aria-hidden
      />
      <Reveal>
        <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-accent">
          06 · Contact
        </span>
        <h2 className="text-4xl font-bold tracking-tight text-fg sm:text-5xl md:text-6xl">
          Let&apos;s build something.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-fg-muted">
          I&apos;m always up for interesting problems and good conversations.
          Whether it&apos;s a role, a project, or just to say hi — my inbox is
          open.
        </p>

        <motion.a
          href={`mailto:${site.email}`}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          className="mt-10 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-8 py-4 text-base font-semibold text-white shadow-[var(--shadow-glow)]"
        >
          {site.email}
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </motion.a>

        <div className="mt-10 flex items-center justify-center gap-6">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="text-fg-muted transition-colors hover:text-fg"
            >
              {s.label}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
