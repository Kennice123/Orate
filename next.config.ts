import type { NextConfig } from "next";

// Built loosely so it compiles cleanly on any Next 16.x version
const experimental = {
  proxyClientMaxBodySize: "500mb",
  serverActions: {
    bodySizeLimit: "500mb",
  },
} as Record<string, unknown>;

const nextConfig = {
  // This is the one that actually fixes your upload:
  // raises the proxy body limit so big audio/video files aren't truncated.
  proxyClientMaxBodySize: "500mb",
  experimental,
} as NextConfig;

export default nextConfig;