import type { NextConfig } from 'next';

import bundleAnalyzer from '@next/bundle-analyzer';

const config: NextConfig = {
  experimental: {
    browserDebugInfoInTerminal: true,
    cssChunking: true,
    optimizePackageImports: [
      '@mantine/core',
      '@mantine/hooks',
      '@mantine/carousel',
      '@repo/config',
      '@repo/ui',
    ],
    // turbopackRemoveUnusedExports: true,
    // turbopackTreeShaking: true,
    typedEnv: true,
    webVitalsAttribution: ['CLS', 'LCP'],
  },
  images: {
    loader: 'custom',
    loaderFile: './src/lib/images.ts',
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
  transpilePackages: [
    '@mantine/carousel',
    '@mantine/core',
    '@mantine/hooks',
    '@repo/config',
    '@repo/ui',
  ],
  typedRoutes: true,
  typescript: {
    ignoreBuildErrors: !!process.env.VERCEL_ENV,
  },
};

export default bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})(config);
