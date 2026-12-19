/// <reference types="node" />

/**
 * Reads a setting of this Convex deployment. Set one with:
 *   pnpm exec convex env set NAME value
 *
 * All backend code reads settings through here, so there is one place to
 * change and one place that knows about `process`. The reference line above
 * gives this file Node's types without changing Convex's own TypeScript setup.
 */
export function readEnv(name: string): string | undefined {
  return process.env[name];
}
