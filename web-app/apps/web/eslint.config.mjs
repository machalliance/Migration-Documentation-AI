import nextJsConfig from '@repo/config/eslint/nextjs';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  ...nextJsConfig,
  globalIgnores(['./.storyblok/'], 'apps/web/storyblok'),
]);
