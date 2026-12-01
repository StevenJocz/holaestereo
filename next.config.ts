import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Drivers de base de datos: se cargan desde node_modules en el servidor, no se empaquetan.
  serverExternalPackages: ["pg", "@electric-sql/pglite"],
};

export default nextConfig;
