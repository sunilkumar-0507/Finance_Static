import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes a plain HTML/CSS/JS site to `out/`,
 * ready to upload to Hostinger (or any static host).
 */
const nextConfig: NextConfig = {
  output: "export",
  // Pages are written as about/index.html, so Apache serves /about/ directly.
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
};

export default nextConfig;
