import type { NextConfig } from "next";

const ContentSecurityPolicy = `
  default-src 'self';

  base-uri 'self';
  object-src 'none';

  frame-ancestors 'none';

  script-src
    'self'
    'unsafe-inline'
    'unsafe-eval'
    https://www.gstatic.com;

  style-src
    'self'
    'unsafe-inline';

  img-src
    'self'
    data:
    https://wakatime.com;

  font-src
    'self'
    data:
    https://fonts.gstatic.com;

  worker-src 'self' blob:;
`.replace(/\n/g, "");

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],

    unoptimized: true,
  },

  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        {
          key: "Content-Security-Policy",
          value: ContentSecurityPolicy,
        },
        {
          key: "X-Frame-Options",
          value: "SAMEORIGIN",
        },
        {
          key: "X-Content-Type-Options",
          value: "nosniff",
        },
        {
          key: "Referrer-Policy",
          value: "strict-origin-when-cross-origin",
        },
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
        },
        {
          key: "Strict-Transport-Security",
          value: "max-age=31536000; includeSubDomains; preload",
        },
      ],
    },
  ],
};

export default nextConfig;
