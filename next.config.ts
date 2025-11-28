import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  /* config options here */
  reactStrictMode: true,
  images: {
    domains: ["res.cloudinary.com", "via.placeholder.com", "ui-avatars.com", "images.unsplash.com", "images.asos-media.com"],
    // quality: 100,
    formats: ['image/webp', 'image/avif'],
    // Allow unoptimized images to prevent .bin downloads
    unoptimized: false,
    // Add remote patterns for better control
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
  },

};

export default nextConfig;
