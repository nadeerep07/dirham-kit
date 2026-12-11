import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  transpilePackages: ['dirham-kit'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
