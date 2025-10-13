import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
  module.exports = {
    experimental: {
      appDir: true,
    },
    async headers() {
      return [
        {
          source: "/(.*)",
          headers: [
            { key: "Cross-Origin-Opener-Policy", value: "unsafe-none" },
          ],
        },
      ];
    },
  };
// };

// export default nextConfig;
