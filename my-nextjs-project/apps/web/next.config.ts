import type { NextConfig } from 'next';

import bundleAnalyzer from '@next/bundle-analyzer';

const config: NextConfig = {
  env: {
    STORYBLOK_API_BASE_URL: process.env.STORYBLOK_API_BASE_URL,
    STORYBLOK_DELIVERY_API_TOKEN: process.env.STORYBLOK_DELIVERY_API_TOKEN,
  },
  eslint: {
    ignoreDuringBuilds: process.env.VERCEL_ENV === 'production',
  },
  experimental: {
    browserDebugInfoInTerminal: true,
    cssChunking: true,
    devtoolSegmentExplorer: true,
    optimizePackageImports: ['@mantine/core', '@mantine/hooks', '@repo/ui'],
    optimizeRouterScrolling: true,
    turbopackRemoveUnusedExports: true,
    turbopackTreeShaking: true,
    typedEnv: true,
    webVitalsAttribution: ['CLS', 'LCP'],
  },
  poweredByHeader: false,
  reactStrictMode: true,
  transpilePackages: [],
  typedRoutes: true,
  typescript: {
    ignoreBuildErrors: process.env.VERCEL_ENV === 'production',
  },
};

export default bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})(config);
