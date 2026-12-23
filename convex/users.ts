/**
 * User records. Convex Auth calls createUser the first time it sees an account.
 * Closed-pilot checks and profile fields (name, phone) are added in Step 1.2d.
 */
import { vGoogleProfile } from '@convex-dev/auth/methods/google/server';
import { getAuthUserId } from '@convex-dev/auth/server';
import { v } from 'convex/values';
import { internalMutation, query } from './_generated/server';

/** Creates the row for a new Google account and returns its id. */
export const createUser = internalMutation({
  args: {
    method: v.object({
      name: v.literal('google'),
      profile: vGoogleProfile,
    }),
  },
  returns: v.id('users'),
  handler: async (ctx) => {
    return await ctx.db.insert('users', {});
  },
});

/** The signed-in user, or null. One cheap read; the app subscribes to it once. */
export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return null;
    const user = await ctx.db.get('users', userId);
    if (user === null) return null;
    return { id: user._id };
  },
});
