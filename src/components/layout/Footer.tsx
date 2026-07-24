import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative mx-auto w-full max-w-6xl px-6 py-12 sm:px-8">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
        <p className="text-sm text-fg-subtle">
          © {new Date().getFullYear()} {site.name}. Built with Next.js &amp;
          Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="text-sm text-fg-muted transition-colors hover:text-fg"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
