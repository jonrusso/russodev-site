import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Phase 1 ships with no ESLint config; keep `next build` focused on type safety.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
