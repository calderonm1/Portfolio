/**
 * Professional experience — companies only.
 * Work-project details are intentionally kept high-level here.
 */

export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  /** Short blurb about the company / your scope. */
  blurb: string;
  /** A few high-level themes of your work (no confidential specifics). */
  points: string[];
  href?: string;
};

export const experience: Experience[] = [
  {
    id: "wrberkley-ase",
    company: "W. R. Berkley",
    role: "Associate Software Engineer",
    location: "Moorestown, NJ",
    period: "Jun 2025 — Present",
    blurb:
      "A Fortune 500 commercial lines insurance holding company. I work on high-throughput, proprietary platforms that replace legacy vendor systems.",
    points: [
      "Design and own runtime-configurable, metadata-driven platform systems (.NET, Blazor).",
      "Build high-throughput, load-balanced APIs with asynchronous, queue-based architectures.",
      "Modernize CI/CD with standardized pipeline templates and fast, reliable E2E test suites.",
      "Mentor interns and integrate them into agile, production-ready workflows.",
    ],
    href: "https://www.berkley.com/",
  },
];
