// next.config.ts

import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

const nextConfig: NextConfig = {
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      {
        source: "/insights/:slug",
        destination: "/blog/posts/:slug",
        permanent: true,
      },
      {
        source: "/blog/posts/headstand-mental-stability",
        destination: "/blog/posts/headstand-benefits-body-mind-safety",
        permanent: true,
      },
      {
        source: "/blog/category/:category(discipline|fitness|yoga|mindset)",
        destination: "/:category",
        permanent: true,
      },
    ];
  },

  /* ==========================================================================
     BUILD SAFETY
     ========================================================================== */

  eslint: {
    ignoreDuringBuilds: true,
  },

  /* ==========================================================================
     SECURITY
     ========================================================================== */

  poweredByHeader: false,

  /* ==========================================================================
     IMAGE CONFIGURATION
     ========================================================================== */

  images: {
    unoptimized: false,
    qualities: [75, 90],

    deviceSizes: [
      640, 750, 828, 960, 1080,
      1200, 1280, 1920, 2048, 3840,
    ],

    imageSizes: [
      16, 32, 48, 64, 96,
      128, 256, 320, 384,
    ],
  },

  /* ==========================================================================
     TYPESCRIPT SAFETY
     ========================================================================== */

  typescript: {
    ignoreBuildErrors: false,
  },

  /* ==========================================================================
     MDX SUPPORT
     ========================================================================== */

  pageExtensions: [
    "ts",
    "tsx",
    "js",
    "jsx",
    "md",
    "mdx",
  ],
};

export default withMDX(nextConfig);
