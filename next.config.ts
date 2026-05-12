import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      { 
        source: "/goal-01",
        destination: "/goal-02",
        permanent: false,
      },
      {
        source: "/sale",
        destination: "/home",
        permanent: false,
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: "/archive/:item*",
        destination: "/secret/:item*",
      },
    ];
  },
};

export default nextConfig;