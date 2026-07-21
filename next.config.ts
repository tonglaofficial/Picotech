import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Cross-fade between routes via React's <ViewTransition> (see app/layout.tsx).
    viewTransition: true,
  },
};

export default nextConfig;
