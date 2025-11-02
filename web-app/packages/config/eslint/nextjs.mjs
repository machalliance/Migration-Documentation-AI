import nextPlugin from '@next/eslint-plugin-next';
import nextVitalsConfig from 'eslint-config-next/core-web-vitals';
import nextTypescriptConfig from 'eslint-config-next/typescript';
import { defineConfig, globalIgnores } from 'eslint/config';

import reactConfig from './react.mjs';

export default defineConfig([
  reactConfig,
  nextPlugin.configs['core-web-vitals'],
  nextPlugin.configs['recommended'],
  nextTypescriptConfig,
  {
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    name: 'project/nextjs',
    plugins: {
      next: nextPlugin,
    },
    settings: {
      next: {
        rootDir: './',
      },
    },
  },
]);
