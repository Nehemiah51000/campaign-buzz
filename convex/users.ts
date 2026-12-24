/**
 * User records. Convex Auth calls createUser the first time it sees an account.
 * Being on the pilot list is checked separately (see lib/access.ts), so a new
 * person can sign in and see the waiting screen, and gets in as soon as they
 * are added to the list.
 */
import { vGoogleProfile } from '@convex-dev/auth/methods/google/server';
import { getAuthUserId } from '@convex-dev/auth/server';
import { v } from 'convex/values';
import { internalMutation, query } from './_generated/server';
import { isOnPilotList } from './lib/access';
import { normaliseEmail } from './lib/email';

/** Creates the row for a new Google account and returns its id. */
export const createUser = internalMutation({
  args: {
    method: v.object({
      name: v.literal('google'),
      profile: vGoogleProfile,
    }),
  },
  returns: v.id('users'),
  handler: async (ctx, args) => {
    const { email, emailVerified, name } = args.method.profile;
    // Only trust an email Google has verified.
    const verifiedEmail = emailVerified && email ? normaliseEmail(email) : null;
    return await ctx.db.insert('users', {
      email: verifiedEmail ?? undefined,
      name,
    });
  },
});

/**
 * The signed-in user, or null. "access" says whether they are on the pilot
 * list: "active" can use the app, "waiting" sees the invite-only screen.
 */
export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return null;
    const user = await ctx.db.get('users', userId);
    if (user === null) return null;

    const onList = await isOnPilotList(ctx, user.email);
    return {
      id: user._id,
      name: user.name ?? null,
      email: user.email ?? null,
      access: onList ? ('active' as const) : ('waiting' as const),
    };
  },
});
