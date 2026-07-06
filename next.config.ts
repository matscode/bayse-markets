import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/bayse-api/:path*',
        destination: 'https://relay.bayse.markets/:path*',
      },
    ];
  },
};

export default nextConfig;
