"use client";

import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { experience } from "@/content/experience";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="02 · Experience"
      title="Where I've worked"
      intro="A high-level look at the teams I've built with. Project specifics are kept intentionally general."
    >
      <div className="relative">
        {/* Vertical timeline line */}
        <div
          className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent md:left-1/2"
          aria-hidden
        />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.05}>
              <div
                className={`relative pl-12 md:w-1/2 md:pl-0 ${
                  i % 2 === 0 ? "md:pr-12" : "md:ml-auto md:pl-12"
                }`}
              >
                {/* Node */}
                <span
                  className={`absolute left-[9px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-base bg-accent shadow-[0_0_0_4px_rgba(124,92,255,0.15)] md:left-auto ${
                    i % 2 === 0
                      ? "md:-right-[7px]"
                      : "md:-left-[7px]"
                  }`}
                  aria-hidden
                />
                <div className="glass rounded-2xl p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold text-fg">
                      {job.role}
                    </h3>
                    <span className="text-sm text-fg-subtle">{job.period}</span>
                  </div>
                  <a
                    href={job.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 inline-block text-accent transition-colors hover:text-accent-2"
                  >
                    {job.company}
                  </a>
                  <span className="text-fg-subtle"> · {job.location}</span>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                    {job.blurb}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {job.points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-2 text-sm text-fg-muted md:justify-start"
                      >
                        <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-accent" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
