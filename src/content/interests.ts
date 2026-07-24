/**
 * "Beyond Code" — personal interests.
 * The rugby entry is placeholder/filler content; swap in real details anytime.
 */

export type Interest = {
  id: string;
  title: string;
  emoji: string;
  blurb: string;
  /** Small stat chips (label + value). */
  stats?: { label: string; value: string }[];
};

export const interests: Interest[] = [
  {
    id: "rugby",
    title: "Rugby",
    emoji: "🏉",
    blurb:
      "I've played rugby competitively for years — it's where I learned that resilience, communication, and trusting your teammates matter as much as raw talent. The same instincts carry straight into how I work on an engineering team. (Placeholder details — to be updated.)",
    stats: [
      { label: "Position", value: "Flanker" },
      { label: "Seasons", value: "6+" },
      { label: "Mindset", value: "Team-first" },
    ],
  },
];
