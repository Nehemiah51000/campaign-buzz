/**
 * Vitest configuration.
 * - Uses the same "@/" import alias as the app (via vite-tsconfig-paths).
 * - Runs in plain Node for now. We will add a browser-like environment when
 *   the first component test needs one.
 */
import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    environment: 'node',
    include: ['**/*.test.ts', '**/*.test.tsx'],
    exclude: ['node_modules', '.next', 'convex/_generated'],
  },
});
