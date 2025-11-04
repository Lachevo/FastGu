// Dynamically import user config (if it exists)
let userConfig;
try {
  userConfig = await import("./v0-user-next.config").then((mod) => mod.default);
} catch (e) {
  // Ignore if the file doesn’t exist or isn’t ESM
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // Enable static HTML export
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true, // Required for static export (no image optimization)
  },
  experimental: {
    webpackBuildWorker: true,
    parallelServerBuildTraces: true,
    parallelServerCompiles: true,
  },
};

// Merge user config if it exists
if (userConfig) {
  for (const key in userConfig) {
    if (
      typeof nextConfig[key] === "object" &&
      !Array.isArray(nextConfig[key])
    ) {
      nextConfig[key] = { ...nextConfig[key], ...userConfig[key] };
    } else {
      nextConfig[key] = userConfig[key];
    }
  }
}

export default nextConfig;
