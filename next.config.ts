import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    domains: ["res.cloudinary.com", "via.placeholder.com", "ui-avatars.com", "images.unsplash.com", "images.asos-media.com"],
    // quality: 100,
    formats: ['image/webp', 'image/avif'],
  },
};

export default nextConfig;
