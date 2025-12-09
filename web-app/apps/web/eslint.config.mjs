import nextJsConfig from '@repo/config/eslint/nextjs';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  ...nextJsConfig,
  globalIgnores(
    ['./.storyblok/', './src/lib/next-image-storyblok-loader/'],
    'apps/web',
  ),
]);
