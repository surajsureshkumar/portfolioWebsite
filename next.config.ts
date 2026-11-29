import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Do not advertise the framework in response headers.
  poweredByHeader: false,
  // Baseline security headers sent with every response.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Stops browsers from guessing content types.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Blocks the site from being embedded in iframes (clickjacking).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Sends only the origin when following links to other sites.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // This site never needs these browser features.
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
