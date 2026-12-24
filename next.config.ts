import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  generateBuildId: async () => process.env.GIT_HASH || null,
  deploymentId: process.env.GIT_HASH || process.env.NEXT_DEPLOYMENT_ID || "local-development",
  allowedDevOrigins: [
    "172.16.1.*",
  ],
};

export default nextConfig;