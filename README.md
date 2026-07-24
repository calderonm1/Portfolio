# Mateo Calderon — Portfolio

A sleek, modern personal portfolio built with a scalable, component-driven
architecture. Content is fully data-driven, so adding a project or updating
your skills is a one-file edit — no component changes required.

## Tech Stack

| Layer         | Choice                                              |
| ------------- | --------------------------------------------------- |
| Framework     | [Next.js 15](https://nextjs.org) (App Router)       |
| Language      | [TypeScript](https://www.typescriptlang.org)        |
| UI runtime    | [React 19](https://react.dev)                       |
| Styling       | [Tailwind CSS v4](https://tailwindcss.com)          |
| Animation     | [Framer Motion](https://www.framer.com/motion/)     |
| Font          | Inter via `next/font`                               |
| Output        | Fully static export (`next build` → `out/`)         |

The site prerenders to static HTML/CSS/JS, so it can be hosted anywhere:
Vercel, Netlify, GitHub Pages, Cloudflare Pages, S3 — no server required.

## Getting Started

```bash
npm install      # install dependencies
npm run dev      # start the dev server → http://localhost:3000
npm run build    # produce a static production build in out/
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # root layout, fonts, <head> metadata
│   ├── page.tsx          # composes the sections in order
│   └── globals.css       # design tokens + global styles (Tailwind v4 @theme)
├── components/
│   ├── layout/           # Navbar, Footer
│   ├── sections/         # Hero, About, Experience, Projects, Skills, …
│   └── ui/               # reusable primitives (Section, Reveal, Parallax, Tag)
├── content/              # ← EDIT THESE to change what the site shows
│   ├── site.ts           # name, tagline, nav, socials, contact
│   ├── projects.ts       # portfolio projects
│   ├── experience.ts     # work history (companies)
│   ├── skills.ts         # skill groups
│   ├── education.ts       # schooling
│   └── interests.ts      # "Beyond Code" interests
└── lib/
    └── motion.ts         # shared animation variants
```

## Editing Content

Everything visible on the site is driven by the plain-TypeScript files in
`src/content/`. You almost never need to touch the components.

### Add a project

Open `src/content/projects.ts` and copy the placeholder object (or any
existing one) into the `projects` array:

```ts
{
  id: "my-project",              // unique
  title: "My Project",
  summary: "One-line pitch.",
  description: "A sentence or two of detail.",
  highlights: ["Notable thing 1", "Notable thing 2"],
  tech: ["TypeScript", "React"],
  href: "https://demo.example.com", // "" hides the button
  repo: "https://github.com/...",   // "" hides the button
  meta: "2026",
  featured: true,                // large, full-width highlight card
}
```

- Array order = display order.
- `featured: true` renders a wide highlight card with the `highlights` list.
- Delete the `placeholder` entry once you have real projects.

### Update your details

- **Name, tagline, nav, social links, email:** `src/content/site.ts`
- **Skills:** `src/content/skills.ts` (grouped by category)
- **Experience:** `src/content/experience.ts`
- **Education:** `src/content/education.ts`
- **Interests:** `src/content/interests.ts`

> ⚠️ Update the `GitHub` link in `src/content/site.ts` — it's currently a
> placeholder (`https://github.com/`).

## Design System

Colors, fonts, and shadows are defined as tokens in the `@theme` block of
`src/app/globals.css`. Change a value there and it propagates across the whole
site (e.g. `--color-accent` recolors buttons, headings, glows, and links).

## Accessibility & Motion

All parallax and scroll animations respect `prefers-reduced-motion` — users
who opt out get a static, fully readable experience.

## Deploying

**Vercel (recommended):** import the repo; zero config needed.

**Static host (GitHub Pages, Netlify, S3, …):** run `npm run build` and serve
the generated `out/` directory. If deploying under a sub-path (e.g.
`username.github.io/portfolio`), set `basePath` in `next.config.ts`.
