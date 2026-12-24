/**
 * Access rules, in one place. Every backend function that returns or changes
 * campaign data starts with requireActiveUser, so access is enforced on the
 * server and not only in the screens.
 */
import { getAuthUserId } from '@convex-dev/auth/server';
import { ConvexError } from 'convex/values';
import type { Doc } from '../_generated/dataModel';
import type { QueryCtx } from '../_generated/server';
import { normaliseEmail } from './email';

/** True when the email is on the pilot list. One indexed read. */
export async function isOnPilotList(ctx: QueryCtx, email: string | undefined): Promise<boolean> {
  const normalised = email ? normaliseEmail(email) : null;
  if (!normalised) return false;
  const row = await ctx.db
    .query('pilotAccess')
    .withIndex('by_email', (q) => q.eq('email', normalised))
    .unique();
  return row !== null;
}

/**
 * Returns the signed-in user, or throws a ConvexError the app turns into a
 * friendly message: not_signed_in, or no_access when not on the pilot list.
 */
export async function requireActiveUser(ctx: QueryCtx): Promise<Doc<'users'>> {
  const userId = await getAuthUserId(ctx);
  if (userId === null) throw new ConvexError({ code: 'not_signed_in' });

  const user = await ctx.db.get('users', userId);
  if (user === null) throw new ConvexError({ code: 'not_signed_in' });

  if (!(await isOnPilotList(ctx, user.email))) throw new ConvexError({ code: 'no_access' });
  return user;
}
