import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder product art is SVG. Remove once real photos are in place,
    // and add remotePatterns if images come from a CMS / Shopify CDN.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
