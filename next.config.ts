import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // the design files were named contactUs.html / contact; one canonical URL for SEO
  redirects: async () => [
    { source: "/contactUs", destination: "/contact-us", permanent: true },
    { source: "/contact", destination: "/contact-us", permanent: true },
  ],
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
