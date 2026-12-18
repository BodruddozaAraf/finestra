import type { NextConfig } from "next";

/**
 * Placeholders (lib/placeholder.ts) show on every Cloudflare build except
 * main, so the client-preview site carries them for the client to judge and
 * finestrabd.com never does. WORKERS_CI_BRANCH is set by Workers Builds; a
 * build anywhere else, without it, leaves them out. Inlined at build time, so
 * server and browser code agree.
 */
const branch = process.env.WORKERS_CI_BRANCH;
const previewBuild = Boolean(branch) && branch !== "main";

const nextConfig: NextConfig = {
  env: {
    FINESTRA_PLACEHOLDERS: previewBuild ? "1" : "",
  },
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
