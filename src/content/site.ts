/**
 * Global site metadata and personal details.
 * Edit this file to update your name, tagline, contact info, and social links.
 */

export const site = {
  name: "Mateo Calderon",
  role: "Software Engineer",
  // Short punchy line shown under the hero name.
  tagline: "I design and build performant, scalable systems — from runtime-configurable platforms to on-device ML.",
  location: "Marlton, NJ",
  email: "mateoecalderon@gmail.com",
  // Used for <meta> description and social previews.
  description:
    "Portfolio of Mateo Calderon, a software engineer building performant, scalable systems across full-stack web and on-device ML.",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mateoecalderon/",
      handle: "mateoecalderon",
    },
    {
      label: "GitHub",
      // TODO: replace with your GitHub profile URL.
      href: "https://github.com/",
      handle: "your-handle",
    },
    {
      label: "Email",
      href: "mailto:mateoecalderon@gmail.com",
      handle: "mateoecalderon@gmail.com",
    },
  ],
  // Ordered nav links — anchors map to section ids in the page.
  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Beyond Code", href: "#interests" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export type Site = typeof site;
