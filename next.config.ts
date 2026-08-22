import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NOTE: output: "standalone" intentionally omitted — it breaks Vercel's
  // post-build step (ENOENT on .next/next-server.js.nft.json). Standalone is
  // only needed for the Docker deployment path.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
