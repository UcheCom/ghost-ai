import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Disable React strict mode in dev to avoid double-rendering which can cause performance measurement issues
  reactStrictMode: false,
};

export default nextConfig;
