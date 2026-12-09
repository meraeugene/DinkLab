import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75],
    // Cache optimized images for 31 days instead of the 4-hour default.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [48, 96, 256],
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
