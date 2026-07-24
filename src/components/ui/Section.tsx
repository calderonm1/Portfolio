import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  /** Small kicker label above the title (e.g. "01 · About"). */
  eyebrow?: string;
  title: string;
  /** Optional short intro line under the title. */
  intro?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Standard section shell: consistent padding, max width, and an animated
 * heading. Wrap section content in this so spacing stays uniform site-wide.
 */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 sm:px-8 md:py-32 ${className ?? ""}`}
    >
      <Reveal className="mb-12 md:mb-16">
        {eyebrow && (
          <span className="mb-3 inline-flex items-center gap-2 text-sm font-medium tracking-widest text-accent uppercase">
            <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-2xl text-base text-fg-muted sm:text-lg">
            {intro}
          </p>
        )}
      </Reveal>
      {children}
    </section>
  );
}
