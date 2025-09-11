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
        hostname: 'api.nasa.gov',
        port: '',
        pathname: '/mars-photos/api/v1/rovers/opportunity/photos/**',
      },
      {
        protocol: 'https',
        hostname: 'api.nasa.gov',
        port: '',
        pathname: '/mars-photos/api/v1/rovers/curiosity/photos/**',
      },
      {
        protocol: 'https',
        hostname: 'api.nasa.gov',
        port: '',
        pathname: '/mars-photos/api/v1/rovers/spirit/photos/**',
      },
    ],
  },
};

export default nextConfig;
