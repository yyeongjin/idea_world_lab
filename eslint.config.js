import globals from 'globals';
import pluginJs from '@eslint/js';

/** @type {import("eslint").Linter.Config[]} */
export default [
  { languageOptions: { globals: { ...globals.browser, ...globals.node, ...globals.es2022 } } },
  pluginJs.configs.recommended,
  {
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'no-console': 'warn',
      eqeqeq: ['error', 'always'],
      curly: ['error', 'all'],
      'no-var': 'error',
      'prefer-const': 'error',
      'no-await-in-loop': 'warn',
    },
  },
  {
    ignores: [
      'node_modules/',
      '.next/',
      '.vercel/',
      'out/',
      '.temp_downloads/',
      'assets/',
      '.github/',
    ],
  },
];
