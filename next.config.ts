import type { NextConfig } from "next";

// Domaines publics du tunnel HTTPS (Cloudflare) utilisé pour héberger CineHub depuis le PC
const tunnelOrigins = ["*.trycloudflare.com"];

const nextConfig: NextConfig = {
  // Autorise l'ouverture du serveur de développement via le tunnel (téléphone, autre PC)
  allowedDevOrigins: tunnelOrigins,
  experimental: {
    // Autorise les Server Actions (formulaires) quand le site est ouvert via le tunnel
    serverActions: {
      allowedOrigins: tunnelOrigins,
    },
  },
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
