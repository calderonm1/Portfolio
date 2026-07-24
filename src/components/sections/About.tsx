"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Parallax } from "@/components/ui/Parallax";
import { education } from "@/content/education";
import { Tag } from "@/components/ui/Tag";
import { stagger, fadeUp } from "@/lib/motion";

const facts = [
  { value: "20k+", label: "Daily API transactions handled" },
  { value: ".NET / React", label: "Primary full-stack toolkit" },
  { value: "iOS + ML", label: "On-device pose & coaching" },
  { value: "Cum Laude", label: "B.S. Computer Science" },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="01 · About"
      title="Engineer of systems that scale"
      intro="I build performant, maintainable software — from runtime-configurable platforms and high-throughput APIs to on-device machine learning. I care about clean architecture, measurable impact, and shipping things people actually use."
    >
      <div className="grid gap-8 md:grid-cols-5">
        <div className="md:col-span-3">
          <Reveal className="glass rounded-2xl p-6 sm:p-8">
            <p className="text-fg-muted leading-relaxed">
              I&apos;m a software engineer based in {`New Jersey`}, currently
              working on proprietary, high-performance platforms that replace
              legacy vendor systems at enterprise scale. My work spans the whole
              stack — designing database schemas and asynchronous, queue-based
              backends, building responsive front-ends, and hardening delivery
              pipelines.
            </p>
            <p className="mt-4 text-fg-muted leading-relaxed">
              Outside of the day job, I like taking ideas end-to-end. My latest
              project, <span className="text-fg">Kinetic</span>, extracts 3D
              body pose from video entirely on-device and turns it into
              real-time coaching — a fun excuse to go deep on signal processing,
              concurrency, and shipping a real product to the App Store.
            </p>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              className="mt-8 grid grid-cols-2 gap-4"
            >
              {facts.map((f) => (
                <motion.div
                  key={f.label}
                  variants={fadeUp}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
                >
                  <div className="text-gradient text-2xl font-bold">
                    {f.value}
                  </div>
                  <div className="mt-1 text-sm text-fg-subtle">{f.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </Reveal>
        </div>

        {/* Education card with a gentle parallax lift */}
        <div className="md:col-span-2">
          <Parallax offset={40}>
            <Reveal delay={0.1} className="glass h-full rounded-2xl p-6 sm:p-8">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-accent">
                Education
              </h3>
              {education.map((e) => (
                <div key={e.id} className="mt-5">
                  <h4 className="text-lg font-semibold text-fg">{e.school}</h4>
                  <p className="mt-1 text-fg-muted">{e.degree}</p>
                  <p className="mt-1 text-sm text-fg-subtle">
                    {e.location} · {e.period}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {e.honors.map((h) => (
                      <Tag key={h}>{h}</Tag>
                    ))}
                  </div>
                </div>
              ))}
            </Reveal>
          </Parallax>
        </div>
      </div>
    </Section>
  );
}
