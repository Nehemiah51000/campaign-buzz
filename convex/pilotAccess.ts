/**
 * Managing the pilot list. Internal functions: run from the Convex dashboard
 * or the command line, never from the app.
 */
import { ConvexError, v } from 'convex/values';
import { internalMutation } from './_generated/server';
import { normaliseEmail } from './lib/email';

/** Adds a Google email to the pilot list (does nothing if already there). */
export const add = internalMutation({
  args: { email: v.string(), note: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const email = normaliseEmail(args.email);
    if (!email) throw new ConvexError({ code: 'validation_failed', field: 'email' });

    const existing = await ctx.db
      .query('pilotAccess')
      .withIndex('by_email', (q) => q.eq('email', email))
      .unique();
    if (existing) return existing._id;

    return await ctx.db.insert('pilotAccess', { email, note: args.note });
  },
});

/** Removes a Google email from the pilot list. */
export const remove = internalMutation({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    const email = normaliseEmail(args.email);
    if (!email) throw new ConvexError({ code: 'validation_failed', field: 'email' });

    const existing = await ctx.db
      .query('pilotAccess')
      .withIndex('by_email', (q) => q.eq('email', email))
      .unique();
    if (existing) await ctx.db.delete('pilotAccess', existing._id);
  },
});
