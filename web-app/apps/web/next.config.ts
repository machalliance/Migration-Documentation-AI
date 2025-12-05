import type { NextConfig } from 'next';

import bundleAnalyzer from '@next/bundle-analyzer';

import { BREAKPOINTS } from './src/lib/images';

const config: NextConfig = {
  experimental: {
    browserDebugInfoInTerminal: true,
    cssChunking: true,
    optimizePackageImports: [
      '@mantine/core',
      '@mantine/hooks',
      '@repo/config',
      '@repo/ui',
    ],
    // turbopackRemoveUnusedExports: true,
    // turbopackTreeShaking: true,
    typedEnv: true,
    webVitalsAttribution: ['CLS', 'LCP'],
  },
  images: {
    deviceSizes: [
      BREAKPOINTS.xs,
      BREAKPOINTS.sm,
      BREAKPOINTS.md,
      BREAKPOINTS.lg,
      BREAKPOINTS.xl,
    ],
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
    loader: 'custom',
    loaderFile: './src/lib/images.loader.ts',
    localPatterns: [
      {
        pathname: '/assets/images/**',
        search: '',
      },
    ],
    qualities: [80],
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
  transpilePackages: ['@repo/config', '@repo/ui'],
  typedRoutes: true,
  typescript: {
    ignoreBuildErrors: !!process.env.VERCEL_ENV,
  },
};

export default bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})(config);
