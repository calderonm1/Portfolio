/**
 * Projects showcased in the Projects section.
 *
 * To add a project: copy an existing object, fill in the fields, and drop it
 * into the `projects` array. Order in the array = order on the page.
 *
 * `featured: true` renders the project as a large, full-width highlight card.
 * Leave `href`/`repo` empty ("") to hide the corresponding button.
 */

export type Project = {
  /** Stable unique id, used as the React key and anchor. */
  id: string;
  title: string;
  /** Short one-liner shown under the title. */
  summary: string;
  /** Longer description — 1–3 sentences of detail. */
  description: string;
  /** Bullet points of notable technical highlights. */
  highlights: string[];
  /** Tech/tools used — rendered as tags. */
  tech: string[];
  /** Live/demo link. Leave "" to hide. */
  href?: string;
  /** Source repository link. Leave "" to hide. */
  repo?: string;
  /** Label shown in the corner (e.g. year or status). */
  meta?: string;
  /** Render as a large highlight card. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "kinetic",
    title: "Kinetic — AI Coach",
    summary:
      "iOS app that turns weightlifting video into real-time technique coaching.",
    description:
      "A native iOS app that extracts 3D body pose and rep data from weightlifting video on-device, then sends it to a large multimodal model for personalized technique coaching. Shipped end-to-end and deployed to the App Store.",
    highlights: [
      "Bounded-window gap-filling algorithm recovers joints lost to self-occlusion, searching ±5 frames for the nearest high-confidence detection and interpolating in 3D.",
      "Single-pass O(1) EMA filter damps pose jitter without adding lookahead latency.",
      "Parallelized on-device pose inference with the network-bound coaching call via Swift structured concurrency (async let), overlapping compute- and I/O-bound work.",
      "Full production stack: Firebase Auth, a Firestore-backed quota system, and StoreKit 2 subscriptions.",
    ],
    tech: ["Swift", "Apple Vision", "Core ML", "Firebase", "StoreKit 2", "Gemini"],
    href: "",
    repo: "",
    meta: "2026 · Shipped",
    featured: true,
  },
  {
    // ---------------------------------------------------------------------
    // PLACEHOLDER — duplicate this block for each new project you add, then
    // replace the copy. Delete this one once you have real projects to show.
    // ---------------------------------------------------------------------
    id: "placeholder",
    title: "Your Next Project",
    summary: "A short, one-line pitch for what this project does.",
    description:
      "This is a placeholder card. Describe the problem you solved, the approach you took, and the impact. Copy this object in src/content/projects.ts to add more.",
    highlights: [
      "Call out an interesting technical decision or trade-off.",
      "Highlight a measurable result (performance, scale, adoption).",
      "Mention the architecture or pattern that made it scalable.",
    ],
    tech: ["TypeScript", "React", "Node.js", "PostgreSQL"],
    href: "",
    repo: "",
    meta: "Coming soon",
    featured: false,
  },
];
