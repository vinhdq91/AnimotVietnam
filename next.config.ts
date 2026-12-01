import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const nextConfig: NextConfig = {
  images: {
    // Photos uploaded in Admin
    remotePatterns: supabaseUrl ? [new URL(`${supabaseUrl}/storage/v1/object/public/images/**`)] : [],
  },
  experimental: {
    agentFeedback: true,
    globalNotFound: true, // custom 404 page: app/global-not-found.js
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
