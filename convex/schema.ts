/**
 * Database schema.
 * Tables are added one feature at a time. Each table gets its indexes here,
 * because every query must use an index to stay fast and cheap.
 */
import { defineSchema, defineTable } from 'convex/server';

export default defineSchema({
  // One row per person. Convex Auth creates them. Fields are added as needed.
  users: defineTable({}),
});
