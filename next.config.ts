import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    domains: ["res.cloudinary.com"],
    // quality: 100,
    formats: ['image/webp', 'image/avif'],
  },
};

export default nextConfig;
