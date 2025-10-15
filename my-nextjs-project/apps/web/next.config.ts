import type { NextConfig } from 'next';

import bundleAnalyzer from '@next/bundle-analyzer';

const config: NextConfig = {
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
  images: {
    localPatterns: [
      {
        pathname: '/assets/images/**',
        search: '',
      },
    ],
    remotePatterns: [
      {
        hostname: 'a.storyblok.com',
        port: '',
        protocol: 'https',
      },
      {
        hostname: 'placehold.co',
        port: '',
        protocol: 'https',
      },
    ],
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
