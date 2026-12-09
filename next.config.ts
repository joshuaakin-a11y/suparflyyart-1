import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Product photos served by Shopify's CDN (Storefront API image URLs).
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com", pathname: "/**" }],
  },
};

export default nextConfig;
