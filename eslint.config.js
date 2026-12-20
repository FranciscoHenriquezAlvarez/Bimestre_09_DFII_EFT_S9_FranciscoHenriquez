import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores([
    'dist/**',
    'dist-coverage/**',
    'coverage/**',
    'coverage-e2e/**',
    '.nyc_output/**',
    'public/mockServiceWorker.js',
    'cypress/screenshots/**',
    'cypress/videos/**',
  ]),

  {
    files: ['**/*.{js,jsx,cjs,mjs}'],

    extends: [
      js.configs.recommended,
    ],

    languageOptions: {
      ecmaVersion: 'latest',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    rules: {
      'capitalized-comments': ['warn', 'always'],
      'indent': ['error', 2, { SwitchCase: 1 }],
      'quotes': ['error', 'single', { avoidEscape: true }],
      'semi': ['error', 'always'],
      'no-unused-vars': [
        'error',
        {
          varsIgnorePattern: '^[A-Z_]',
          argsIgnorePattern: '^_',
        },
      ],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'eqeqeq': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
    },
  },

  {
    files: ['src/**/*.{js,jsx}'],

    extends: [
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],

    languageOptions: {
      globals: globals.browser,
    },
  },

  {
    files: [
      '*.config.{js,cjs,mjs}',
      '**/*.cjs',
      'src/mocks/server.js',
    ],

    languageOptions: {
      globals: globals.node,
    },
  },

  {
    files: [
      'src/test/**/*.{js,jsx,cjs}',
      'src/**/*.test.{js,jsx}',
    ],

    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest,
      },
    },
  },

  {
    files: ['cypress/**/*.{js,jsx}'],

    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.mocha,
        cy: 'readonly',
        Cypress: 'readonly',
        expect: 'readonly',
        assert: 'readonly',
      },
    },
  },
]);