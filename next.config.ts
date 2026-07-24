import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  basePath: basePath || undefined,
  reactStrictMode: true,
  // Portfolio ships as a fully static site so it can be hosted anywhere
  // (Vercel, Netlify, GitHub Pages, S3, etc.). Remove `output: "export"`
  // if you later add server-side features (API routes, ISR, etc.).
  output: "export",
  images: {
    // Static export cannot use the Next.js image optimizer at runtime.
    unoptimized: true,
  },
};

export default nextConfig;
