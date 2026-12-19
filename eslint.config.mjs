/**
 * ESLint configuration.
 * Starts from Next.js's recommended rules, then adds ours from docs/RULES.md,
 * so the architecture and error-handling rules are enforced by tools and not
 * by memory.
 */
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  // Type-aware rules (they need TypeScript's type information).
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // A promise that is never awaited or caught hides failures.
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },

  // Rules for all code.
  {
    rules: {
      'no-console': 'error', // use lib/log.ts
      eqeqeq: ['error', 'always'],
      // Read configuration through lib/env.ts, not process.env (NODE_ENV is fine).
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "MemberExpression[object.type='MemberExpression'][object.object.name='process'][object.property.name='env'][property.name!='NODE_ENV']",
          message: 'Read configuration through lib/env.ts instead of process.env.',
        },
      ],
    },
  },

  // Architecture: UI code reaches Convex only through hooks and lib/.
  {
    files: [
      'app/**/*.{ts,tsx}',
      'components/**/*.{ts,tsx}',
      'features/**/components/**/*.{ts,tsx}',
    ],
    ignores: ['components/dev/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['convex/react', '@/convex/_generated/*'],
              message:
                'Use a feature hook. Components never call Convex directly (docs/RULES.md section 2).',
            },
          ],
        },
      ],
    },
  },

  // Places where reading the environment directly is allowed.
  {
    files: ['lib/env.ts', 'convex/**', 'next.config.ts', '*.config.*'],
    rules: { 'no-restricted-syntax': 'off' },
  },

  // The two loggers are the only code allowed to print to the console.
  {
    files: ['lib/log.ts', 'convex/lib/log.ts'],
    rules: { 'no-console': 'off' },
  },

  // Command-line scripts may print.
  {
    files: ['scripts/**'],
    rules: { 'no-console': 'off' },
  },

  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'convex/_generated/**']),
]);

export default eslintConfig;
