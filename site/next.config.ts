import type { NextConfig } from 'next';

// Fully static site: every page is pre-rendered to HTML at build time (fast, cheap, host-anywhere).
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
