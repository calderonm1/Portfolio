"use client";

import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Parallax } from "@/components/ui/Parallax";
import { interests } from "@/content/interests";

export function Interests() {
  return (
    <Section
      id="interests"
      eyebrow="05 · Beyond Code"
      title="Off the clock"
      intro="A little of what keeps me busy when I'm not shipping software."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {interests.map((interest, i) => (
          <Reveal key={interest.id} delay={i * 0.08}>
            <div className="glass relative overflow-hidden rounded-2xl p-8">
              <Parallax offset={24} className="pointer-events-none absolute -right-6 -top-6">
                <span className="select-none text-[9rem] leading-none opacity-10">
                  {interest.emoji}
                </span>
              </Parallax>
              <div className="relative">
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-3xl">{interest.emoji}</span>
                  <h3 className="text-2xl font-semibold text-fg">
                    {interest.title}
                  </h3>
                </div>
                <p className="max-w-md text-fg-muted leading-relaxed">
                  {interest.blurb}
                </p>
                {interest.stats && (
                  <div className="mt-6 flex flex-wrap gap-6">
                    {interest.stats.map((s) => (
                      <div key={s.label}>
                        <div className="text-gradient text-xl font-bold">
                          {s.value}
                        </div>
                        <div className="text-xs uppercase tracking-wider text-fg-subtle">
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
