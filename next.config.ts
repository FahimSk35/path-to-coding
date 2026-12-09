import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PGlite (embedded Postgres used only for local dev) must not be bundled.
  serverExternalPackages: ["@electric-sql/pglite"],
};

export default nextConfig;
