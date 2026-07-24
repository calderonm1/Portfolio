"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { skills } from "@/content/skills";
import { stagger, fadeUp } from "@/lib/motion";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="04 · Skills"
      title="Tools of the trade"
      intro="The languages, frameworks, and platforms I reach for most."
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skills.map((group) => (
          <motion.div
            key={group.category}
            variants={fadeUp}
            className="glass group rounded-2xl p-6 transition-colors hover:border-accent/30"
          >
            <h3 className="text-sm font-semibold uppercase tracking-widest text-accent">
              {group.category}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-fg-muted transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-fg"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
