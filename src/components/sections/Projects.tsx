"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { projects, type Project } from "@/content/projects";

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
    >
      {children}
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M7 17 17 7M7 7h10v10" />
      </svg>
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const featured = project.featured;
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={`group glass relative overflow-hidden rounded-2xl p-6 sm:p-8 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      {/* Hover glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(400px circle at var(--x,50%) var(--y,0%), rgba(124,92,255,0.12), transparent 40%)",
        }}
        aria-hidden
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-fg sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-1 text-fg-muted">{project.summary}</p>
          </div>
          {project.meta && (
            <span className="flex-none rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-fg-subtle">
              {project.meta}
            </span>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-fg-muted">
          {project.description}
        </p>

        {featured && project.highlights.length > 0 && (
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2 text-sm text-fg-muted">
                <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-accent-2" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        {(project.href || project.repo) && (
          <div className="mt-6 flex flex-wrap gap-5 border-t border-white/10 pt-5">
            {project.href && <ExternalLink href={project.href}>Live</ExternalLink>}
            {project.repo && (
              <ExternalLink href={project.repo}>Source</ExternalLink>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="03 · Projects"
      title="Things I've built"
      intro="Personal projects where I get to own the whole thing, end to end. More coming soon."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08} className={p.featured ? "md:col-span-2" : ""}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
