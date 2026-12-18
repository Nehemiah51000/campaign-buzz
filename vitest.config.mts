/**
 * Vitest configuration.
 * - File is .mts so Node treats it as an ES module (no config-loader warning).
 * - "@/" imports work through Vite's built-in tsconfig paths support, so the
 *   vite-tsconfig-paths plugin is no longer needed.
 * - Runs in plain Node for now. We will add a browser-like environment when
 *   the first component test needs one.
 */
import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: 'node',
    include: ['**/*.test.ts', '**/*.test.tsx'],
    exclude: [...configDefaults.exclude, '.next', 'convex/_generated'],
  },
});
