import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import eslintPluginPrettier from 'eslint-plugin-prettier/recommended';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  eslintPluginPrettier,
  {
    rules: {
      'prettier/prettier': 'error',
      'no-await-in-loop': 'warn',
      'no-extend-native': 'error',
      // Use the TS-aware variant so it doesn't conflict with TypeScript
      'no-use-before-define': 'off',
      '@typescript-eslint/no-use-before-define': 'warn',
      'no-void': 'error',
      'vars-on-top': 'warn',
      'prefer-spread': 'warn',
      // Use the TS-aware variant to avoid false positives on types/interfaces
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
    },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);

export default eslintConfig;
