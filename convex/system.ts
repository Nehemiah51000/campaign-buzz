/**
 * System checks. Used only to prove the app can reach the backend.
 */
import { query } from './_generated/server';

/**
 * Health check for the /dev/convex page.
 * Cheap on purpose: it reads nothing from the database.
 */
export const ping = query({
  args: {},
  handler: async () => {
    return { ok: true };
  },
});
