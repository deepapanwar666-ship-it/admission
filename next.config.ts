import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/graphic-era", destination: "/", permanent: true },
      { source: "/dev-bhoomi", destination: "/", permanent: true },
      { source: "/tulas-university", destination: "/", permanent: true },
      { source: "/chandigarh-university", destination: "/", permanent: true },
    ];
  },
  outputFileTracingIncludes: {
    "/api/blog-pdf/[slug]": ["./protected-pdfs/**/*"],
  },
};

export default nextConfig;
