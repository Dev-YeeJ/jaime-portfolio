import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The services are listed on /experience; each has a page under /services.
      { source: "/services", destination: "/experience#services", permanent: false },
    ];
  },
};

export default nextConfig;
