import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin Turbopack's workspace root to this project. Without this, Next walks up
  // the directory tree looking for a lockfile and can latch onto a stray
  // package-lock.json on the Desktop, wrongly rooting the app one level too high.
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
