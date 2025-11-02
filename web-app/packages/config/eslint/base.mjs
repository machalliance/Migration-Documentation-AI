import eslintCommentsConfigs from '@eslint-community/eslint-plugin-eslint-comments/configs';
import jsEslint from '@eslint/js';
import jsonPlugin from '@eslint/json';
import prettierConfig from 'eslint-config-prettier/flat';
import nodePlugin from 'eslint-plugin-n';
import noOnlyTestsPlugin from 'eslint-plugin-no-only-tests';
import perfectionistPlugin from 'eslint-plugin-perfectionist';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tsEslint from 'typescript-eslint';

export default defineConfig([
  jsEslint.configs.recommended,
  tsEslint.configs.recommendedTypeChecked,
  // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
  eslintCommentsConfigs.recommended,
  nodePlugin.configs['flat/mixed-esm-and-cjs'],
  perfectionistPlugin.configs['recommended-natural'],
  globalIgnores(
    [
      '**/.next/**',
      '**/.sanity/**',
      '**/build/**',
      '**/dist/**',
      '**/next-env.d.ts',
      '**/node_modules/**',
      '**/out/**',
      '**/sanity.d.ts',
      '**/*.json',
      '**/*.jsonc',
    ],
    'project/ignores',
  ),
  {
    files: ['**/*.{js,jsx,mjs,ts,tsx}'],
    languageOptions: {
      globals: {
        ...globals['shared-node-browser'],
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
        projectService: {
          enabled: true,
          loadTypeScriptPlugins: true,
        },
      },
    },
    linterOptions: {
      noInlineConfig: false,
      reportUnusedDisableDirectives: 'error',
      reportUnusedInlineConfigs: 'error',
    },
    name: 'project/base',
    plugins: {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      'no-only-tests': noOnlyTestsPlugin,
    },
    rules: {
      '@typescript-eslint/consistent-type-exports': [
        'error',
        { fixMixedExportsWithInlineTypeSpecifier: true },
      ],
      '@typescript-eslint/consistent-type-imports': ['error'],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      'no-console': 'warn',
      'no-debugger': 'error',
      'no-only-tests/no-only-tests': 'error',
      'no-var': 'error',
      'perfectionist/sort-imports': [
        'error',
        {
          groups: [
            ['side-effect', 'side-effect-style'],
            'style',
            'type-import',
            'value-builtin',
            'value-external',
            [
              'type-internal',
              'type-subpath',
              'value-internal',
              'value-subpath',
            ],
            ['type-parent', 'type-sibling', 'type-index'],
            ['value-parent', 'value-sibling', 'value-index'],
            'ts-equals-import',
            'unknown',
          ],
          internalPattern: ['^~/.+', '^@/.+', '^#'],
          newlinesBetween: 1,
        },
      ],
      'prefer-const': 'error',
    },
    settings: {
      perfectionist: {
        order: 'asc',
        type: 'natural',
      },
    },
  },
  {
    extends: ['json/recommended'],
    files: ['**/*.json'],
    ignores: ['package-lock.json'],
    language: 'json/json',
    plugins: { json: jsonPlugin },
  },
  prettierConfig,
]);
