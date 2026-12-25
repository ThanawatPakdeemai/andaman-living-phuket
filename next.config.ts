import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // the design files were named contactUs.html / contact; one canonical URL for SEO
  redirects: async () => [
    { source: "/contactUs", destination: "/contact-us", permanent: true },
    { source: "/contact", destination: "/contact-us", permanent: true },
    // Thai pages live in app/[lang] but keep their unprefixed URLs
    { source: "/th/:path*", destination: "/:path*", permanent: true },
  ],
  rewrites: async () => [
    { source: "/", destination: "/th" },
    { source: "/:path((?!(?:en|th)(?:/|$)|_next/).*)", destination: "/th/:path" },
  ],
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
