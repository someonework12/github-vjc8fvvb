import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // Disable image optimization (avoids sharp issues in StackBlitz)
  },
  webpack: (config) => {
    config.cache = false; // Disable webpack cache to avoid filesystem errors
    return config;
  },
};

export default nextConfig;