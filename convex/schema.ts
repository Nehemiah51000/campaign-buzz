/**
 * Database schema.
 * Tables are added one feature at a time. Each table gets its indexes here,
 * because every query must use an index to stay fast and cheap.
 */
import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  // One row per person. Convex Auth creates them; we store a name and email.
  users: defineTable({
    email: v.optional(v.string()),
    name: v.optional(v.string()),
  }),

  // Google emails allowed to use the app during the pilot (always lower case).
  pilotAccess: defineTable({
    email: v.string(),
    note: v.optional(v.string()),
  }).index('by_email', ['email']),
});
