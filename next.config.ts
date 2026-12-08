import type { NextConfig } from "next";

// Static site: `npm run build` writes the finished site to the `out` folder,
// which GitHub Pages publishes (see .github/workflows/deploy.yml).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
