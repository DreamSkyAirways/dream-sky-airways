import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "source.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "*.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "cdn.pixabay.com",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
    ],
  },

  // ✅ .in -> .com Redirect - SEO Duplicate khatam karne ke liye
  async redirects() {
    return [
      // www.dreamskyairways.in -> www.dreamskyairways.com
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.dreamskyairways.in",
          },
        ],
        destination: "https://www.dreamskyairways.com/:path*",
        permanent: true, // 301 Redirect
      },
      // dreamskyairways.in (without www) -> www.dreamskyairways.com
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "dreamskyairways.in",
          },
        ],
        destination: "https://www.dreamskyairways.com/:path*",
        permanent: true,
      },
      // dreamskyairways.com (without www) -> www.dreamskyairways.com
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "dreamskyairways.com",
          },
        ],
        destination: "https://www.dreamskyairways.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;