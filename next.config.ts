import type { NextConfig } from "next";

const headers = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const config: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  async headers() { return [{ source: "/:path*", headers }]; },
  // The old draft addresses now lead to the one site.
  async redirects() {
    return [
      { source: "/v4", destination: "/", permanent: false },
      { source: "/v4/:path*", destination: "/:path*", permanent: false },
      { source: "/v2", destination: "/", permanent: false },
      { source: "/media", destination: "/updates", permanent: false },
      { source: "/v3", destination: "/", permanent: false },
    ];
  },
};
export default config;
