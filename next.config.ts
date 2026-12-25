import type { NextConfig } from "next";

// Empty for a custom domain or local work, "/bsb-technologies" on a GitHub project page.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: { root: __dirname },
};

export default nextConfig;
