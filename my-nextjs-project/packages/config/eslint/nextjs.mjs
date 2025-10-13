import nextPlugin from '@next/eslint-plugin-next';
import { defineConfig } from 'eslint/config';

import reactConfig from './react.mjs';

export default defineConfig([
  reactConfig,
  {
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    name: 'project/nextjs',
    plugins: {
      '@next/next': nextPlugin,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,
    },
    settings: {
      next: {
        rootDir: './',
      },
    },
  },
]);
