import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async rewrites() {
    return [
      {
        source: "/privacy",
        has: [{ type: "query", key: "locale", value: "en.*" }],
        destination: "/en/privacy.html",
      },
      {
        source: "/support",
        has: [{ type: "query", key: "locale", value: "en.*" }],
        destination: "/en/support.html",
      },
      { source: "/privacy", destination: "/privacy.html" },
      { source: "/support", destination: "/support.html" },
      { source: "/en/privacy", destination: "/en/privacy.html" },
      { source: "/en/support", destination: "/en/support.html" },
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
