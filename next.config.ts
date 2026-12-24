import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  generateBuildId: async () => process.env.GIT_HASH || null,
  allowedDevOrigins: [
    "172.16.1.*",
  ],
};

export default nextConfig;