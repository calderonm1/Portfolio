import type { ReactNode } from "react";

/** Small pill used for tech tags and honors. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-fg-muted transition-colors hover:border-accent/40 hover:text-fg">
      {children}
    </span>
  );
}
