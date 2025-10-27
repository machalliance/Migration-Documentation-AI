import type { NextConfig } from 'next';

import bundleAnalyzer from '@next/bundle-analyzer';

const config: NextConfig = {
  experimental: {
    browserDebugInfoInTerminal: true,
    cssChunking: true,
    optimizePackageImports: [
      '@mantine/carousel',
      '@mantine/core',
      '@mantine/hooks',
      '@repo/config',
      '@repo/ui',
    ],
    turbopackRemoveUnusedExports: true,
    // turbopackTreeShaking: true,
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
        hostname: '**.storyblok.com',
        pathname: '/f/**',
        port: '',
        protocol: 'https',
      },
    ],
  },
  poweredByHeader: false,
  reactCompiler: true,
  reactStrictMode: true,
  transpilePackages: ['@repo/ui'],
  typedRoutes: true,
  typescript: {
    ignoreBuildErrors: !!process.env.VERCEL_ENV,
  },
};

export default bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})(config);
