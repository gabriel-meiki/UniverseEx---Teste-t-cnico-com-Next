import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },

  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'mars.nasa.gov',
        port: '',
        pathname: '/mer/gallery/all/**',
      },
      {
        protocol: 'http',
        hostname: 'mars.jpl.nasa.gov',
        port: '',
        pathname: '/msl-raw-images/**',
      },
      {
        protocol: 'https',
        hostname: 'mars.nasa.gov',
        port: '',
        pathname: '/mars2020-raw-images/**', // For Perseverance images
      },
      {
        protocol: 'https',
        hostname: 'mars.nasa.gov',
        port: '',
        pathname: '/msl-raw-images/**', // Added for Curiosity images
      },
      {
        protocol: 'https',
        hostname: 'api.nasa.gov',
        port: '',
        pathname: '/mars-photos/api/v1/rovers/**/photos/**',
      },
    ],
  },
};

export default nextConfig;