import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/mon-approche", destination: "/methode", permanent: true }];
  },
  images: {
    // AVIF puis WebP : 30 a 50 % plus legers que les JPG d'origine.
    formats: ["image/avif", "image/webp"],
    qualities: [80, 85],
    // Les images de public/ ne changent pas sans changer de contenu : cache long.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
};

export default nextConfig;
