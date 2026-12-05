import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Sanity and Unsplash resize on their own CDNs; see lib/image-loader.ts.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // The Vercel address keeps working for previews and the client, but it
        // must never be indexed beside the real domain.
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.+\\.(vercel\\.app|workers\\.dev|pages\\.dev))" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
