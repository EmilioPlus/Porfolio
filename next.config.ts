import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow images from external domains if needed
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // Suppress specific warnings
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
