
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },

  // Désactive les fonctionnalités incompatibles avec l'export statique
  cacheComponents: false,

  // Génération du site statique pour GitHub Pages
  output: "export",

  // Nom exact de ton dépôt GitHub
  basePath: process.env.GITHUB_ACTIONS
    ? "/CV-projet-ecologie"
    : "",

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
